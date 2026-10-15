import { useMemo, useState } from 'react';
import { Heart, Play, Search } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Chip } from '@/components/ui/Chip';
import { AppText } from '@/components/ui/Typography';
import { ChordDiagram } from '@/components/ui/ChordDiagram';
import { GlassCard } from '@/components/ui/GlassCard';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { chords } from '@/data/demo';
import { colors, fontFamilies, radii, spacing } from '@/theme/tokens';
import { useAppStore } from '@/store/useAppStore';

type Family = 'Tümü' | 'Majör' | 'Minör' | "7'li";
export default function ChordsScreen() {
  const selectedId = useAppStore((s) => s.selectedChordId); const selectChord = useAppStore((s) => s.selectChord); const favorites = useAppStore((s) => s.favorites); const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const [family, setFamily] = useState<Family>('Tümü'); const [query, setQuery] = useState('');
  const visible = useMemo(() => chords.filter((chord) => (family === 'Tümü' || chord.family === family) && chord.name.toLowerCase().includes(query.toLowerCase())), [family, query]);
  const selected = chords.find((c) => c.id === selectedId) ?? chords[0];
  return <Screen><ScreenHeader title="Akorlar" subtitle="Keşfet, dinle ve parmaklarına öğret." />
    <View style={styles.chips}>{(['Tümü', 'Majör', 'Minör', "7'li"] as Family[]).map((item) => <Chip key={item} label={item} selected={family === item} accent={item === 'Majör' ? colors.gold : colors.violet} onPress={() => setFamily(item)} />)}</View>
    <GlassCard style={styles.featured}><View style={styles.featuredRow}><View style={styles.featuredCopy}><AppText variant="label" style={{ color: colors.violetBright }}>ÖNE ÇIKAN AKOR</AppText><AppText variant="h1">C Majör</AppText><AppText style={styles.muted}>Gitar yolculuğunun başlangıç noktası. Parlak ve dengeli bir ses.</AppText><Pressable style={styles.play}><Play size={17} color={colors.white} fill={colors.white} /><AppText variant="label">Akoru Çal</AppText></Pressable></View><ChordDiagram chord={chords[0]} size={116} /></View></GlassCard>
    <View style={styles.libraryHeader}><AppText variant="h2">Tüm Akorlar</AppText><View style={styles.search}><Search size={17} color={colors.textMuted} /><TextInput value={query} onChangeText={setQuery} placeholder="Akor ara…" placeholderTextColor={colors.textSubtle} style={styles.input} /></View></View>
    <View style={styles.grid}>{visible.map((chord) => <Pressable key={chord.id} onPress={() => selectChord(chord.id)} style={[styles.chordCard, chord.id === selected.id && styles.chordSelected]}><ChordDiagram chord={chord} size={74} /><AppText variant="h3" style={styles.chordName}>{chord.name}</AppText><AppText variant="caption">{chord.family}</AppText></Pressable>)}</View>
    <GlassCard><View style={styles.detailRow}><View style={styles.detailCopy}><AppText variant="h1">{selected.name} {selected.family}</AppText><AppText style={styles.muted}>Temiz bir ses için parmak uçlarını perdelere dik yerleştir.</AppText><View style={styles.detailActions}><View style={{ flex: 1 }}><PrimaryButton label="Çal" icon={Play} /></View><Pressable onPress={() => toggleFavorite(selected.id)} style={styles.favorite}><Heart size={23} color={favorites.includes(selected.id) ? colors.red : colors.text} fill={favorites.includes(selected.id) ? colors.red : 'transparent'} /></Pressable></View></View><ChordDiagram chord={selected} size={120} /></View></GlassCard>
  </Screen>;
}
const styles = StyleSheet.create({ chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, featured: { borderColor: `${colors.cyan}66` }, featuredRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md }, featuredCopy: { flex: 1, gap: spacing.sm }, muted: { color: colors.textMuted }, play: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.surfaceBright, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderRadius: radii.pill, marginTop: spacing.sm }, libraryHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, search: { width: 155, height: 42, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md, gap: spacing.sm }, input: { flex: 1, color: colors.text, fontFamily: fontFamilies.body.medium, lineHeight: 20 }, grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }, chordCard: { width: '30.8%', minHeight: 150, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', padding: spacing.sm }, chordSelected: { borderColor: colors.gold, backgroundColor: `${colors.gold}0E` }, chordName: { marginTop: spacing.sm }, detailRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg }, detailCopy: { flex: 1, gap: spacing.sm }, detailActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm }, favorite: { width: 52, height: 52, borderRadius: 26, borderWidth: 1, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' } });
