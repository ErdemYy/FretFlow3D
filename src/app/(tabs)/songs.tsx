import { useMemo, useState } from 'react';
import { router, type Href } from 'expo-router';
import { Heart, Search } from 'lucide-react-native';
import { StyleSheet, TextInput, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Chip } from '@/components/ui/Chip';
import { SongCard } from '@/components/ui/SongCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AppText } from '@/components/ui/Typography';
import { catalogById, catalogItems, filterCatalog, type CatalogCategory } from '@/features/catalog';
import { useAppStore } from '@/store/useAppStore';
import { colors, fontFamilies, radii, spacing } from '@/theme/tokens';
import type { Difficulty, GuitarType } from '@/types';

type DifficultyFilter = Difficulty | 'Tümü';
type GuitarFilter = GuitarType | 'Tümü';
type CategoryFilter = CatalogCategory | 'Tümü';
const categories: CategoryFilter[] = ['Tümü', 'Şarkı', 'Melodi', 'Akor', 'Ritim', 'Gam', 'Program'];

export default function SongsScreen() {
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('Tümü');
  const [guitar, setGuitar] = useState<GuitarFilter>('Tümü');
  const [category, setCategory] = useState<CategoryFilter>('Tümü');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const favorites = useAppStore((state) => state.favorites);
  const recentIds = useAppStore((state) => state.recentCatalogIds);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const recent = recentIds.map((id) => catalogById.get(id)).filter((item) => item !== undefined).slice(0, 3);
  const filtered = useMemo(() => filterCatalog(catalogItems, {
    query, difficulty: difficulty === 'Tümü' ? undefined : difficulty, guitar: guitar === 'Tümü' ? undefined : guitar,
    category: category === 'Tümü' ? undefined : category, favoriteIds: favoritesOnly ? favorites : undefined,
  }), [category, difficulty, favorites, favoritesOnly, guitar, query]);
  const openDetail = (id: string) => router.push({ pathname: '/song-detail', params: { id } } as unknown as Href);

  return <Screen><ScreenHeader title="Çalışma Kütüphanesi" subtitle="Özgün, çevrimdışı ve zaman çizgisine bağlı içerikler." />
    <View style={styles.search}><Search color={colors.textMuted} size={21} /><TextInput accessibilityLabel="Katalogda ara" value={query} onChangeText={setQuery} placeholder="Başlık, etiket, ton veya kategori ara…" placeholderTextColor={colors.textSubtle} style={styles.input} /></View>
    <View style={styles.filters}>
      <View style={styles.chips}>{(['Tümü', 'Başlangıç', 'Orta', 'İleri'] as DifficultyFilter[]).map((item) => <Chip key={item} label={item} selected={difficulty === item} accent={item === 'İleri' ? colors.red : item === 'Orta' ? colors.gold : colors.violet} onPress={() => setDifficulty(item)} />)}</View>
      <View style={styles.chips}>{(['Tümü', 'Akustik', 'Elektro'] as GuitarFilter[]).map((item) => <Chip key={item} label={item} selected={guitar === item} accent={item === 'Akustik' ? colors.gold : colors.cyan} onPress={() => setGuitar(item)} />)}</View>
      <View style={styles.chips}>{categories.map((item) => <Chip key={item} label={item} selected={category === item} onPress={() => setCategory(item)} />)}<Chip label="Favoriler" selected={favoritesOnly} accent={colors.red} onPress={() => setFavoritesOnly((value) => !value)} /></View>
    </View>
    {!query && difficulty === 'Tümü' && guitar === 'Tümü' && category === 'Tümü' && !favoritesOnly && recent.length ? <View style={styles.list}><SectionHeader title="Son çalışılanlar" />{recent.map((song) => <SongCard key={'recent-' + song.id} song={song} favorite={favorites.includes(song.id)} onToggleFavorite={() => toggleFavorite(song.id)} onPress={() => openDetail(song.id)} />)}</View> : null}
    <View style={styles.list}><SectionHeader title={filtered.length + ' içerik'} />{filtered.length ? filtered.map((song) => <SongCard key={song.id} song={song} favorite={favorites.includes(song.id)} onToggleFavorite={() => toggleFavorite(song.id)} onPress={() => openDetail(song.id)} />) : <View style={styles.empty}><Heart color={colors.textMuted} size={28} /><AppText variant="h3">Eşleşen içerik yok</AppText><AppText variant="body" style={styles.emptyCopy}>Arama sözcüğünü veya filtrelerden birini değiştir.</AppText></View>}</View>
  </Screen>;
}

const styles = StyleSheet.create({ search: { minHeight: 56, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, gap: spacing.md }, input: { flex: 1, minWidth: 0, color: colors.text, fontFamily: fontFamilies.body.medium, fontSize: 15, lineHeight: 22 }, filters: { gap: spacing.md }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, list: { gap: spacing.md }, empty: { minHeight: 170, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, borderWidth: 1, borderColor: colors.border, borderRadius: radii.lg, backgroundColor: colors.surface, padding: spacing.xl }, emptyCopy: { color: colors.textMuted, textAlign: 'center' } });
