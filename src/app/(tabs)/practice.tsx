import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, ChevronDown, ChevronUp, Focus, Gauge, Headphones, Pause, Play, Repeat2, RotateCcw, SkipBack, SkipForward, Volume2 } from 'lucide-react-native';
import { Platform, Pressable, StyleSheet, Switch, useWindowDimensions, View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/Typography';
import { InvalidRouteState } from '@/components/navigation/InvalidRouteState';
import { Chip } from '@/components/ui/Chip';
import { GlassCard } from '@/components/ui/GlassCard';
import { GuitarViewport } from '@/features/guitar3d/GuitarViewport';
import { mapFretboardPosition, midiToTurkishNoteName } from '@/features/guitar3d/fretboardMapping';
import { getGuitarCalibration } from '@/features/guitar3d/modelRegistry';
import { usePracticeAudio } from '@/features/practice/audio/usePracticeAudio';
import { TabStrip } from '@/features/practice/components/TabStrip';
import { usePracticeTimeline } from '@/features/practice/engine/usePracticeTimeline';
import { createLoopRange } from '@/features/practice/engine/PracticeTimeline';
import { getCurrentNoteEvent } from '@/features/practice/engine/noteAnimation';
import { VISUAL_RELEASE_MS } from '@/features/practice/engine/instrumentEffects';
import { ListeningCard } from '@/features/listening/components/ListeningCard';
import { ListeningPracticeMatcher } from '@/features/listening/practiceMatching';
import { useListeningSession } from '@/features/listening/useListeningSession';
import type { PracticeFeedback } from '@/features/listening/types';
import { practiceExercises } from '@/features/practice/exercises';
import { catalogItems } from '@/features/catalog';
import { lessons } from '@/features/learning/curriculum';
import { MIN_ABANDONED_SESSION_SECONDS, recommendLessons, toDateKey } from '@/features/progress/learningIntelligence';
import { describeExerciseSections, formatListeningEvidence } from '@/features/progress/practiceSummary';
import type { ListeningEvidence, PracticeSessionRecord } from '@/features/progress/types';
import type { PracticeExercise } from '@/features/practice/types';
import type { CameraView, SelectedNote } from '@/features/guitar3d/types';
import type { TempoTier } from '@/store/useAppStore';
import { useAppStore } from '@/store/useAppStore';
import { resolveKnownRouteId } from '@/features/navigation/routeParams';
import { colors, radii, spacing } from '@/theme/tokens';
import { runtimeCapabilities } from '@/features/runtime/capabilities';

const speeds: TempoTier[] = [0.5, 0.6, 0.75, 0.9, 1];
const allPracticeExercises = [...practiceExercises, ...catalogItems.map((item) => item.exercise)];
const practiceExerciseIds = new Set(allPracticeExercises.map((exercise) => exercise.id));
type ViewMode = '3D Gitar' | 'TAB' | 'Bölünmüş';
type PracticeMode = 'Rehberli Pratik' | 'Gitarımı Dinle (Beta)';
const formatTime = (milliseconds: number) => `${Math.floor(Math.max(0, milliseconds) / 60000)}:${Math.floor((Math.max(0, milliseconds) % 60000) / 1000).toString().padStart(2, '0')}`;

function TimelineScrubber({ currentMs, durationMs, onSeek }: { currentMs: number; durationMs: number; onSeek: (milliseconds: number) => void }) {
  const [width, setWidth] = useState(1);
  const seek = (event: GestureResponderEvent) => onSeek((event.nativeEvent.locationX / width) * durationMs);
  return <Pressable accessibilityRole="adjustable" accessibilityLabel="Oynatma konumu" onLayout={(event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width)} onStartShouldSetResponder={() => true} onResponderGrant={seek} onResponderMove={seek} style={styles.scrubber}>
    <View style={[styles.progressFill, { width: `${Math.min(100, Math.max(0, currentMs / durationMs * 100))}%` }]} />
    <View style={[styles.progressThumb, { left: `${Math.min(100, Math.max(0, currentMs / durationMs * 100))}%` }]} />
  </Pressable>;
}

function PracticeSession({ exercise, viewMode, practiceMode, onViewModeChange, onPracticeModeChange }: { exercise: PracticeExercise; viewMode: ViewMode; practiceMode: PracticeMode; onViewModeChange: (mode: ViewMode) => void; onPracticeModeChange: (mode: PracticeMode) => void }) {
  const { width, height } = useWindowDimensions(); const landscape = width > height;
  const quality = useAppStore((state) => state.graphicsQuality);
  const guitarType = useAppStore((state) => state.guitarType);
  const leftHanded = useAppStore((state) => state.leftHanded);
  const volume = useAppStore((state) => state.audioVolume);
  const cycleAudioVolume = useAppStore((state) => state.cycleAudioVolume);
  const metronome = useAppStore((state) => state.metronome);
  const toggleMetronome = useAppStore((state) => state.toggleMetronome);
  const selectedTempoTier = useAppStore((state) => state.selectedTempoTier);
  const setTempoTier = useAppStore((state) => state.setTempoTier);
  const completeTempoTier = useAppStore((state) => state.completeTempoTier);
  const completedTempoTiers = useAppStore((state) => state.completedTempoTiers);
  const recordPracticeSession = useAppStore((state) => state.recordPracticeSession);
  const markCatalogPracticed = useAppStore((state) => state.markCatalogPracticed);
  const completedLessons = useAppStore((state) => state.completedLessons); const startedLessons = useAppStore((state) => state.startedLessons); const learningGoals = useAppStore((state) => state.learningGoals); const practiceSessions = useAppStore((state) => state.practiceSessions); const reviewExerciseIds = useAppStore((state) => state.reviewExerciseIds);
  const listeningCalibration = useAppStore((state) => state.listeningCalibration);
  const updateListeningCalibration = useAppStore((state) => state.updateListeningCalibration);
  const completionRecorded = useRef(false);
  const persisted = useRef(false);
  const sessionId = useRef('');
  const snapshotRef = useRef({ activeElapsedMs: 0 });
  const evidenceRef = useRef<ListeningEvidence>({ confidentObservations: 0, matchedNotes: 0, differentNotes: 0 });
  const selectedTempoRef = useRef(selectedTempoTier);
  const [loopAnchor, setLoopAnchor] = useState<number | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [guidedAudio, setGuidedAudio] = useState(true);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [cameraView, setCameraView] = useState<CameraView>('full');
  const [previewNote, setPreviewNote] = useState<SelectedNote | null>(null);
  const [rendererMounted, setRendererMounted] = useState(false);
  const [rendererError, setRendererError] = useState<string | null>(null);
  const [rendererReceivedCount, setRendererReceivedCount] = useState(0);
  const [renderedVisualCount, setRenderedVisualCount] = useState(0);
  const [feedbackState, setFeedbackState] = useState<{ cycle: number; value: PracticeFeedback } | null>(null);
  const [evidenceState, setEvidenceState] = useState<ListeningEvidence>({ confidentObservations: 0, matchedNotes: 0, differentNotes: 0 });
  const matcher = useRef(new ListeningPracticeMatcher());
  const matcherCycle = useRef(0);
  const listening = useListeningSession(listeningCalibration);
  const { playNote, playMetronome, errorMessage: audioError } = usePracticeAudio(guitarType, volume);
  const onNotes = useCallback((notes: PracticeExercise['notes']) => { if (guidedAudio) notes.forEach((note) => playNote(note.midi, note.velocity)); }, [guidedAudio, playNote]);
  const timeline = usePracticeTimeline({ exercise, metronome, onNotes, onBeat: playMetronome });
  const { snapshot, getTimelineSnapshot, visualEvents, latestVisualEvent } = timeline;
  const setTimelineSpeed = timeline.setSpeed;
  const calibration = getGuitarCalibration(guitarType);

  useEffect(() => { sessionId.current = `${exercise.id}-${Date.now()}`; }, [exercise.id]);
  useEffect(() => { setTimelineSpeed(selectedTempoTier); }, [selectedTempoTier, setTimelineSpeed]);
  useEffect(() => { matcher.current.reset(); matcherCycle.current = snapshot.cycle; }, [exercise.id, snapshot.cycle]);
  useEffect(() => {
    if (practiceMode !== 'Gitarımı Dinle (Beta)' || !listening.onset) return;
    const liveSnapshot = getTimelineSnapshot();
    if (matcherCycle.current !== liveSnapshot.cycle) { matcher.current.reset(); matcherCycle.current = liveSnapshot.cycle; }
    const value = matcher.current.match(listening.onset, { notes: exercise.notes, musicalTimeMs: liveSnapshot.positionMs, speed: liveSnapshot.speed, calibration: listeningCalibration });
    if (value.kind === 'correct' || value.kind === 'different' || value.kind === 'timing-unverified') { evidenceRef.current.confidentObservations += 1; if (value.kind === 'correct') evidenceRef.current.matchedNotes += 1; if (value.kind === 'different') evidenceRef.current.differentNotes += 1; setEvidenceState({ ...evidenceRef.current }); }
    setFeedbackState({ cycle: liveSnapshot.cycle, value });
  }, [exercise.notes, getTimelineSnapshot, listening.onset, listening.onsetSequence, listeningCalibration, practiceMode]);
  useEffect(() => { snapshotRef.current = { activeElapsedMs: snapshot.activeElapsedMs }; }, [snapshot.activeElapsedMs]);
  useEffect(() => { selectedTempoRef.current = selectedTempoTier; }, [selectedTempoTier]);
  const persistSession = useCallback((completed: boolean) => {
    if (persisted.current) return null;
    const activeSeconds = Math.round(snapshotRef.current.activeElapsedMs / 1000);
    if (activeSeconds < (completed ? 1 : MIN_ABANDONED_SESSION_SECONDS)) return null;
    persisted.current = true;
    const now = new Date(); const catalog = catalogItems.find((item) => item.exercise.id === exercise.id); const linkedLesson = lessons.find((item) => item.id === catalog?.lessonId || item.exercise.id === exercise.id);
    const evidence = practiceMode === 'Gitarımı Dinle (Beta)' && evidenceRef.current.confidentObservations ? { ...evidenceRef.current } : null;
    const session: PracticeSessionRecord = { id: sessionId.current || `${exercise.id}-${now.getTime()}`, exerciseId: exercise.id, exerciseTitle: exercise.title, lessonId: linkedLesson?.id ?? null, catalogId: catalog?.id ?? null, completedAt: now.toISOString(), dateKey: toDateKey(now), activeSeconds, speed: selectedTempoRef.current, sectionsCovered: describeExerciseSections(exercise.notes.map((note) => note.string)), chordIds: catalog?.chordIds ?? (linkedLesson?.chordId ? [linkedLesson.chordId] : []), completed, requestedReview: false, source: 'practice', listeningEvidence: evidence };
    recordPracticeSession(session); if (catalog) markCatalogPracticed(catalog.id);
    return session;
  }, [exercise, markCatalogPracticed, practiceMode, recordPracticeSession]);
  useEffect(() => { if (snapshot.status === 'completed' && !completionRecorded.current) { completionRecorded.current = true; completeTempoTier(selectedTempoTier); persistSession(true); } }, [completeTempoTier, persistSession, selectedTempoTier, snapshot.status]);
  useEffect(() => () => { persistSession(false); }, [persistSession]);
  const focusEvent = useMemo(() => getCurrentNoteEvent(exercise.notes, snapshot.positionMs), [exercise.notes, snapshot.positionMs]);
  const timelineNote = useMemo(() => mapFretboardPosition(calibration, focusEvent.string, focusEvent.fret, leftHanded), [calibration, focusEvent, leftHanded]);
  const selectedNote = previewNote ?? timelineNote;
  const upcoming = exercise.notes.filter((note) => note.startMs >= snapshot.positionMs).slice(0, 3);
  const active = exercise.notes.filter((note) => snapshot.positionMs >= note.startMs && snapshot.positionMs < note.startMs + 150);
  const isPlaying = snapshot.status === 'playing' || snapshot.status === 'countdown';
  const activeVisualCount = visualEvents.filter((event) => {
    const duration = event.source === 'development-test' ? VISUAL_RELEASE_MS * 4 : VISUAL_RELEASE_MS;
    return event.cycle === snapshot.cycle && snapshot.positionMs >= event.triggeredAtMs && snapshot.positionMs < event.triggeredAtMs + duration;
  }).length;
  const animationAvailable = runtimeCapabilities.fullThreeRenderer && rendererMounted && !rendererError;
  const stageHeight = landscape ? Math.max(360, height - 180) : Math.min(540, Math.max(390, height * 0.52));
  const nextLesson = useMemo(() => recommendLessons({ completedLessons, startedLessons, learningGoals, practiceSessions, reviewExerciseIds }, 1)[0]?.lesson, [completedLessons, learningGoals, practiceSessions, reviewExerciseIds, startedLessons]);
  const summary = snapshot.status === 'completed' && snapshot.activeElapsedMs >= 1000 ? { title: exercise.title, activeSeconds: Math.round(snapshot.activeElapsedMs / 1000), speedPercent: Math.round(selectedTempoTier * 100), sectionsCovered: describeExerciseSections(exercise.notes.map((note) => note.string)), nextLessonId: nextLesson?.id ?? null, nextLessonTitle: nextLesson?.title ?? null, listeningCopy: formatListeningEvidence(practiceMode === 'Gitarımı Dinle (Beta)' ? evidenceState : null) } : null;

  const handleLoop = () => {
    if (snapshot.loop) { timeline.setLoop(null); setLoopAnchor(null); return; }
    if (loopAnchor === null) { setLoopAnchor(Math.max(0, snapshot.positionMs)); return; }
    timeline.setLoop(createLoopRange(loopAnchor, snapshot.positionMs, exercise.durationMs)); setLoopAnchor(null);
  };
  const handlePreviewNote = useCallback((nextNote: SelectedNote) => {
    setPreviewNote(nextNote);
    void playNote(nextNote.midi, 0.72);
  }, [playNote]);
  const handleAnimationTest = useCallback(() => {
    if (!animationAvailable) return;
    // Exercise-representative low-fret target: this catches full-camera
    // clipping/overlay regressions that a mid-neck test note would miss.
    const testNote = { id: 'development-test-note', midi: 66, string: 1, fret: 2, startMs: 0, durationMs: 240, velocity: 0.9 } as const;
    if (!isPlaying) timeline.playPause();
    timeline.triggerVisualTest(testNote);
  }, [animationAvailable, isPlaying, timeline]);

  return <>
    <View style={[styles.session, landscape && styles.sessionLandscape]}>
      {viewMode !== 'TAB' ? <View style={[styles.viewer, { height: stageHeight }, landscape && styles.viewerLandscape]}>
        <GuitarViewport key={resetSignal} type={guitarType} mode="Pratik" note={selectedNote} quality={quality} showTarget={Boolean(previewNote) && !isPlaying} practiceNotes={exercise.notes} visualEvents={visualEvents} getMusicalTime={timeline.getMusicalTime} leftHanded={leftHanded} cameraView={cameraView} gesturesEnabled={!isPlaying} onPreviewNote={handlePreviewNote} onRendererStatusChange={setRendererMounted} onRendererErrorChange={setRendererError} onVisualEventsReceivedChange={setRendererReceivedCount} onVisualEffectCountChange={setRenderedVisualCount} />
        <View style={styles.cameraTools}><Pressable accessibilityRole="button" accessibilityLabel="Gitarın tamamını göster" style={styles.cameraTool} onPress={() => { setCameraView('full'); setResetSignal((value) => value + 1); }}><RotateCcw size={16} color={colors.text} /><AppText variant="caption">Tam gitar</AppText></Pressable><Pressable accessibilityRole="button" accessibilityLabel="Perde tahtasına odaklan" style={[styles.cameraTool, cameraView === 'fretboard' && styles.toolActive]} onPress={() => setCameraView((value) => value === 'full' ? 'fretboard' : 'full')}><Focus size={16} color={cameraView === 'fretboard' ? colors.cyan : colors.text} /><AppText variant="caption">Perde odağı</AppText></Pressable>{__DEV__ ? <Pressable accessibilityRole="button" accessibilityLabel="3D Tel Efektini Test Et" accessibilityState={{ disabled: !animationAvailable }} disabled={!animationAvailable} onPress={handleAnimationTest} style={[styles.cameraTool, styles.testCameraTool, !animationAvailable && styles.toolDisabled]}><AppText variant="caption" style={{ color: animationAvailable ? colors.gold : colors.textMuted }}>3D Tel Efektini Test Et</AppText></Pressable> : null}</View>
        <View pointerEvents="none" style={styles.upcoming}><AppText variant="caption">Sıradaki</AppText>{upcoming.length ? upcoming.map((note) => <AppText key={`${note.id}:${note.startMs}:${note.string}`} variant="label" style={note.startMs === upcoming[0].startMs ? styles.nextActive : undefined}>{midiToTurkishNoteName(note.midi)} · T{note.string}/P{note.fret}</AppText>) : <AppText variant="label">Tamamlandı</AppText>}</View>
        {snapshot.countdownValue ? <View pointerEvents="none" style={styles.countdown}><AppText variant="display">{snapshot.countdownValue}</AppText><AppText variant="caption">Hazır ol</AppText></View> : null}
        {snapshot.status === 'completed' ? <View pointerEvents="none" style={styles.complete}><AppText variant="h2">Egzersiz tamamlandı</AppText><AppText variant="caption">Tekrar oynatabilir veya başka bir çalışma seçebilirsin.</AppText></View> : null}
      </View> : null}
      <View style={[styles.sidePanel, landscape && styles.sidePanelLandscape]}>
        {viewMode !== '3D Gitar' ? <TabStrip notes={exercise.notes} currentMs={snapshot.positionMs} durationMs={snapshot.durationMs} onSeek={timeline.seek} /> : null}
        <TimelineScrubber currentMs={snapshot.positionMs} durationMs={snapshot.durationMs} onSeek={timeline.seek} />
        <View style={styles.times}><AppText variant="caption">{formatTime(snapshot.positionMs)}</AppText><AppText variant="caption">{formatTime(snapshot.durationMs)}</AppText></View>
        <View style={styles.playback}><Pressable accessibilityLabel="Geri sar" onPress={() => timeline.seek(snapshot.positionMs - 750)} style={styles.round}><SkipBack color={colors.text} /></Pressable><Pressable accessibilityLabel={isPlaying ? 'Duraklat' : 'Oynat'} onPress={() => { setPreviewNote(null); timeline.playPause(); }} style={styles.playButton}>{isPlaying ? <Pause color={colors.white} fill={colors.white} size={28} /> : <Play color={colors.white} fill={colors.white} size={28} />}</Pressable><Pressable accessibilityLabel="İleri sar" onPress={() => timeline.seek(snapshot.positionMs + 750)} style={styles.round}><SkipForward color={colors.text} /></Pressable><Pressable accessibilityLabel="Yeniden başlat" onPress={() => { setPreviewNote(null); timeline.restart(); }} style={styles.round}><RotateCcw color={colors.textMuted} /></Pressable></View>
        <View style={styles.speedRow}>{speeds.map((speed) => <Chip key={speed} label={`${completedTempoTiers.includes(speed) ? '✓ ' : ''}%${speed * 100}`} selected={selectedTempoTier === speed} onPress={() => { setTempoTier(speed); timeline.setSpeed(speed); }} />)}</View>
        <View style={styles.primaryTools}><Pressable accessibilityRole="button" accessibilityLabel={snapshot.loop ? 'A B döngüsünü kapat' : loopAnchor !== null ? 'B döngü noktasını seç' : 'A döngü noktasını seç'} onPress={handleLoop} style={[styles.tool, (snapshot.loop || loopAnchor !== null) && styles.toolActive]}><Repeat2 size={19} color={snapshot.loop || loopAnchor !== null ? colors.violetBright : colors.textMuted} /><AppText variant="caption">{snapshot.loop ? 'Döngü açık' : loopAnchor !== null ? 'B noktasını seç' : 'A–B döngü'}</AppText></Pressable><Pressable accessibilityRole="button" accessibilityState={{ expanded: advancedOpen }} onPress={() => setAdvancedOpen((value) => !value)} style={styles.tool}><AppText variant="caption" style={styles.flexText}>Gelişmiş</AppText>{advancedOpen ? <ChevronUp size={18} color={colors.textMuted} /> : <ChevronDown size={18} color={colors.textMuted} />}</Pressable></View>
        {advancedOpen ? <View style={styles.advancedPanel}><View style={styles.optionChips}>{(['Rehberli Pratik', 'Gitarımı Dinle (Beta)'] as PracticeMode[]).map((mode) => <Chip key={mode} label={mode} selected={practiceMode === mode} accent={mode === 'Gitarımı Dinle (Beta)' ? colors.cyan : colors.violet} onPress={() => onPracticeModeChange(mode)} />)}</View><View style={styles.optionChips}>{(['3D Gitar', 'TAB', 'Bölünmüş'] as ViewMode[]).map((mode) => <Chip key={mode} label={mode} selected={viewMode === mode} onPress={() => onViewModeChange(mode)} />)}</View><AppText variant="caption" style={styles.muted}>Aktif çalışma: {formatTime(snapshot.activeElapsedMs)} · tempo süreyi şişirmez</AppText><View style={styles.toolRow}><View style={styles.tool}><Gauge size={19} color={metronome ? colors.teal : colors.textMuted} /><AppText variant="caption">Metronom</AppText><Switch accessibilityLabel="Metronom" value={metronome} onValueChange={toggleMetronome} trackColor={{ true: colors.teal, false: colors.surfaceBright }} /></View><Pressable accessibilityRole="button" accessibilityLabel={`Ses seviyesi yüzde ${Math.round(volume * 100)}. Değiştirmek için dokun.`} onPress={cycleAudioVolume} style={styles.tool}><Volume2 size={19} color={volume ? colors.cyan : colors.textMuted} /><AppText variant="caption">%{Math.round(volume * 100)}</AppText></Pressable></View>{practiceMode === 'Gitarımı Dinle (Beta)' ? <View style={styles.tool}><Headphones size={19} color={guidedAudio ? colors.cyan : colors.textMuted} /><AppText variant="caption" style={styles.flexText}>Rehber gitar sesi</AppText><Switch accessibilityLabel="Rehber gitar sesi" value={guidedAudio} onValueChange={setGuidedAudio} trackColor={{ true: colors.cyan, false: colors.surfaceBright }} /></View> : null}<View style={styles.eventStatus}><AppText variant="caption">Aktif nota</AppText><AppText variant="label">{active.map((note) => `${midiToTurkishNoteName(note.midi)} · ${note.string}. tel / ${note.fret}. perde`).join(' + ') || '—'}</AppText></View>{__DEV__ ? <View style={styles.diagnostics}><AppText variant="label" style={{ color: colors.gold }}>GELİŞTİRİCİ ANİMASYON TANILAMA</AppText><AppText variant="caption">Platform: {Platform.OS} · runtime: {runtimeCapabilities.rendererType}</AppText><AppText variant="caption">Renderer: {runtimeCapabilities.rendererImplementation} · scene: {rendererMounted ? 'mounted' : 'not mounted'} · animasyon: {animationAvailable ? 'kullanılabilir' : 'kullanılamaz'}</AppText><AppText variant="caption">Timeline: {snapshot.status} · müzikal saat: {Math.round(snapshot.positionMs)} ms · cycle: {snapshot.cycle}</AppText><AppText variant="caption">Occurrence: {visualEvents.length} · renderer aldı: {rendererReceivedCount} · aktif efekt: {renderedVisualCount} · ekranda beklenen: {activeVisualCount}</AppText><AppText variant="caption">Son NoteEvent: {latestVisualEvent ? `${latestVisualEvent.note.id} · T${latestVisualEvent.note.string}/P${latestVisualEvent.note.fret} · ${Math.round(latestVisualEvent.triggeredAtMs)} ms` : '—'}</AppText><AppText variant="caption">Renderer hatası: {rendererError ?? 'yok'}</AppText>{!animationAvailable ? <AppText variant="caption" style={{ color: colors.gold }}>3D test, gerçek sahne bağlanana kadar devre dışı.</AppText> : null}</View> : null}</View> : null}
      </View>
    </View>
    {audioError ? <GlassCard accessibilityRole="alert"><AppText style={styles.audioError}>{audioError}</AppText></GlassCard> : null}
    {practiceMode === 'Gitarımı Dinle (Beta)' ? <ListeningCard session={listening} calibration={listeningCalibration} onCalibrationChange={updateListeningCalibration} feedback={feedbackState?.cycle === snapshot.cycle ? feedbackState.value : listening.status === 'listening' && !listening.observation ? { kind: 'no-signal', label: 'Ses algılanamadı' } : null} /> : null}
    {summary ? <GlassCard accessibilityLiveRegion="polite" style={styles.summary}><AppText variant="label" style={styles.summaryEyebrow}>OTURUM ÖZETİ</AppText><AppText variant="h2">{summary.title}</AppText><AppText>{formatTime(summary.activeSeconds * 1000)} aktif çalışma · %{summary.speedPercent} hız</AppText><AppText variant="caption" style={styles.muted}>{summary.sectionsCovered.join(' · ')}</AppText>{summary.listeningCopy ? <AppText variant="caption" style={styles.listeningEvidence}>{summary.listeningCopy} Bu bir doğruluk yüzdesi değildir.</AppText> : null}{summary.nextLessonId ? <Pressable accessibilityRole="button" accessibilityLabel={`Sıradaki öneriyi aç: ${summary.nextLessonTitle}`} onPress={() => router.push({ pathname: '/lesson', params: { id: summary.nextLessonId! } })} style={styles.nextAction}><AppText variant="label">Sıradaki öneri: {summary.nextLessonTitle}</AppText><AppText variant="caption">Önerinin nedenini ders ekranında görebilirsin.</AppText></Pressable> : <AppText variant="caption">Erişilebilir tüm dersler tamamlandı.</AppText>}</GlassCard> : null}
  </>;
}

export default function PracticeScreen() {
  const params = useLocalSearchParams<{ exerciseId?: string | string[] }>();
  const resolved = resolveKnownRouteId(params.exerciseId, practiceExerciseIds);
  if (resolved.status === 'invalid') return <InvalidRouteState title="Pratik bağlantısı geçersiz" />;
  const initialExerciseId = resolved.status === 'missing' ? allPracticeExercises[0].id : resolved.id;
  return <PracticeContent key={initialExerciseId} initialExerciseId={initialExerciseId} />;
}

function PracticeContent({ initialExerciseId }: { initialExerciseId: string }) {
  const [viewMode, setViewMode] = useState<ViewMode>('Bölünmüş');
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('Rehberli Pratik');
  const exercise = allPracticeExercises.find((item) => item.id === initialExerciseId) ?? allPracticeExercises[0];
  return <Screen contentStyle={styles.screenContent}><View style={styles.playerHeader}><Pressable accessibilityRole="button" accessibilityLabel="Geri dön" onPress={() => router.back()} style={styles.backButton}><ArrowLeft size={20} color={colors.text} /></Pressable><View style={styles.headerCopy}><AppText variant="h2" numberOfLines={1}>{exercise.title}</AppText><AppText variant="caption" style={styles.muted}>{exercise.subtitle} · {exercise.bpm} BPM · {exercise.guitar}</AppText></View></View><PracticeSession key={`${exercise.id}-${practiceMode}`} exercise={exercise} viewMode={viewMode} practiceMode={practiceMode} onViewModeChange={setViewMode} onPracticeModeChange={setPracticeMode} /></Screen>;
}

const styles = StyleSheet.create({
  screenContent: { paddingHorizontal: spacing.md, gap: spacing.md }, muted: { color: colors.textMuted }, audioError: { color: colors.gold }, playerHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md }, backButton: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface }, headerCopy: { flex: 1 }, session: { gap: spacing.md }, sessionLandscape: { flexDirection: 'row', alignItems: 'stretch' }, viewer: { borderRadius: radii.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.background }, viewerLandscape: { flex: 1.7, minHeight: 360 }, sidePanel: { gap: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: 'rgba(7,17,31,.85)', padding: spacing.md }, sidePanelLandscape: { flex: 1, justifyContent: 'center' },
  cameraTools: { position: 'absolute', left: spacing.md, top: spacing.md, flexDirection: 'row', flexWrap: 'wrap', gap: 6, maxWidth: '66%' }, cameraTool: { minHeight: 40, flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: 'rgba(3,8,18,.86)', paddingHorizontal: spacing.md, paddingVertical: spacing.sm }, testCameraTool: { borderColor: `${colors.gold}88` }, upcoming: { position: 'absolute', right: spacing.md, top: spacing.xl, minWidth: 118, maxWidth: '44%', gap: 2, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: 'rgba(3,8,18,.84)', padding: spacing.sm }, nextActive: { color: colors.cyan },
  countdown: { position: 'absolute', alignSelf: 'center', top: '38%', width: 112, height: 112, borderRadius: 56, borderWidth: 2, borderColor: colors.violetBright, backgroundColor: 'rgba(3,8,18,.9)', alignItems: 'center', justifyContent: 'center', shadowColor: colors.violet, shadowOpacity: 0.9, shadowRadius: 20 }, complete: { position: 'absolute', left: spacing.xl, right: spacing.xl, bottom: spacing.xl, alignItems: 'center', gap: 4, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.gold, backgroundColor: 'rgba(3,8,18,.9)', padding: spacing.lg },
  scrubber: { height: 22, borderRadius: 11, justifyContent: 'center', backgroundColor: colors.surfaceBright, overflow: 'visible' }, progressFill: { height: 6, borderRadius: 3, backgroundColor: colors.violetBright }, progressThumb: { position: 'absolute', width: 18, height: 18, marginLeft: -9, borderRadius: 9, backgroundColor: colors.cyan, borderWidth: 2, borderColor: colors.white }, times: { flexDirection: 'row', justifyContent: 'space-between' }, playback: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.md }, round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface }, playButton: { width: 62, height: 62, borderRadius: 31, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.violetBright, backgroundColor: `${colors.violet}80`, shadowColor: colors.violet, shadowOpacity: 0.8, shadowRadius: 14 },
  speedRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 5 }, primaryTools: { flexDirection: 'row', gap: spacing.sm }, advancedPanel: { gap: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.md }, optionChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 }, toolRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, tool: { minHeight: 44, flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: spacing.md }, toolActive: { borderColor: colors.violet, backgroundColor: `${colors.violet}18` }, toolDisabled: { opacity: 0.48 }, eventStatus: { gap: 2, minHeight: 44 }, flexText: { flex: 1 },
  summary: { borderColor: `${colors.gold}66` }, summaryEyebrow: { color: colors.gold }, listeningEvidence: { color: colors.cyan, marginTop: spacing.sm }, nextAction: { marginTop: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: `${colors.violet}66`, backgroundColor: `${colors.violet}18`, padding: spacing.md },
  diagnostics: { gap: 4, borderRadius: radii.md, borderWidth: 1, borderColor: `${colors.gold}66`, backgroundColor: `${colors.gold}0D`, padding: spacing.md },
});
