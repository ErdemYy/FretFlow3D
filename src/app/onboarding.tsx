import { ArrowLeft, Guitar, Headphones, ShieldCheck, Sparkles, Target } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { Chip } from '@/components/ui/Chip';
import { GlassCard } from '@/components/ui/GlassCard';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Screen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/Typography';
import { learningGoalLabels, type LearningGoal } from '@/features/progress/types';
import { DAILY_GOAL_OPTIONS, ONBOARDING_LAST_STEP, ONBOARDING_STEP_COUNT, onboardingLearningGoals, skillLevelLabels } from '@/features/onboarding/model';
import { useAppStore, type SkillLevel } from '@/store/useAppStore';
import { colors, radii, spacing } from '@/theme/tokens';
import type { GuitarType } from '@/types';

export default function OnboardingScreen() {
  const step = useAppStore((state) => state.onboardingStep);
  const guitarType = useAppStore((state) => state.guitarType);
  const skillLevel = useAppStore((state) => state.skillLevel);
  const learningGoal = useAppStore((state) => state.learningGoals[0] ?? 'temeller');
  const dailyGoal = useAppStore((state) => state.dailyPracticeGoalMinutes);
  const setStep = useAppStore((state) => state.setOnboardingStep);
  const setGuitarType = useAppStore((state) => state.setGuitarType);
  const setSkillLevel = useAppStore((state) => state.setSkillLevel);
  const setLearningGoal = useAppStore((state) => state.setPrimaryLearningGoal);
  const setDailyGoal = useAppStore((state) => state.setDailyPracticeGoal);
  const complete = useAppStore((state) => state.completeOnboarding);
  const skip = useAppStore((state) => state.skipOnboarding);
  const next = () => step === ONBOARDING_LAST_STEP ? complete() : setStep(step + 1);

  return <Screen contentStyle={styles.screen}>
    <View style={styles.topBar}>
      <Pressable accessibilityRole="button" accessibilityLabel="Önceki adıma dön" disabled={step === 0} onPress={() => setStep(step - 1)} style={({ pressed }) => [styles.back, step === 0 && styles.hidden, pressed && styles.pressed]}>
        <ArrowLeft size={20} color={colors.text} /><AppText variant="label">Geri</AppText>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Tanıtımı atla" onPress={skip} hitSlop={8} style={({ pressed }) => pressed && styles.pressed}><AppText variant="label" style={styles.skip}>Atla</AppText></Pressable>
    </View>
    <View accessibilityRole="progressbar" accessibilityValue={{ min: 1, max: ONBOARDING_STEP_COUNT, now: step + 1 }} style={styles.progress}>
      <ProgressBar progress={((step + 1) / ONBOARDING_STEP_COUNT) * 100} />
      <AppText variant="caption">{step + 1} / {ONBOARDING_STEP_COUNT}</AppText>
    </View>
    {step === 0 ? <Intro /> : null}
    {step === 1 ? <ChoiceStep icon={Guitar} title="Hangi gitarla ilerliyorsun?" description="Stüdyo ve pratik ekranlarını başlangıçta buna göre hazırlayacağız."><ChoiceChips values={['Akustik', 'Elektro']} selected={guitarType} onSelect={(value) => setGuitarType(value as GuitarType)} /></ChoiceStep> : null}
    {step === 2 ? <ChoiceStep icon={Sparkles} title="Deneyim seviyen nedir?" description="Önerileri sana uygun bir başlangıç noktasından sunalım."><ChoiceChips values={Object.keys(skillLevelLabels) as SkillLevel[]} selected={skillLevel} label={(value) => skillLevelLabels[value]} onSelect={setSkillLevel} /></ChoiceStep> : null}
    {step === 3 ? <ChoiceStep icon={Target} title="Öncelikli hedefin ne?" description="Bunu daha sonra Ayarlar’dan değiştirebilirsin."><ChoiceChips values={onboardingLearningGoals} selected={learningGoal} label={(value) => learningGoalLabels[value]} onSelect={(value) => setLearningGoal(value as LearningGoal)} /></ChoiceStep> : null}
    {step === 4 ? <ChoiceStep icon={Target} title="Günlük pratik hedefin" description="Küçük ve düzenli adımlar daha sürdürülebilir bir ritim yaratır."><ChoiceChips values={[...DAILY_GOAL_OPTIONS]} selected={dailyGoal} label={(value) => `${value} dakika`} onSelect={(value) => setDailyGoal(Number(value))} /></ChoiceStep> : null}
    {step === 5 ? <MicrophoneIntro /> : null}
    <View style={styles.actions}><PrimaryButton label={step === ONBOARDING_LAST_STEP ? 'FretFlow’u Keşfet' : 'Devam Et'} onPress={next} /></View>
  </Screen>;
}

function Intro() {
  return <View style={styles.hero}><View style={styles.heroIcon}><Guitar size={46} color={colors.cyan} /></View><AppText accessibilityRole="header" variant="display">Gitar yolculuğun burada akıyor.</AppText><AppText style={styles.description}>FretFlow 3D; ders, pratik, TAB ve 3D klavye deneyimini tek bir kişisel akışta birleştirir.</AppText><GlassCard><View style={styles.feature}><Sparkles size={22} color={colors.gold} /><View style={styles.copy}><AppText variant="h3">Sana göre şekillenir</AppText><AppText variant="caption">Birkaç kısa seçimle önerilerini ve hedefini hazırlayacağız.</AppText></View></View></GlassCard></View>;
}

function MicrophoneIntro() {
  return <ChoiceStep icon={Headphones} title="Canlı dinleme tamamen senin kontrolünde" description="Canlı Gitar Dinleme deneyseldir ve başlangıçta kapalıdır."><GlassCard accessibilityLabel="Mikrofon gizlilik açıklaması"><View style={styles.privacy}><ShieldCheck size={28} color={colors.teal} /><View style={styles.copy}><AppText variant="h3">İzin şimdi istenmez</AppText><AppText style={styles.description}>Mikrofon izni yalnızca özelliği kendin başlattığında sorulur. Ham ses cihazında anlık işlenir; kaydedilmez, hesabına bağlanmaz ve yüklenmez.</AppText></View></View></GlassCard></ChoiceStep>;
}

function ChoiceStep({ icon: Icon, title, description, children }: React.PropsWithChildren<{ icon: typeof Guitar; title: string; description: string }>) {
  return <View style={styles.hero}><View style={styles.heroIcon}><Icon size={38} color={colors.cyan} /></View><AppText accessibilityRole="header" variant="h1">{title}</AppText><AppText style={styles.description}>{description}</AppText><View style={styles.choices}>{children}</View></View>;
}

function ChoiceChips<T extends string | number>({ values, selected, onSelect, label = String }: { values: T[]; selected: T; onSelect: (value: T) => void; label?: (value: T) => string }) {
  return <View style={styles.chips}>{values.map((value) => <Chip key={String(value)} label={label(value)} selected={value === selected} onPress={() => onSelect(value)} />)}</View>;
}

const styles = StyleSheet.create({
  screen: { flexGrow: 1, minHeight: 620 }, topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, back: { minWidth: 64, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: spacing.xs }, hidden: { opacity: 0 }, pressed: { opacity: 0.65 }, skip: { color: colors.cyan, padding: spacing.sm }, progress: { gap: spacing.sm }, hero: { flex: 1, justifyContent: 'center', gap: spacing.lg }, heroIcon: { width: 76, height: 76, borderRadius: radii.xl, backgroundColor: `${colors.cyan}15`, borderWidth: 1, borderColor: `${colors.cyan}44`, alignItems: 'center', justifyContent: 'center' }, description: { color: colors.textMuted }, feature: { flexDirection: 'row', alignItems: 'center', gap: spacing.md }, privacy: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md }, copy: { flex: 1, gap: spacing.xs }, choices: { gap: spacing.md }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, actions: { paddingTop: spacing.md, paddingBottom: spacing.xl },
});
