import { useMemo, useState } from 'react';
import { router, useLocalSearchParams, type Href } from 'expo-router';
import { Heart, RotateCcw, Search, WifiOff } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Chip } from '@/components/ui/Chip';
import { SongCard } from '@/components/ui/SongCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AppText } from '@/components/ui/Typography';
import { catalogById, catalogItems, filterCatalog, type CatalogCategory, type CatalogItem } from '@/features/catalog';
import { useAppStore } from '@/store/useAppStore';
import { colors, fontFamilies, radii, spacing } from '@/theme/tokens';
import type { Difficulty, GuitarType } from '@/types';

type DifficultyFilter = Difficulty | 'Tümü';
type GuitarFilter = GuitarType | 'Tümü';
type CategoryFilter = CatalogCategory | 'Tümü';
type Sort = 'Önerilen' | 'Kolaydan zora' | 'Tempo' | 'Başlık';
const categories: CategoryFilter[] = ['Tümü', 'Şarkı', 'Melodi', 'Akor', 'Ritim', 'Gam', 'Program'];
const difficultyRank: Record<Difficulty, number> = { Başlangıç: 0, Orta: 1, İleri: 2 };

export default function SongsScreen() {
  const params = useLocalSearchParams<{ category?: string; query?: string }>();
  const initialCategory = typeof params.category === 'string' && categories.includes(params.category as CategoryFilter) ? params.category as CategoryFilter : 'Tümü';
  const [query, setQuery] = useState(typeof params.query === 'string' ? params.query : '');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('Tümü');
  const [guitar, setGuitar] = useState<GuitarFilter>('Tümü');
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [sort, setSort] = useState<Sort>('Önerilen');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const favorites = useAppStore((state) => state.favorites);
  const recentIds = useAppStore((state) => state.recentCatalogIds);
  const sessions = useAppStore((state) => state.practiceSessions);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const recent = recentIds.map((id) => catalogById.get(id)).filter((item): item is CatalogItem => item !== undefined).slice(0, 3);
  const completedIds = new Set(sessions.filter((session) => session.completed && session.catalogId).map((session) => session.catalogId));
  const progressFor = (item: CatalogItem) => completedIds.has(item.id) ? 100 : recentIds.includes(item.id) ? 35 : 0;
  const clearFilters = () => { setQuery(''); setDifficulty('Tümü'); setGuitar('Tümü'); setCategory('Tümü'); setFavoritesOnly(false); setSort('Önerilen'); };
  const filtered = useMemo(() => {
    const items = filterCatalog(catalogItems, { query, difficulty: difficulty === 'Tümü' ? undefined : difficulty, guitar: guitar === 'Tümü' ? undefined : guitar, category: category === 'Tümü' ? undefined : category, favoriteIds: favoritesOnly ? favorites : undefined });
    return [...items].sort((a, b) => sort === 'Kolaydan zora' ? difficultyRank[a.difficulty] - difficultyRank[b.difficulty] : sort === 'Tempo' ? a.bpm - b.bpm : sort === 'Başlık' ? a.title.localeCompare(b.title, 'tr') : Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [category, difficulty, favorites, favoritesOnly, guitar, query, sort]);
  const openDetail = (id: string) => router.push({ pathname: '/song-detail', params: { id } } as unknown as Href);
  const card = (song: CatalogItem, prefix = '') => <SongCard key={prefix + song.id} song={song} progress={progressFor(song)} favorite={favorites.includes(song.id)} onToggleFavorite={() => toggleFavorite(song.id)} onPress={() => openDetail(song.id)} />;
  const browsing = !query && difficulty === 'Tümü' && guitar === 'Tümü' && category === 'Tümü' && !favoritesOnly;
  const featured = catalogItems.filter((item) => item.featured);
  const beginner = catalogItems.filter((item) => item.difficulty === 'Başlangıç' && !item.featured).slice(0, 4);
  const fingerstyle = catalogItems.filter((item) => item.tags.some((tag) => /arpej|finger/i.test(tag))).slice(0, 4);

  return <Screen><ScreenHeader title="Şarkılar & Çalışmalar" subtitle="Hakları doğrulanmış, çevrimdışı ve PracticeTimeline ile oynatılabilir içerikler." />
    <View accessibilityLabel="Çevrimdışı kullanılabilir" style={styles.offline}><WifiOff size={15} color={colors.teal} /><AppText variant="caption">Katalog ve nota örnekleri çevrimdışı çalışır</AppText></View>
    <View style={styles.search}><Search color={colors.textMuted} size={21} /><TextInput accessibilityLabel="Katalogda ara" value={query} onChangeText={setQuery} placeholder="Başlık, besteci, etiket, ton veya kategori ara…" placeholderTextColor={colors.textSubtle} style={styles.input} /></View>
    <View style={styles.filters}>
      <View style={styles.chips}>{(['Tümü', 'Başlangıç', 'Orta', 'İleri'] as DifficultyFilter[]).map((item) => <Chip key={item} label={item} selected={difficulty === item} accent={item === 'İleri' ? colors.red : item === 'Orta' ? colors.gold : colors.violet} onPress={() => setDifficulty(item)} />)}</View>
      <View style={styles.chips}>{(['Tümü', 'Akustik', 'Elektro'] as GuitarFilter[]).map((item) => <Chip key={item} label={item} selected={guitar === item} accent={item === 'Akustik' ? colors.gold : colors.cyan} onPress={() => setGuitar(item)} />)}</View>
      <View style={styles.chips}>{categories.map((item) => <Chip key={item} label={item} selected={category === item} onPress={() => setCategory(item)} />)}<Chip label="Favoriler" selected={favoritesOnly} accent={colors.red} onPress={() => setFavoritesOnly((value) => !value)} /></View>
      <View style={styles.chips}>{(['Önerilen', 'Kolaydan zora', 'Tempo', 'Başlık'] as Sort[]).map((item) => <Chip key={item} label={item} selected={sort === item} accent={colors.teal} onPress={() => setSort(item)} />)}</View>
    </View>
    {browsing && featured.length ? <View style={styles.list}><SectionHeader title="Öne çıkan tanınabilir eser" />{featured.map((song) => card(song, 'featured-'))}</View> : null}
    {browsing && recent.length ? <View style={styles.list}><SectionHeader title="Devam et / son çalışılanlar" />{recent.map((song) => card(song, 'recent-'))}</View> : null}
    {browsing && beginner.length ? <View style={styles.list}><SectionHeader title="Başlangıç dostu" />{beginner.map((song) => card(song, 'beginner-'))}</View> : null}
    {browsing && fingerstyle.length ? <View style={styles.list}><SectionHeader title="Arpej & fingerstyle" />{fingerstyle.map((song) => card(song, 'finger-'))}</View> : null}
    <View style={styles.list}><SectionHeader title={`${filtered.length} içerik`} />{filtered.length ? filtered.map((song) => card(song)) : <View accessibilityRole="alert" style={styles.empty}><Heart color={colors.textMuted} size={30} /><AppText variant="h3">{favoritesOnly && !favorites.length ? 'Henüz favorin yok' : 'Sonuç bulunamadı'}</AppText><AppText style={styles.emptyCopy}>{favoritesOnly && !favorites.length ? 'Beğendiğin şarkı ve çalışmaları kalp simgesiyle burada toplayabilirsin.' : 'Arama sözcüğünü veya etkin filtreleri değiştir.'}</AppText><Pressable accessibilityRole="button" accessibilityLabel="Filtreleri temizle" onPress={clearFilters} style={styles.clear}><RotateCcw size={18} color={colors.cyan} /><AppText variant="label">Filtreleri temizle</AppText></Pressable></View>}</View>
  </Screen>;
}

const styles = StyleSheet.create({ offline: { alignSelf: 'flex-start', minHeight: 36, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radii.pill, borderWidth: 1, borderColor: `${colors.teal}55`, backgroundColor: `${colors.teal}10` }, search: { minHeight: 56, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, gap: spacing.md }, input: { flex: 1, minWidth: 0, color: colors.text, fontFamily: fontFamilies.body.medium, fontSize: 15, lineHeight: 22 }, filters: { gap: spacing.md }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, list: { gap: spacing.md }, empty: { minHeight: 210, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, borderWidth: 1, borderColor: colors.border, borderRadius: radii.lg, backgroundColor: colors.surface, padding: spacing.xl }, emptyCopy: { color: colors.textMuted, textAlign: 'center', maxWidth: 420 }, clear: { minHeight: 46, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm, paddingHorizontal: spacing.lg, borderRadius: radii.pill, borderWidth: 1, borderColor: `${colors.cyan}66`, backgroundColor: `${colors.cyan}10` } });
