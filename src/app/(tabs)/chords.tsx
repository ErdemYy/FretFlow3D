import { useMemo, useState } from 'react';
import { Heart, Play, Search } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Chip } from '@/components/ui/Chip';
import { AppText } from '@/components/ui/Typography';
import { ChordDiagram } from '@/components/ui/ChordDiagram';
import { GlassCard } from '@/components/ui/GlassCard';
import { GuitarViewport } from '@/features/guitar3d/GuitarViewport';
import { getGuitarCalibration } from '@/features/guitar3d/modelRegistry';
import { mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import { usePracticeAudio } from '@/features/practice/audio/usePracticeAudio';
import { chords, getChord, getChordMidi, getChordPitchNames } from '@/features/learning/chords';
import { colors, fontFamilies, radii, spacing } from '@/theme/tokens';
import { useAppStore } from '@/store/useAppStore';

type Family = 'Tümü' | 'Majör' | 'Minör' | "7'li";

export default function ChordsScreen() {
  const selectedId = useAppStore((state) => state.selectedChordId); const selectChord = useAppStore((state) => state.selectChord);
  const favorites = useAppStore((state) => state.favorites); const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const guitarType = useAppStore((state) => state.guitarType); const setGuitarType = useAppStore((state) => state.setGuitarType);
  const leftHanded = useAppStore((state) => state.leftHanded); const quality = useAppStore((state) => state.graphicsQuality); const volume = useAppStore((state) => state.audioVolume);
  const [family, setFamily] = useState<Family>('Tümü'); const [query, setQuery] = useState('');
  const selected = getChord(selectedId); const { playNote } = usePracticeAudio(guitarType, volume);
  const visible = useMemo(() => chords.filter((chord) => (family === 'Tümü' || chord.family === family) && `${chord.symbol} ${chord.name} ${chord.turkishName}`.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr'))), [family, query]);
  const calibration = getGuitarCalibration(guitarType); const first = selected.strings.find((item) => item.fret !== null)!;
  const focus = mapFretboardPosition(calibration, first.string, first.fret ?? 0, leftHanded);
  const preview = () => getChordMidi(selected).forEach((midi) => playNote(midi, 0.72));
  const open = selected.strings.filter((item) => item.fret === 0).map((item) => item.string).join(', ') || 'Yok';
  const muted = selected.strings.filter((item) => item.fret === null).map((item) => item.string).join(', ') || 'Yok';

  return <Screen><ScreenHeader title="Akorlar" subtitle="10 doğrulanmış başlangıç akoru · 1. tel ince Mi" />
    <View style={styles.chips}>{(['Tümü', 'Majör', 'Minör', "7'li"] as Family[]).map((item) => <Chip key={item} label={item} selected={family === item} accent={item === 'Majör' ? colors.gold : colors.violet} onPress={() => setFamily(item)} />)}</View>
    <View style={styles.search}><Search size={17} color={colors.textMuted} /><TextInput accessibilityLabel="Akor ara" value={query} onChangeText={setQuery} placeholder="Sembol veya Türkçe ad ara…" placeholderTextColor={colors.textSubtle} style={styles.input} /></View>
    {visible.length ? <View style={styles.grid}>{visible.map((chord) => <Pressable accessibilityRole="button" accessibilityLabel={`${chord.name} seç`} key={chord.id} onPress={() => selectChord(chord.id)} style={[styles.chordCard, chord.id === selected.id && styles.chordSelected]}><ChordDiagram chord={chord} size={70} /><AppText variant="h3" style={styles.chordName}>{chord.symbol}</AppText><AppText variant="caption" style={styles.center}>{chord.turkishName}</AppText></Pressable>)}</View> : <GlassCard accessibilityRole="alert"><AppText variant="h3">Sonuç bulunamadı</AppText><AppText variant="caption">Arama sözcüğünü veya akor ailesini değiştir.</AppText><Pressable accessibilityRole="button" onPress={() => { setQuery(''); setFamily('Tümü'); }} style={styles.clear}><AppText variant="label">Filtreleri temizle</AppText></Pressable></GlassCard>}
    <GlassCard><View style={styles.detailHead}><View style={{ flex: 1 }}><AppText variant="label" style={styles.eyebrow}>{selected.difficulty.toLocaleUpperCase('tr')}</AppText><AppText variant="h1">{selected.name}</AppText><AppText>{selected.turkishName} · {selected.notes.join(' · ')}</AppText><AppText variant="caption" style={styles.muted}>Duyulan sesler: {getChordPitchNames(selected).join(', ')}</AppText></View><ChordDiagram chord={selected} size={126} /></View>
      <View style={styles.actions}><Pressable accessibilityRole="button" accessibilityLabel={`${selected.name} akorunu dinle`} onPress={preview} style={styles.play}><Play size={18} color={colors.white} fill={colors.white} /><AppText variant="label">Akoru Dinle</AppText></Pressable><Pressable accessibilityRole="button" accessibilityLabel={favorites.includes(selected.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'} onPress={() => toggleFavorite(selected.id)} style={styles.favorite}><Heart size={23} color={favorites.includes(selected.id) ? colors.red : colors.text} fill={favorites.includes(selected.id) ? colors.red : 'transparent'} /></Pressable></View>
      <View style={styles.facts}><AppText variant="caption">Açık teller: {open}</AppText><AppText variant="caption">Susturulan teller: {muted}</AppText></View>
    </GlassCard>
    <GlassCard style={styles.viewerCard}><View style={styles.viewerHeader}><View><AppText variant="h3">3D Akor Konumu</AppText><AppText variant="caption">Renkli noktalar: parmaklar · ○ açık · × sustur</AppText></View><View style={styles.chips}><Chip label="Akustik" selected={guitarType === 'Akustik'} onPress={() => setGuitarType('Akustik')} /><Chip label="Elektro" selected={guitarType === 'Elektro'} onPress={() => setGuitarType('Elektro')} /></View></View><View style={styles.viewer}><GuitarViewport type={guitarType} mode="Pratik" note={focus} quality={quality} showTarget={false} chord={selected} leftHanded={leftHanded} /></View></GlassCard>
    <View style={styles.infoRow}><GlassCard style={styles.info}><AppText variant="h3">Nasıl Basılır?</AppText>{selected.instructions.map((item, index) => <AppText key={item} style={styles.muted}>{index + 1}. {item}</AppText>)}</GlassCard><GlassCard style={styles.info}><AppText variant="h3">Hatalar ve İpuçları</AppText>{selected.mistakes.map((item) => <AppText key={item} style={styles.warning}>• {item}</AppText>)}{selected.tips.map((item) => <AppText key={item} style={styles.tip}>✓ {item}</AppText>)}</GlassCard></View>
  </Screen>;
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, search: { minHeight: 46, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, gap: spacing.sm }, input: { flex: 1, color: colors.text, fontFamily: fontFamilies.body.medium },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, clear: { minHeight: 44, alignSelf: 'flex-start', justifyContent: 'center', marginTop: spacing.md, paddingHorizontal: spacing.lg, borderRadius: radii.pill, borderWidth: 1, borderColor: `${colors.cyan}66` }, chordCard: { width: '31.2%', minHeight: 145, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', padding: spacing.sm }, chordSelected: { borderColor: colors.gold, backgroundColor: `${colors.gold}0E` }, chordName: { marginTop: spacing.sm }, center: { textAlign: 'center' },
  detailHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md }, eyebrow: { color: colors.violetBright }, muted: { color: colors.textMuted }, actions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg }, play: { flex: 1, minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, backgroundColor: colors.violet, borderRadius: radii.pill }, favorite: { width: 50, height: 50, borderRadius: 25, borderWidth: 1, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' }, facts: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: spacing.sm, marginTop: spacing.md },
  viewerCard: { padding: 0, overflow: 'hidden' }, viewerHeader: { padding: spacing.lg, gap: spacing.md }, viewer: { height: 410, position: 'relative' }, infoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }, info: { flex: 1, minWidth: 260, gap: spacing.sm }, warning: { color: colors.gold }, tip: { color: colors.cyan },
});
