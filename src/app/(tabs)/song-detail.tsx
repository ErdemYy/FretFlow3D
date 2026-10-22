import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, BadgeCheck, Gauge, Guitar, Heart, KeyRound, Music2, Play } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { Chip } from '@/components/ui/Chip';
import { GlassCard } from '@/components/ui/GlassCard';
import { GuitarHero } from '@/components/ui/GuitarHero';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/Typography';
import { InvalidRouteState } from '@/components/navigation/InvalidRouteState';
import { catalogById, isPlayableCatalogItem } from '@/features/catalog';
import { resolveKnownRouteId } from '@/features/navigation/routeParams';
import { getChord } from '@/features/learning/chords';
import { useAppStore } from '@/store/useAppStore';
import { colors, radii, spacing } from '@/theme/tokens';

const catalogIds = new Set(catalogById.keys());

export default function SongDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const resolved = resolveKnownRouteId(id, catalogIds);
  const item = resolved.status === 'valid' ? catalogById.get(resolved.id) : undefined;
  const favorites = useAppStore((state) => state.favorites);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);
  const markCatalogPracticed = useAppStore((state) => state.markCatalogPracticed);
  if (!item) return <InvalidRouteState title="İçerik bağlantısı geçersiz" />;
  const favorite = favorites.includes(item.id);
  const playable = isPlayableCatalogItem(item);
  const launch = () => { if (!playable) return; markCatalogPracticed(item.id); router.push({ pathname: '/practice', params: { exerciseId: item.exercise.id } }); };
  const tabPreview = item.exercise.notes.slice(0, 14).map((note) => `T${note.string}:${note.fret}`).join('  ');

  return <Screen><View style={styles.top}><Pressable accessibilityRole="button" accessibilityLabel="Geri" onPress={() => router.back()} style={styles.round}><ArrowLeft color={colors.text} /></Pressable><View style={styles.heading}><AppText variant="caption" style={styles.eyebrow}>{item.category.toLocaleUpperCase('tr-TR')}</AppText><AppText variant="h2">{item.title}</AppText></View><Pressable accessibilityRole="button" accessibilityLabel={favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'} onPress={() => toggleFavorite(item.id)} style={styles.round}><Heart color={favorite ? colors.red : colors.text} fill={favorite ? colors.red : 'transparent'} /></Pressable></View>
    <GuitarHero type={item.exercise.guitar} compact />
    <GlassCard><AppText variant="h1">{item.title}</AppText><AppText variant="caption">{item.composer} · {item.collection}</AppText><AppText style={styles.muted}>{item.description}</AppText><View style={styles.chips}>{item.tags.map((tag) => <Chip key={tag} label={tag} />)}</View></GlassCard>
    <View style={styles.metrics}><View style={styles.metric}><Gauge color={colors.gold} /><AppText variant="label">{item.bpm} BPM</AppText></View><View style={styles.metric}><KeyRound color={colors.cyan} /><AppText variant="label">{item.musicalKey}</AppText></View><View style={styles.metric}><Guitar color={colors.violetBright} /><AppText variant="label">{item.compatibleGuitars.join(' + ')}</AppText></View></View>
    <GlassCard><View style={styles.sectionTitle}><Music2 color={colors.cyan} /><AppText variant="h3">TAB önizlemesi</AppText></View><AppText style={styles.tab}>{tabPreview}</AppText><AppText variant="caption" style={styles.muted}>{item.exercise.notes.length} nota olayı · {item.strums?.length ? `${item.strums.length} yönlü vuruş` : 'nota tabanlı çalışma'} · metronom uyumlu</AppText></GlassCard>
    {item.chordIds?.length ? <GlassCard><AppText variant="h3">Akorlar</AppText><View style={styles.chips}>{item.chordIds.map((chordId) => <Chip key={chordId} label={getChord(chordId).symbol} />)}</View>{item.strums?.length ? <AppText variant="caption" style={styles.muted}>Vuruş: {item.strums.map((strum) => strum.direction === 'aşağı' ? '↓' : '↑').join(' ')}</AppText> : null}</GlassCard> : null}
    <GlassCard><View style={styles.sectionTitle}><BadgeCheck color={colors.teal} /><AppText variant="h3">Haklar ve içerik durumu</AppText></View><AppText style={styles.muted}>Beste: {item.rights.composition.status === 'public-domain' ? 'Kamu malı' : 'Özgün'} · Düzenleme: {item.rights.arrangement.owner}</AppText><AppText variant="caption" style={styles.muted}>Bölgeler: {item.rights.composition.territories.join(', ')} · İnceleme: {item.rights.reviewedAt}</AppText><AppText variant="caption" style={styles.muted}>{item.rights.notes}</AppText></GlassCard>
    <GlassCard><AppText variant="h3">Önerilen başlangıç</AppText><AppText style={styles.muted}>Önce %{Math.round(item.suggestedSpeed * 100)} hızda temiz geçişlere odaklan; sonra tempoyu kademeli artır.</AppText>{playable ? <PrimaryButton label="Pratiği başlat" icon={Play} onPress={launch} /> : <AppText accessibilityRole="alert" style={styles.unavailable}>Bu içerik henüz oynatım için lisanslanmadı.</AppText>}</GlassCard>
  </Screen>;
}

const styles = StyleSheet.create({ top: { flexDirection: 'row', alignItems: 'center', gap: spacing.md }, heading: { flex: 1 }, eyebrow: { color: colors.cyan }, round: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface }, muted: { color: colors.textMuted, marginTop: spacing.sm }, unavailable: { color: colors.gold, marginTop: spacing.md }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md }, metrics: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, metric: { minHeight: 58, minWidth: 145, flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderWidth: 1, borderColor: colors.border, borderRadius: radii.md, backgroundColor: colors.surface, padding: spacing.md }, sectionTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, tab: { marginVertical: spacing.md, color: colors.gold, fontFamily: 'monospace', lineHeight: 25 } });
