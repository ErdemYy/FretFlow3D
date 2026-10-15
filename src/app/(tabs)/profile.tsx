import { router } from 'expo-router';
import { BookOpen, ChevronRight, Clock3, Heart, Settings } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { AppText } from '@/components/ui/Typography';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { chords } from '@/features/learning/chords';
import { getLesson, learningPaths, lessons } from '@/features/learning/curriculum';
import { useAppStore } from '@/store/useAppStore';
import { colors, radii, spacing } from '@/theme/tokens';

const formatDuration = (seconds: number) => seconds < 60 ? `${seconds} sn` : seconds < 3600 ? `${Math.floor(seconds / 60)} dk` : `${Math.floor(seconds / 3600)} sa ${Math.floor(seconds % 3600 / 60)} dk`;

export default function ProfileScreen() {
  const completed = useAppStore((state) => state.completedLessons); const duration = useAppStore((state) => state.practiceDurationSeconds); const favorites = useAppStore((state) => state.favorites); const recent = useAppStore((state) => state.recentGuidedPractice); const hydrationError = useAppStore((state) => state.hydrationError);
  const favoriteChords = favorites.map((id) => chords.find((item) => item.id === id)).filter(Boolean);
  return <Screen><ScreenHeader title="Profil" subtitle="Gerçek yerel ilerleme · otomatik doğruluk puanı yok" actionIcon={Settings} onAction={() => router.push('/settings')} />
    {hydrationError ? <GlassCard style={styles.error}><AppText variant="label">Kayıtlı ilerleme okunamadı</AppText><AppText variant="caption">Uygulama güvenli boş durumla devam ediyor. {hydrationError}</AppText></GlassCard> : null}
    <View style={styles.statRow}><GlassCard style={styles.stat}><BookOpen size={28} color={colors.violetBright} /><AppText variant="caption">Tamamlanan Ders</AppText><AppText variant="h1">{completed.length} <AppText style={styles.muted}>/ {lessons.length}</AppText></AppText></GlassCard><GlassCard style={styles.stat}><Clock3 size={28} color={colors.cyan} /><AppText variant="caption">Rehberli Pratik</AppText><AppText variant="h1">{formatDuration(duration)}</AppText></GlassCard></View>
    <GlassCard><AppText variant="h3">Öğrenme Yolları</AppText>{learningPaths.map((path) => { const count = path.lessonIds.filter((id) => completed.includes(id)).length; return <View key={path.id} style={styles.path}><View style={styles.pathHead}><AppText variant="label">{path.order}. {path.title}</AppText><AppText variant="caption">{count}/{path.lessonIds.length}</AppText></View><ProgressBar progress={count / path.lessonIds.length * 100} /></View>; })}</GlassCard>
    <GlassCard><View style={styles.cardHeader}><View style={styles.iconTitle}><Heart color={colors.red} /><AppText variant="h3">Favori Akorlar</AppText></View><AppText variant="caption">{favoriteChords.length}</AppText></View>{favoriteChords.length ? <View style={styles.tags}>{favoriteChords.map((chord) => <Pressable key={chord!.id} onPress={() => router.push('/chords')} style={styles.tag}><AppText variant="label">{chord!.symbol}</AppText><AppText variant="caption">{chord!.turkishName}</AppText></Pressable>)}</View> : <AppText style={styles.muted}>Henüz favori akor yok. Akorlar ekranındaki kalbe dokunabilirsin.</AppText>}</GlassCard>
    <GlassCard><View style={styles.cardHeader}><AppText variant="h3">Son Rehberli Pratik</AppText><AppText variant="caption">Yerel kayıt</AppText></View>{recent.length ? recent.slice(0, 5).map((item) => { const lesson = getLesson(item.lessonId); return <Pressable key={item.id} onPress={() => router.push({ pathname: '/lesson', params: { id: lesson.id } })} style={styles.activity}><View style={styles.activityIcon}><BookOpen size={18} color={colors.violetBright} /></View><View style={{ flex: 1 }}><AppText variant="label">{lesson.title}</AppText><AppText variant="caption">{formatDuration(item.durationSeconds)} · yönlendirilmiş / öz bildirimli</AppText></View><ChevronRight size={17} color={colors.textSubtle} /></Pressable>; }) : <AppText style={styles.muted}>Yeni kullanıcı için tamamlanmış etkinlik veya pratik süresi gösterilmez.</AppText>}</GlassCard>
  </Screen>;
}

const styles = StyleSheet.create({ muted: { color: colors.textMuted }, error: { borderColor: colors.gold }, statRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }, stat: { flex: 1, minWidth: 150 }, path: { gap: spacing.sm, marginTop: spacing.lg }, pathHead: { flexDirection: 'row', justifyContent: 'space-between' }, cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, iconTitle: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md }, tag: { minWidth: 92, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceBright, padding: spacing.md }, activity: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }, activityIcon: { width: 38, height: 38, borderRadius: radii.sm, alignItems: 'center', justifyContent: 'center', backgroundColor: `${colors.violet}25` } });
