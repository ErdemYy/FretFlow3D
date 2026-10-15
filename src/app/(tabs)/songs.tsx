import { useMemo, useState } from 'react';
import { router } from 'expo-router';
import { Search } from 'lucide-react-native';
import { StyleSheet, TextInput, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Chip } from '@/components/ui/Chip';
import { SongCard } from '@/components/ui/SongCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { songs } from '@/data/demo';
import { colors, fontFamilies, radii, spacing } from '@/theme/tokens';
import type { Difficulty, GuitarType } from '@/types';

type DifficultyFilter = Difficulty | 'Tümü';
type GuitarFilter = GuitarType | 'Tümü';

export default function SongsScreen() {
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('Tümü');
  const [guitar, setGuitar] = useState<GuitarFilter>('Tümü');
  const filtered = useMemo(() => songs.filter((song) => (difficulty === 'Tümü' || song.difficulty === difficulty) && (guitar === 'Tümü' || song.guitar === guitar) && `${song.title} ${song.collection}`.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr'))), [query, difficulty, guitar]);
  return <Screen><ScreenHeader title="Şarkılar" subtitle="Kendi ritmini seç, adım adım öğren." />
    <View style={styles.search}><Search color={colors.textMuted} size={21} /><TextInput value={query} onChangeText={setQuery} placeholder="Şarkı veya koleksiyon ara…" placeholderTextColor={colors.textSubtle} style={styles.input} /></View>
    <View style={styles.filters}><View style={styles.chips}>{(['Tümü', 'Başlangıç', 'Orta', 'İleri'] as DifficultyFilter[]).map((item) => <Chip key={item} label={item} selected={difficulty === item} accent={item === 'İleri' ? colors.red : item === 'Orta' ? colors.gold : colors.violet} onPress={() => setDifficulty(item)} />)}</View><View style={styles.chips}>{(['Tümü', 'Akustik', 'Elektro'] as GuitarFilter[]).map((item) => <Chip key={item} label={item} selected={guitar === item} accent={item === 'Akustik' ? colors.gold : colors.cyan} onPress={() => setGuitar(item)} />)}</View></View>
    <View style={styles.list}><SectionHeader title={`${filtered.length} parça`} />{filtered.map((song) => <SongCard key={song.id} song={song} onPress={() => router.push('/practice')} />)}</View>
  </Screen>;
}
const styles = StyleSheet.create({ search: { height: 56, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, gap: spacing.md }, input: { flex: 1, color: colors.text, fontFamily: fontFamilies.body.medium, fontSize: 15, lineHeight: 22 }, filters: { gap: spacing.md }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, list: { gap: spacing.md } });
