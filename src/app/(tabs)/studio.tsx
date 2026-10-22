import { useMemo, useState } from 'react';
import { router } from 'expo-router';
import { Gauge, Grid3X3, Minus, Music2, Plus, RotateCcw, Sparkles, Volume2 } from 'lucide-react-native';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/Typography';
import { Chip } from '@/components/ui/Chip';
import { GlassCard } from '@/components/ui/GlassCard';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { GuitarViewport } from '@/features/guitar3d/GuitarViewport';
import { mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import { getGuitarCalibration } from '@/features/guitar3d/modelRegistry';
import type { StudioMode } from '@/features/guitar3d/types';
import { colors, radii, spacing } from '@/theme/tokens';
import { useAppStore } from '@/store/useAppStore';
import type { GuitarType } from '@/types';
import { ListeningCard } from '@/features/listening/components/ListeningCard';
import { useListeningSession } from '@/features/listening/useListeningSession';

const actions = [{ id: 'notes', label: 'Nota Keşfet', detail: 'Perdeleri tanı', icon: Sparkles, color: colors.gold }, { id: 'chords', label: 'Akorlar', detail: 'Akor kütüphanesi', icon: Grid3X3, color: colors.violet }, { id: 'scales', label: 'Gamlar', detail: 'Gam çalışmaları', icon: Music2, color: colors.cyan }, { id: 'metronome', label: 'Metronom', detail: 'Ritmini geliştir', icon: Gauge, color: colors.teal }] as const;
const standardTuningMidi = [64, 59, 55, 50, 45, 40] as const;

export default function StudioScreen() {
  const type = useAppStore((s) => s.guitarType);
  const setType = useAppStore((s) => s.setGuitarType);
  const leftHanded = useAppStore((s) => s.leftHanded);
  const graphicsQuality = useAppStore((s) => s.graphicsQuality);
  const listeningCalibration = useAppStore((s) => s.listeningCalibration);
  const updateListeningCalibration = useAppStore((s) => s.updateListeningCalibration);
  const listening = useListeningSession(listeningCalibration);
  const [mode, setMode] = useState<StudioMode>('Keşfet');
  const [showNotes, setShowNotes] = useState(true);
  const [selectedString, setSelectedString] = useState(1);
  const [selectedFret, setSelectedFret] = useState(3);
  const [resetSignal, setResetSignal] = useState(0);
  const calibration = getGuitarCalibration(type);

  const selectType = (nextType: GuitarType) => {
    setSelectedFret((fret) => Math.min(fret, getGuitarCalibration(nextType).fretCount));
    setType(nextType);
  };
  const note = useMemo(
    () => mapFretboardPosition(calibration, selectedString, selectedFret, leftHanded),
    [calibration, leftHanded, selectedFret, selectedString],
  );
  const runAction = (id: typeof actions[number]['id']) => {
    if (id === 'notes') { setMode('Keşfet'); setShowNotes(true); return; }
    if (id === 'chords') { router.push('/chords'); return; }
    if (id === 'scales') { router.push({ pathname: '/songs', params: { category: 'Gam' } }); return; }
    router.push('/settings');
  };

  return <Screen><ScreenHeader title="Stüdyo" subtitle="Gitarını keşfet. Daha iyi çal." />
    <View style={styles.controls}><View style={styles.chips}>{(['Akustik', 'Elektro'] as GuitarType[]).map((item) => <Chip key={item} label={item} selected={type === item} accent={item === 'Akustik' ? colors.gold : colors.cyan} onPress={() => selectType(item)} />)}</View><View style={styles.chips}>{(['Keşfet', 'Pratik'] as StudioMode[]).map((item) => <Chip key={item} label={item} selected={mode === item} onPress={() => setMode(item)} />)}</View></View>
    <View style={styles.viewer}>
      <GuitarViewport key={`${type}-${resetSignal}`} type={type} mode={mode} note={note} quality={graphicsQuality} showTarget={showNotes} />
      <Pressable accessibilityRole="button" accessibilityLabel="3D görünümü sıfırla" style={styles.reset} onPress={() => setResetSignal((value) => value + 1)}><RotateCcw size={18} color={colors.text} /><AppText variant="caption">Görünümü sıfırla</AppText></Pressable>
      <GlassCard style={styles.noteCard}><View style={styles.noteTitle}><AppText variant="h3">{note.noteName} · {selectedString}. Tel · {selectedFret}. Perde</AppText><Volume2 color={colors.cyan} size={19} /></View><View style={styles.info}><View><AppText variant="caption">Frekans</AppText><AppText variant="label">{note.frequency.toFixed(2)} Hz</AppText></View><View><AppText variant="caption">MIDI</AppText><AppText variant="label">{note.midi}</AppText></View><View><AppText variant="caption">Düzen</AppText><AppText variant="label">E A D G B E</AppText></View></View></GlassCard>
      <View style={styles.selectorPanel}>
        <AppText variant="caption">Tel</AppText><View style={styles.stringRow}>{[1, 2, 3, 4, 5, 6].map((string) => <Pressable accessibilityRole="button" accessibilityLabel={`${string}. teli seç`} accessibilityState={{ selected: selectedString === string }} key={string} onPress={() => setSelectedString(string)} style={[styles.stringButton, selectedString === string && styles.selectedButton]}><AppText variant="caption" style={selectedString === string ? styles.selectedText : undefined}>{string}</AppText></Pressable>)}</View>
        <AppText variant="caption">Perde</AppText><View style={styles.fretStepper}><Pressable accessibilityLabel="Perdeyi azalt" style={styles.stepButton} onPress={() => setSelectedFret((fret) => Math.max(0, fret - 1))}><Minus size={17} color={colors.text} /></Pressable><AppText variant="label" style={styles.fretValue}>{selectedFret} / {calibration.fretCount}</AppText><Pressable accessibilityLabel="Perdeyi artır" style={styles.stepButton} onPress={() => setSelectedFret((fret) => Math.min(calibration.fretCount, fret + 1))}><Plus size={17} color={colors.text} /></Pressable></View>
      </View>
      <View style={styles.toggles}><View style={styles.toggle}><AppText variant="caption">Nota hedefi</AppText><Switch accessibilityLabel="Nota hedefini göster" value={showNotes} onValueChange={setShowNotes} trackColor={{ true: colors.violet, false: colors.surfaceBright }} /></View></View>
    </View>
    <ListeningCard session={listening} calibration={listeningCalibration} onCalibrationChange={updateListeningCalibration} targetMidi={standardTuningMidi[selectedString - 1]} targetLabel={`${selectedString}. tel · standart akort`} />
    <View style={styles.actionGrid}>{actions.map(({ id, label, detail, icon: Icon, color }) => <Pressable accessibilityRole="button" accessibilityLabel={`${label}. ${detail}`} key={label} onPress={() => runAction(id)} style={({ pressed }) => [styles.action, pressed && styles.actionPressed]}><Icon size={27} color={color} /><AppText variant="label">{label}</AppText><AppText variant="caption" style={styles.center}>{detail}</AppText></Pressable>)}</View>
  </Screen>;
}

const styles = StyleSheet.create({
  controls: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: spacing.md }, chips: { flexDirection: 'row', gap: spacing.sm },
  viewer: { height: 620, borderRadius: radii.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface },
  reset: { position: 'absolute', top: spacing.lg, left: spacing.lg, minHeight: 44, flexDirection: 'row', gap: spacing.sm, alignItems: 'center', backgroundColor: 'rgba(4,9,18,.82)', borderRadius: radii.pill, borderWidth: 1, borderColor: colors.borderStrong, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  noteCard: { position: 'absolute', top: 72, right: spacing.md, width: '72%' }, noteTitle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm, marginBottom: spacing.md },
  info: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm }, selectorPanel: { position: 'absolute', left: spacing.lg, right: spacing.lg, bottom: 78, gap: 6, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: 'rgba(5,12,24,.92)', padding: spacing.sm },
  stringRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 }, stringButton: { flex: 1, minWidth: 42, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: radii.sm, backgroundColor: colors.surfaceBright }, selectedButton: { backgroundColor: colors.violet }, selectedText: { color: colors.white },
  fretStepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, stepButton: { width: 34, height: 30, alignItems: 'center', justifyContent: 'center', borderRadius: radii.sm, backgroundColor: colors.surfaceBright }, fretValue: { flex: 1, textAlign: 'center' },
  toggles: { position: 'absolute', bottom: spacing.lg, left: spacing.lg, right: spacing.lg, flexDirection: 'row', gap: spacing.sm }, toggle: { flex: 1, minHeight: 50, borderRadius: radii.md, backgroundColor: 'rgba(5,12,24,.9)', borderWidth: 1, borderColor: colors.border, paddingHorizontal: spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, action: { flexGrow: 1, flexBasis: '22%', minHeight: 125, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', gap: 7, padding: spacing.sm }, actionPressed: { opacity: .72, transform: [{ scale: .98 }] }, center: { textAlign: 'center', fontSize: 9 },
});
