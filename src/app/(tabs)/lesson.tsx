import { useCallback, useEffect, useMemo, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { Check, ChevronLeft, ChevronRight, Pause, Play, Repeat2, RotateCcw, Target } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/Typography';
import { Chip } from '@/components/ui/Chip';
import { GlassCard } from '@/components/ui/GlassCard';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { InvalidRouteState } from '@/components/navigation/InvalidRouteState';
import { GuitarViewport } from '@/features/guitar3d/GuitarViewport';
import { getGuitarCalibration } from '@/features/guitar3d/modelRegistry';
import { mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import { usePracticeAudio } from '@/features/practice/audio/usePracticeAudio';
import { TabStrip } from '@/features/practice/components/TabStrip';
import { usePracticeTimeline } from '@/features/practice/engine/usePracticeTimeline';
import { getCurrentNoteEvent } from '@/features/practice/engine/noteAnimation';
import type { NoteEvent } from '@/features/practice/types';
import { getPath, lessons } from '@/features/learning/curriculum';
import { getLessonAccess } from '@/features/learning/access';
import { resolveKnownRouteId } from '@/features/navigation/routeParams';
import { getChord } from '@/features/learning/chords';
import { getTransition } from '@/features/learning/transitions';
import { toDateKey } from '@/features/progress/learningIntelligence';
import { describeExerciseSections } from '@/features/progress/practiceSummary';
import { useAppStore, type TempoTier } from '@/store/useAppStore';
import { colors, radii, spacing } from '@/theme/tokens';

type ViewMode = '3D Gitar' | 'TAB' | 'Bölünmüş';
const tiers: TempoTier[] = [0.5, 0.6, 0.75, 0.9, 1];
const lessonIds = new Set(lessons.map((lesson) => lesson.id));

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const completedLessons = useAppStore((state) => state.completedLessons);
  const resolved = resolveKnownRouteId(id, lessonIds);
  if (resolved.status === 'invalid') return <InvalidRouteState title="Ders bağlantısı geçersiz" />;
  const lesson = resolved.status === 'missing' ? lessons[0] : lessons.find((item) => item.id === resolved.id)!;
  const access = getLessonAccess(lesson.id, completedLessons);
  if (!access.allowed) {
    const titles = access.missingPrerequisiteIds.map((prerequisiteId) => lessons.find((item) => item.id === prerequisiteId)?.title ?? prerequisiteId);
    return <InvalidRouteState title="Bu ders henüz kilitli" message={`Önce şu dersleri tamamla: ${titles.join(', ')}. İlerlemen değiştirilmedi.`} />;
  }
  return <LessonContent lesson={lesson} />;
}

function LessonContent({ lesson }: { lesson: (typeof lessons)[number] }) {
  const path = getPath(lesson.pathId);
  const guitarType = useAppStore((state) => state.guitarType); const quality = useAppStore((state) => state.graphicsQuality); const leftHanded = useAppStore((state) => state.leftHanded); const volume = useAppStore((state) => state.audioVolume); const metronome = useAppStore((state) => state.metronome);
  const storedStep = useAppStore((state) => state.lessonSteps[lesson.id] ?? 0); const openLesson = useAppStore((state) => state.openLesson); const setLessonStep = useAppStore((state) => state.setLessonStep); const completeLesson = useAppStore((state) => state.completeLesson); const completedLessons = useAppStore((state) => state.completedLessons);
  const tempo = useAppStore((state) => state.selectedTempoTier); const setTempo = useAppStore((state) => state.setTempoTier); const completeTempo = useAppStore((state) => state.completeTempoTier);
  const completedTempoTiers = useAppStore((state) => state.completedTempoTiers);
  const recordPracticeSession = useAppStore((state) => state.recordPracticeSession);
  const [mode, setMode] = useState<ViewMode>('Bölünmüş'); const [transitionSide, setTransitionSide] = useState<'before' | 'after'>('before');
  const { playNote, playMetronome, errorMessage: audioError } = usePracticeAudio(guitarType, volume);
  const onNotes = useCallback((notes: NoteEvent[]) => notes.forEach((note) => playNote(note.midi, note.velocity)), [playNote]);
  const timeline = usePracticeTimeline({ exercise: lesson.exercise, metronome, onNotes, onBeat: playMetronome }); const { snapshot, visualEvents } = timeline; const setTimelineSpeed = timeline.setSpeed;
  useEffect(() => { openLesson(lesson.id); }, [lesson.id, openLesson]);
  useEffect(() => { setTimelineSpeed(tempo); }, [setTimelineSpeed, tempo]);
  const stepIndex = Math.min(storedStep, lesson.steps.length - 1); const step = lesson.steps[stepIndex];
  const transition = lesson.transitionId ? getTransition(lesson.transitionId) : undefined;
  const chord = lesson.chordId ? getChord(transition ? (transitionSide === 'before' ? transition.fromId : transition.toId) : lesson.chordId) : undefined;
  const event = getCurrentNoteEvent(lesson.exercise.notes, snapshot.positionMs);
  const calibration = getGuitarCalibration(guitarType);
  const selectedNote = useMemo(() => mapFretboardPosition(calibration, step.note?.string ?? event.string, step.note?.fret ?? event.fret, leftHanded), [calibration, event.fret, event.string, leftHanded, step.note?.fret, step.note?.string]);
  const isPlaying = snapshot.status === 'playing' || snapshot.status === 'countdown'; const isComplete = completedLessons.includes(lesson.id);
  const labels = transition ? Array.from({ length: transition.repetitions * 2 }, (_, index) => ({ atMs: index * (60000 / transition.bpm) * 2, label: getChord(index % 2 === 0 ? transition.fromId : transition.toId).symbol })) : chord ? [{ atMs: 0, label: chord.symbol }] : [];
  const move = (delta: number) => { const next = Math.max(0, Math.min(lesson.steps.length - 1, stepIndex + delta)); setLessonStep(lesson.id, next); timeline.seek(0); };
  const finishStep = () => {
    if (stepIndex < lesson.steps.length - 1) { move(1); return; }
    if (!isComplete) {
      const now = new Date(); const activeSeconds = Math.round(snapshot.activeElapsedMs / 1000);
      completeLesson(lesson.id, 0);
      if (activeSeconds >= 1) recordPracticeSession({ id: `lesson-${lesson.id}-${now.getTime()}`, exerciseId: lesson.exercise.id, exerciseTitle: lesson.exercise.title, lessonId: lesson.id, catalogId: null, completedAt: now.toISOString(), dateKey: toDateKey(now), activeSeconds, speed: tempo, sectionsCovered: describeExerciseSections(lesson.exercise.notes.map((note) => note.string)), chordIds: lesson.chordId ? [lesson.chordId] : [], completed: true, requestedReview: false, source: 'lesson', listeningEvidence: null });
    }
    completeTempo(tempo);
  };

  return <Screen><View style={styles.top}><Pressable accessibilityLabel="Geri" onPress={() => router.back()} style={styles.round}><ChevronLeft color={colors.text} /></Pressable><View style={{ flex: 1 }}><AppText variant="h2">{lesson.title}</AppText><AppText style={styles.muted}>{path.title} · {lesson.durationMinutes} dk</AppText></View><Pressable accessibilityLabel="Dersi sıfırla" onPress={() => { setLessonStep(lesson.id, 0); timeline.restart(); }} style={styles.round}><RotateCcw color={colors.text} /></Pressable></View>
    <View style={styles.stepRow}>{lesson.steps.map((item, index) => <Pressable accessibilityLabel={`${item.title} adımına git`} onPress={() => setLessonStep(lesson.id, index)} key={item.id} style={styles.step}><View style={[styles.stepDot, index <= stepIndex && styles.stepActive]}>{index < stepIndex || isComplete ? <Check size={14} color={colors.white} /> : <AppText variant="caption">{index + 1}</AppText>}</View><AppText variant="caption" style={[styles.stepLabel, index === stepIndex && styles.activeLabel]}>{item.title}</AppText></Pressable>)}</View>
    <GlassCard><View style={styles.objective}><View style={styles.objectiveCopy}><AppText variant="label" style={styles.eyebrow}>{path.title.toLocaleUpperCase('tr')}</AppText><AppText variant="h1">{lesson.title}</AppText><AppText style={styles.muted}>{lesson.description}</AppText></View><View style={styles.goal}><View style={styles.goalTitle}><Target color={colors.cyan} size={20} /><AppText variant="label" style={{ color: colors.cyan }}>HEDEFLER</AppText></View>{lesson.objectives.map((item) => <AppText key={item} variant="caption">• {item}</AppText>)}</View></View></GlassCard>
    <GlassCard><AppText variant="label" style={{ color: colors.cyan }}>ADIM {stepIndex + 1} / {lesson.steps.length}</AppText><AppText variant="h2">{step.title}</AppText><AppText style={styles.muted}>{step.instruction}</AppText>{step.interaction === 'self-check' ? <AppText variant="caption" style={styles.disclaimer}>Tamamlama, yönlendirilmiş çalışmanın bittiğini gösterir; fiziksel çalım doğruluğu ölçülmez.</AppText> : null}</GlassCard>
    <View style={styles.chips}>{(['3D Gitar', 'TAB', 'Bölünmüş'] as ViewMode[]).map((item) => <Chip key={item} label={item} selected={mode === item} onPress={() => setMode(item)} />)}</View>
    {transition ? <GlassCard><AppText variant="h3">Geçiş: {getChord(transition.fromId).symbol} → {getChord(transition.toId).symbol}</AppText><View style={styles.chips}><Chip label={`Önce: ${getChord(transition.fromId).symbol}`} selected={transitionSide === 'before'} onPress={() => setTransitionSide('before')} /><Chip label={`Sonra: ${getChord(transition.toId).symbol}`} selected={transitionSide === 'after'} onPress={() => setTransitionSide('after')} /></View><AppText variant="caption" style={styles.muted}>{transition.anchorFingers.length ? `Sabit kalan parmaklar: ${transition.anchorFingers.join(', ')}` : 'Bu geçişte gerçekten sabit kalan parmak yok.'}</AppText>{transition.guidance.map((item) => <AppText key={item}>• {item}</AppText>)}</GlassCard> : null}
    {audioError ? <GlassCard accessibilityRole="alert"><AppText style={styles.audioError}>{audioError}</AppText></GlassCard> : null}
    {mode !== 'TAB' ? <View style={styles.viewer}><GuitarViewport type={guitarType} mode="Pratik" note={selectedNote} quality={quality} showTarget={!chord} chord={chord} practiceNotes={step.interaction === 'practice' ? lesson.exercise.notes : undefined} visualEvents={visualEvents} getMusicalTime={timeline.getMusicalTime} leftHanded={leftHanded} /></View> : null}
    {mode !== '3D Gitar' ? <TabStrip notes={lesson.exercise.notes} currentMs={snapshot.positionMs} durationMs={snapshot.durationMs} onSeek={timeline.seek} chordLabels={labels} /> : null}
    <GlassCard><View style={styles.timeline}><AppText variant="caption">%{Math.round(Math.max(0, snapshot.positionMs) / snapshot.durationMs * 100)}</AppText><View style={{ flex: 1 }}><ProgressBar progress={Math.max(0, snapshot.positionMs) / snapshot.durationMs * 100} /></View></View><View style={styles.chips}>{tiers.map((tier) => <Chip key={tier} label={`${completedTempoTiers.includes(tier) ? '✓ ' : ''}%${tier * 100}`} selected={tempo === tier} onPress={() => { setTempo(tier); timeline.setSpeed(tier); }} />)}</View><View style={styles.playback}><Pressable accessibilityRole="button" accessibilityLabel="Egzersizi yeniden başlat" hitSlop={10} onPress={timeline.restart}><RotateCcw color={colors.textMuted} /></Pressable><Pressable accessibilityRole="button" accessibilityLabel="Önceki adım" hitSlop={10} onPress={() => move(-1)} disabled={stepIndex === 0}><ChevronLeft color={stepIndex === 0 ? colors.textSubtle : colors.text} size={30} /></Pressable><Pressable accessibilityRole="button" accessibilityLabel={isPlaying ? 'Duraklat' : 'Oynat'} onPress={timeline.playPause} style={styles.playButton}>{isPlaying ? <Pause color={colors.white} fill={colors.white} /> : <Play color={colors.white} fill={colors.white} />}</Pressable><Pressable accessibilityRole="button" accessibilityLabel="Sonraki adım" hitSlop={10} onPress={() => move(1)} disabled={stepIndex === lesson.steps.length - 1}><ChevronRight color={stepIndex === lesson.steps.length - 1 ? colors.textSubtle : colors.text} size={30} /></Pressable><Pressable accessibilityRole="button" accessibilityLabel={snapshot.loop ? 'Döngüyü kapat' : 'Tüm egzersizi döngüye al'} hitSlop={10} onPress={() => timeline.setLoop(snapshot.loop ? null : { startMs: 0, endMs: snapshot.durationMs })}><Repeat2 color={snapshot.loop ? colors.violetBright : colors.textMuted} /></Pressable></View><PrimaryButton label={isComplete ? 'Ders Tamamlandı (öz bildirim)' : stepIndex === lesson.steps.length - 1 ? 'Dersi Tamamla' : 'Sonraki Adım'} icon={isComplete ? Check : ChevronRight} onPress={finishStep} /></GlassCard>
  </Screen>;
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.md }, round: { width: 46, height: 46, borderRadius: 23, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' }, muted: { color: colors.textMuted }, audioError: { color: colors.gold }, eyebrow: { color: colors.violetBright }, disclaimer: { color: colors.gold, marginTop: spacing.sm },
  stepRow: { flexDirection: 'row', justifyContent: 'space-between' }, step: { alignItems: 'center', flex: 1 }, stepDot: { width: 34, height: 34, borderRadius: 17, borderWidth: 1, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface }, stepActive: { borderColor: colors.violetBright, backgroundColor: `${colors.violet}88` }, stepLabel: { textAlign: 'center', fontSize: 9, marginTop: 5 }, activeLabel: { color: colors.text },
  objective: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xl }, objectiveCopy: { flexGrow: 1, flexBasis: 220, minWidth: 220 }, goal: { flex: 1, minWidth: 220, borderRadius: radii.md, backgroundColor: `${colors.cyan}0B`, borderWidth: 1, borderColor: `${colors.cyan}33`, padding: spacing.md, gap: spacing.sm }, goalTitle: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, viewer: { height: 450, borderRadius: radii.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.borderStrong },
  timeline: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md }, playback: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', marginVertical: spacing.xl }, playButton: { width: 64, height: 64, borderRadius: 32, backgroundColor: `${colors.violet}88`, borderWidth: 2, borderColor: colors.violetBright, alignItems: 'center', justifyContent: 'center' },
});
