import { router } from 'expo-router';
import { BookOpen, ChevronRight, Flame, Music2, Play, SlidersHorizontal, Sparkles } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/Typography';
import { GlassCard } from '@/components/ui/GlassCard';
import { GuitarHero } from '@/components/ui/GuitarHero';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { colors, gradients, radii, spacing } from '@/theme/tokens';
import { useAppStore } from '@/store/useAppStore';
import { getLesson, getPath, learningPaths, lessons } from '@/features/learning/curriculum';
import { recommendLessons } from '@/features/progress/learningIntelligence';

const shortcuts = [
  { label: 'Stüdyo', detail: 'Tonunu keşfet', icon: SlidersHorizontal, color: colors.violet, route: '/studio' as const },
  { label: 'Dersler', detail: 'Adım adım öğren', icon: BookOpen, color: colors.cyan, route: '/lesson' as const },
  { label: 'Şarkılar', detail: 'Ritmini seç', icon: Music2, color: colors.gold, route: '/songs' as const },
  { label: 'Akorlar', detail: 'Tüm akorlar', icon: Sparkles, color: colors.teal, route: '/chords' as const },
];

export default function HomeScreen() {
  const guitarType = useAppStore((s) => s.guitarType);
  const setGuitarType = useAppStore((s) => s.setGuitarType);
  const completedLessons = useAppStore((s) => s.completedLessons);
  const lastOpenedLessonId = useAppStore((s) => s.lastOpenedLessonId);
  const lessonSteps = useAppStore((s) => s.lessonSteps);
  const startedLessons = useAppStore((s) => s.startedLessons); const learningGoals = useAppStore((s) => s.learningGoals); const practiceSessions = useAppStore((s) => s.practiceSessions); const reviewExerciseIds = useAppStore((s) => s.reviewExerciseIds);
  const recommendation = recommendLessons({ completedLessons, startedLessons, learningGoals, practiceSessions, reviewExerciseIds }, 1)[0];
  const targetLesson = getLesson(recommendation?.lesson.id ?? lastOpenedLessonId ?? lessons.find((item) => !completedLessons.includes(item.id))?.id);
  const targetPath = getPath(targetLesson.pathId);
  const pathCompleted = targetPath.lessonIds.filter((lessonId) => completedLessons.includes(lessonId)).length;
  const stepProgress = completedLessons.includes(targetLesson.id) ? 100 : (lessonSteps[targetLesson.id] ?? 0) / targetLesson.steps.length * 100;
  return <Screen>
    <View style={styles.brand}><View><AppText variant="display">FretFlow <AppText variant="display" style={styles.brand3d}>3D</AppText></AppText><AppText style={styles.tagline}>Bugün ne çalmak istersin?</AppText></View><View style={styles.streak}><Flame size={20} color={colors.gold} fill={colors.gold} /><AppText variant="label">{completedLessons.length}</AppText></View></View>
    <View style={styles.hero}>
      <Image source={require('../../../assets/images/acoustic-hero.png')} resizeMode="cover" style={styles.heroAcoustic} />
      <Image source={require('../../../assets/images/electric-hero.png')} resizeMode="cover" style={styles.heroElectric} />
      <LinearGradient colors={['rgba(3,8,18,.05)', 'rgba(3,8,18,.9)']} style={StyleSheet.absoluteFill} />
      <View style={styles.heroCopy}><AppText variant="label" style={styles.eyebrow}>HER GÜN BİR ADIM</AppText><AppText variant="h1">Ritmini bul.{"\n"}Akışa gir.</AppText><AppText style={styles.heroBody}>Gitar öğrenmenin en görsel ve akıcı yolu.</AppText></View>
    </View>
    <View style={styles.section}><SectionHeader title="Sana Önerilen" action="Aç" onPress={() => router.push({ pathname: '/lesson', params: { id: targetLesson.id } })} /><GlassCard><Pressable onPress={() => router.push({ pathname: '/lesson', params: { id: targetLesson.id } })}><View style={styles.continueRow}><View style={styles.lessonIcon}><Play size={21} color={colors.white} fill={colors.white} /></View><View style={{ flex: 1 }}><AppText variant="label" style={styles.pill}>{targetPath.title.toLocaleUpperCase('tr')}</AppText><AppText variant="h3" style={styles.lessonTitle}>{targetLesson.title}</AppText><AppText variant="caption">{targetLesson.description}</AppText>{recommendation?.reasons[0] ? <AppText variant="caption" style={styles.reason}>{recommendation.reasons[0]}</AppText> : null}</View><ChevronRight color={colors.textMuted} /></View><View style={styles.progressRow}><ProgressBar progress={stepProgress} /><AppText variant="label">%{Math.round(stepProgress)}</AppText></View></Pressable></GlassCard></View>
    <View style={styles.featuredRow}><Pressable style={styles.featured} onPress={() => router.push({ pathname: '/lesson', params: { id: targetLesson.id } })}><LinearGradient colors={gradients.warm} style={StyleSheet.absoluteFill} /><BookOpen color={colors.gold} size={26} /><AppText variant="label" style={{ color: colors.gold }}>AKTİF YOL</AppText><AppText variant="h3">{targetPath.title}</AppText><AppText variant="caption">{pathCompleted}/{targetPath.lessonIds.length} ders · {learningPaths.length} yol</AppText></Pressable><Pressable style={styles.featured} onPress={() => router.push('/practice')}><LinearGradient colors={gradients.cool} style={StyleSheet.absoluteFill} /><Music2 color={colors.cyan} size={26} /><AppText variant="label" style={{ color: colors.cyan }}>REHBERLİ PRATİK</AppText><AppText variant="h3">3D + TAB</AppText><AppText variant="caption">Tempo basamaklarıyla çalış</AppText></Pressable></View>
    <View style={styles.section}><SectionHeader title="Öğrenme Yolları" />{learningPaths.map((path) => { const done = path.lessonIds.filter((lessonId) => completedLessons.includes(lessonId)).length; const nextId = path.lessonIds.find((lessonId) => !completedLessons.includes(lessonId)) ?? path.lessonIds[0]; return <Pressable key={path.id} onPress={() => router.push({ pathname: '/lesson', params: { id: nextId } })}><GlassCard><View style={styles.continueRow}><View style={styles.pathNumber}><AppText variant="label">{path.order}</AppText></View><View style={{ flex: 1 }}><AppText variant="h3">{path.title}</AppText><AppText variant="caption">{path.description}</AppText></View><AppText variant="label">{done}/{path.lessonIds.length}</AppText><ChevronRight color={colors.textMuted} /></View></GlassCard></Pressable>; })}</View>
    <View style={styles.section}><SectionHeader title="Gitarını Seç" action="Tarzını Keşfet" onPress={() => router.push('/studio')} /><View style={styles.guitars}><GuitarHero type="Akustik" compact selected={guitarType === 'Akustik'} onPress={() => setGuitarType('Akustik')} /><GuitarHero type="Elektro" compact selected={guitarType === 'Elektro'} onPress={() => setGuitarType('Elektro')} /></View></View>
    <View style={styles.section}><SectionHeader title="Hızlı Erişim" /><View style={styles.shortcutGrid}>{shortcuts.map(({ label, detail, icon: Icon, color, route }) => <Pressable key={label} onPress={() => router.push(route)} style={styles.shortcut}><Icon size={24} color={color} /><AppText variant="label">{label}</AppText><AppText variant="caption" style={styles.shortcutText}>{detail}</AppText></Pressable>)}</View></View>
  </Screen>;
}

const styles = StyleSheet.create({ brand: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, brand3d: { color: colors.violetBright }, tagline: { color: colors.textMuted, marginTop: 2 }, streak: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: radii.pill, borderWidth: 1, borderColor: `${colors.gold}55`, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: `${colors.gold}12` }, hero: { height: 290, borderRadius: radii.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface }, heroAcoustic: { position: 'absolute', width: '60%', height: '130%', right: '31%', bottom: -80 }, heroElectric: { position: 'absolute', width: '58%', height: '125%', right: -35, bottom: -70 }, heroCopy: { position: 'absolute', left: spacing.xl, bottom: spacing.xl, width: '62%' }, eyebrow: { color: colors.gold, letterSpacing: 2, marginBottom: 8 }, heroBody: { color: colors.textMuted, marginTop: 8 }, section: { gap: spacing.md }, continueRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md }, lessonIcon: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.violet, alignItems: 'center', justifyContent: 'center' }, pathNumber: { width: 38, height: 38, borderRadius: 19, backgroundColor: `${colors.cyan}20`, borderWidth: 1, borderColor: colors.cyan, alignItems: 'center', justifyContent: 'center' }, pill: { color: colors.violetBright, fontSize: 11 }, lessonTitle: { marginTop: 3 }, reason: { color: colors.cyan, marginTop: spacing.sm }, progressRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.lg }, featuredRow: { flexDirection: 'row', gap: spacing.md }, featured: { flex: 1, minHeight: 168, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, justifyContent: 'flex-end', gap: 5, overflow: 'hidden' }, guitars: { flexDirection: 'row', gap: spacing.md }, shortcutGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, shortcut: { flex: 1, minWidth: 74, minHeight: 108, alignItems: 'center', justifyContent: 'center', gap: 6, borderRadius: radii.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface }, shortcutText: { textAlign: 'center', fontSize: 9 } });
