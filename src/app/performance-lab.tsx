import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Redirect, router } from 'expo-router';
import { ArrowLeft, Focus, Gauge, Guitar, Minus, Plus, RotateCcw, Sparkles, Waves } from 'lucide-react-native';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText } from '@/components/ui/Typography';
import { usePracticeTimeline } from '@/features/practice/engine/usePracticeTimeline';
import { getGuitarCalibration, getPrototypeGuitarCalibration } from '@/features/guitar3d/modelRegistry';
import { PerformancePrototypeScene } from '@/features/guitar3d/prototype/PerformancePrototypeScene';
import { prototypeExercise, prototypeTests } from '@/features/guitar3d/prototype/prototypeExercise';
import type { CameraView } from '@/features/guitar3d/types';
import type { GuitarType } from '@/types';
import { colors, radii, spacing } from '@/theme/tokens';

const intensities = [0.65, 1, 1.35] as const;

function ControlButton({ label, active, onPress, icon }: { label: string; active?: boolean; onPress: () => void; icon?: React.ReactNode }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected: active }} onPress={onPress} style={({ pressed }) => [styles.control, active && styles.controlActive, pressed && styles.pressed]}>
    {icon}<AppText variant="caption" style={active ? styles.controlTextActive : undefined}>{label}</AppText>
  </Pressable>;
}

export default function PerformanceLabScreen() {
  const { width, height } = useWindowDimensions();
  const compact = width < 720;
  const [guitarType, setGuitarType] = useState<GuitarType>('Akustik');
  const [modelSource, setModelSource] = useState<'old' | 'new'>('new');
  const [cameraView, setCameraView] = useState<CameraView>('full');
  const [intensity, setIntensity] = useState<(typeof intensities)[number]>(1);
  const [slowMotion, setSlowMotion] = useState(false);
  const [orbit, setOrbit] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [loadedPath, setLoadedPath] = useState('');
  const [loadError, setLoadError] = useState<string | null>(null);
  const freezeAt = useRef<number | null>(null);
  const [lastTest, setLastTest] = useState<readonly Parameters<ReturnType<typeof usePracticeTimeline>['triggerVisualTest']>[0][]>(prototypeTests.fretted);
  const timeline = usePracticeTimeline({ exercise: prototypeExercise, metronome: false, onNotes: () => undefined, onBeat: () => undefined });
  const setTimelineSpeed = timeline.setSpeed;
  const triggerVisualTest = timeline.triggerVisualTest;
  const playPause = timeline.playPause;
  const calibration = useMemo(() => modelSource === 'new' ? getPrototypeGuitarCalibration(guitarType) : getGuitarCalibration(guitarType), [guitarType, modelSource]);
  const ready = loadedPath === calibration.assetPath;
  useEffect(() => { setTimelineSpeed(slowMotion ? 0.5 : 1); }, [setTimelineSpeed, slowMotion]);
  useEffect(() => {
    if (freezeAt.current !== null && timeline.snapshot.positionMs >= freezeAt.current && timeline.snapshot.status === 'playing') {
      playPause();
      freezeAt.current = null;
    }
  }, [playPause, timeline.snapshot.positionMs, timeline.snapshot.status]);
  const trigger = useCallback((notes: readonly Parameters<typeof triggerVisualTest>[0][]) => {
    setLastTest(notes);
    notes.forEach((note) => triggerVisualTest(note));
  }, [triggerVisualTest]);
  const inspect = (musicalDelay: number) => {
    timeline.seek(timeline.getMusicalTime());
    trigger(lastTest);
    freezeAt.current = timeline.getMusicalTime() + musicalDelay;
    if (timeline.snapshot.status === 'paused') playPause();
  };
  const returnToFull = () => { setCameraView('full'); setZoom(1); setOrbit(0); };
  const stageHeight = compact ? Math.min(590, Math.max(430, height * 0.62)) : Math.max(560, height - 176);

  if (!__DEV__) return <Redirect href="/" />;
  return <LinearGradient colors={['#080D17', '#121B2B', '#080E19']} style={styles.root}>
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable accessibilityRole="button" accessibilityLabel="Geri dön" onPress={() => router.back()} style={styles.back}><ArrowLeft size={20} color="#F4ECDD" /></Pressable>
        <View style={styles.headerCopy}><AppText variant="caption" style={styles.eyebrow}>DEVELOPMENT · PERFORMANCE LAB</AppText><AppText variant="h2">Cinematic instrument study</AppText></View>
        <View style={styles.live}><View style={[styles.liveDot, ready && styles.liveDotReady]} /><AppText variant="caption">{ready ? 'REAL GLB · LIVE' : 'LOADING GLB'}</AppText></View>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
      <View style={[styles.layout, !compact && styles.layoutWide]}>
        <View style={[styles.stage, !compact && styles.stageWide, compact && styles.stageCompact, { height: stageHeight }]}>
          <PerformancePrototypeScene calibration={calibration} cameraView={cameraView} intensity={intensity} orbit={orbit} zoom={zoom} visualEvents={timeline.visualEvents} getMusicalTime={timeline.getMusicalTime} onReady={() => setLoadedPath(calibration.assetPath)} onError={setLoadError} />
          {!ready || loadError ? <View pointerEvents="none" style={styles.loading}>{loadError ? <AppText variant="caption">Model/HDRI yüklenemedi: {loadError}</AppText> : <><ActivityIndicator color="#D7B06A" size="large" /><AppText variant="caption">Gerçek gitar modeli hazırlanıyor…</AppText></>}</View> : null}
          {!compact ? <View pointerEvents="none" style={styles.stageTitle}><AppText variant="caption" style={styles.eyebrow}>{guitarType.toUpperCase()} · {cameraView === 'full' ? 'FULL INSTRUMENT' : 'FRETBOARD PERFORMANCE'}</AppText>{width >= 1200 ? <AppText variant="h3">{cameraView === 'full' ? 'Headstock to bridge, one composed frame' : 'Fret-to-bridge response study'}</AppText> : null}</View> : null}
          {!compact ? <View pointerEvents="none" style={styles.legend}><View style={styles.legendLine} /><AppText variant="caption">6 calibrated dynamic strings</AppText></View> : null}
        </View>
        {compact ? <View style={styles.row}><ControlButton label="Pluck" onPress={() => trigger(prototypeTests.openString)} /><ControlButton label="Note" onPress={() => trigger(prototypeTests.fretted)} /><ControlButton label="Chord" onPress={() => trigger(prototypeTests.chord)} /><ControlButton label={cameraView === 'full' ? 'Close-up' : 'Full view'} onPress={() => cameraView === 'full' ? setCameraView('fretboard') : returnToFull()} /></View> : null}
        <View style={[styles.panel, !compact && styles.panelWide]}>
          <View style={styles.section}><AppText variant="caption" style={styles.sectionTitle}>INSTRUMENT</AppText><View style={styles.row}><ControlButton label="Acoustic" active={guitarType === 'Akustik'} onPress={() => { setLoadError(null); setGuitarType('Akustik'); }} icon={<Guitar size={16} color={guitarType === 'Akustik' ? '#F0C77B' : colors.textMuted} />} /><ControlButton label="Electric" active={guitarType === 'Elektro'} onPress={() => { setLoadError(null); setGuitarType('Elektro'); }} icon={<Guitar size={16} color={guitarType === 'Elektro' ? '#F0C77B' : colors.textMuted} />} /></View><View style={styles.row}><ControlButton label="Old model" active={modelSource === 'old'} onPress={() => { setLoadError(null); setModelSource('old'); }} /><ControlButton label="New candidate" active={modelSource === 'new'} onPress={() => { setLoadError(null); setModelSource('new'); }} /></View><AppText variant="caption">{calibration.displayName}</AppText><AppText variant="caption">Studio Small 09 · HDRI / local prototype</AppText></View>
          <View style={styles.section}><AppText variant="caption" style={styles.sectionTitle}>CAMERA COMPOSITION</AppText><View style={styles.row}><ControlButton label="Full guitar" active={cameraView === 'full'} onPress={returnToFull} icon={<RotateCcw size={16} color={cameraView === 'full' ? '#F0C77B' : colors.textMuted} />} /><ControlButton label="Close performance" active={cameraView === 'fretboard'} onPress={() => setCameraView('fretboard')} icon={<Focus size={16} color={cameraView === 'fretboard' ? '#F0C77B' : colors.textMuted} />} /></View><View style={styles.row}><ControlButton label="Rotate −" onPress={() => setOrbit((value) => Math.max(-0.7, value - 0.12))} /><ControlButton label="Rotate +" onPress={() => setOrbit((value) => Math.min(0.7, value + 0.12))} /><ControlButton label="Zoom −" onPress={() => setZoom((value) => Math.max(0.82, value - 0.08))} icon={<Minus size={14} color={colors.textMuted} />} /><ControlButton label="Zoom +" onPress={() => setZoom((value) => Math.min(1.34, value + 0.08))} icon={<Plus size={14} color={colors.textMuted} />} /></View></View>
          <View style={styles.section}><AppText variant="caption" style={styles.sectionTitle}>MUSICAL RESPONSE TESTS</AppText><View style={styles.testGrid}><ControlButton label="Open-string pluck" onPress={() => trigger(prototypeTests.openString)} icon={<Waves size={16} color="#D7B06A" />} /><ControlButton label="Fretted impact" onPress={() => trigger(prototypeTests.fretted)} icon={<Sparkles size={16} color="#D7B06A" />} /><ControlButton label="Rising musical note" onPress={() => trigger(prototypeTests.risingNote)} icon={<Sparkles size={16} color="#D7B06A" />} /><ControlButton label="Six-string chord" onPress={() => trigger(prototypeTests.chord)} icon={<Waves size={16} color="#D7B06A" />} /></View></View>
          <View style={styles.section}><AppText variant="caption" style={styles.sectionTitle}>JUDGEMENT CONTROLS</AppText><View style={styles.row}>{intensities.map((value) => <ControlButton key={value} label={value === 0.65 ? 'Restrained' : value === 1 ? 'Balanced' : 'Pronounced'} active={intensity === value} onPress={() => setIntensity(value)} />)}</View><ControlButton label={slowMotion ? 'Slow motion · 0.5×' : 'Realtime · 1×'} active={slowMotion} onPress={() => setSlowMotion((value) => !value)} icon={<Gauge size={16} color={slowMotion ? '#F0C77B' : colors.textMuted} />} /></View>
          <View style={styles.section}><AppText variant="caption" style={styles.sectionTitle}>FRAME INSPECTION</AppText><View style={styles.row}><ControlButton label="Inspect onset" onPress={() => inspect(180)} /><ControlButton label="Inspect rise" onPress={() => inspect(2600)} /><ControlButton label={timeline.snapshot.status === 'paused' ? 'Resume clock' : 'Pause clock'} onPress={() => { freezeAt.current = null; playPause(); }} /><ControlButton label="Clear effects" onPress={() => { freezeAt.current = null; timeline.seek(timeline.getMusicalTime()); }} /></View><AppText variant="caption">{timeline.snapshot.status === 'paused' ? 'Frozen' : 'Running'} · {timeline.visualEvents.length} retained onsets</AppText></View>
          <View style={styles.note}><AppText variant="caption">Prototype only. Production Practice rendering is unchanged. All effects read musical milliseconds from PracticeTimeline.</AppText></View>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  </LinearGradient>;
}

const styles = StyleSheet.create({
  root: { flex: 1 }, safe: { flex: 1 },
  header: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, borderBottomWidth: 1, borderBottomColor: 'rgba(230,205,160,.14)' },
  back: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(230,205,160,.2)', backgroundColor: 'rgba(255,255,255,.035)' },
  headerCopy: { flex: 1 }, eyebrow: { color: '#D7B06A', letterSpacing: 1.4 }, live: { flexDirection: 'row', alignItems: 'center', gap: 7 }, liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.textSubtle }, liveDotReady: { backgroundColor: '#82C995' },
  scrollContent: { flexGrow: 1, backgroundColor: '#080D17' }, layout: { flex: 1, gap: spacing.md, padding: spacing.md }, layoutWide: { flexDirection: 'row' },
  stage: { position: 'relative', minHeight: 430, overflow: 'hidden', borderRadius: radii.xl, borderWidth: 1, borderColor: 'rgba(230,205,160,.2)', backgroundColor: '#101724' }, stageWide: { flex: 1 }, stageCompact: { flexGrow: 0, flexShrink: 0, flexBasis: 'auto' },
  stageTitle: { position: 'absolute', left: spacing.lg, top: spacing.lg, maxWidth: '62%', gap: 3 }, legend: { position: 'absolute', right: spacing.lg, top: spacing.lg, flexDirection: 'row', alignItems: 'center', gap: 8 }, legendLine: { width: 28, height: 2, backgroundColor: '#D7B06A' }, loading: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: 'rgba(7,7,6,.72)' },
  panel: { gap: spacing.md, paddingBottom: spacing.xxl }, panelWide: { width: 360, paddingVertical: spacing.sm, overflow: 'hidden' }, section: { gap: spacing.sm }, sectionTitle: { color: '#AFA28D', letterSpacing: 1.2 }, row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, testGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  control: { minHeight: 40, flexGrow: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, borderRadius: radii.md, borderWidth: 1, borderColor: 'rgba(230,205,160,.16)', backgroundColor: 'rgba(255,255,255,.035)', paddingHorizontal: spacing.md, paddingVertical: spacing.sm }, controlActive: { borderColor: 'rgba(240,199,123,.72)', backgroundColor: 'rgba(215,176,106,.13)' }, controlTextActive: { color: '#F0C77B' }, pressed: { opacity: 0.72 },
  note: { borderLeftWidth: 2, borderLeftColor: '#D7B06A', paddingLeft: spacing.md, opacity: 0.82 },
});
