import { BlurView } from 'expo-blur';
import { BookOpen, CircleUserRound, Home, Music2, SlidersHorizontal } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '@/components/ui/Typography';
import { colors, fontFamilies, radii, shadows, spacing } from '@/theme/tokens';

const tabs = {
  index: { label: 'Ana Sayfa', icon: Home },
  songs: { label: 'Şarkılar', icon: Music2 },
  studio: { label: 'Stüdyo', icon: SlidersHorizontal },
  chords: { label: 'Akorlar', icon: BookOpen },
  profile: { label: 'Profil', icon: CircleUserRound },
} as const;

interface BottomNavProps {
  state: { index: number; routes: { key: string; name: string; params?: object }[] };
  navigation: { navigate: (name: string, params?: object) => void };
}

export function BottomNav({ state, navigation }: BottomNavProps) {
  const insets = useSafeAreaInsets();
  const routes = state.routes.filter((route) => route.name in tabs);
  return <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 10) }]}><BlurView intensity={70} tint="dark" style={styles.bar}>{routes.map((route) => { const config = tabs[route.name as keyof typeof tabs]; const Icon = config.icon; const active = state.routes[state.index]?.key === route.key; return <Pressable accessibilityRole="tab" accessibilityLabel={config.label} accessibilityState={{ selected: active }} key={route.key} onPress={() => navigation.navigate(route.name, route.params)} style={styles.item}><View style={[styles.iconBox, active && styles.iconActive]}><Icon size={22} color={active ? colors.violetBright : colors.textSubtle} strokeWidth={active ? 2.5 : 1.8} /></View><AppText variant="caption" style={[styles.label, active && styles.labelActive]}>{config.label}</AppText>{active ? <View style={styles.indicator} /> : null}</Pressable>; })}</BlurView></View>;
}

const styles = StyleSheet.create({ wrap: { position: 'absolute', left: 12, right: 12, bottom: 0 }, bar: { minHeight: 72, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.borderStrong, overflow: 'hidden', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: 'rgba(5,12,24,.86)', paddingHorizontal: spacing.sm, ...shadows.card }, item: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 8 }, iconBox: { width: 36, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, iconActive: { backgroundColor: `${colors.violet}22`, shadowColor: colors.violetBright, shadowOpacity: 1, shadowRadius: 11 }, label: { fontSize: 10, color: colors.textSubtle }, labelActive: { color: colors.text, fontFamily: fontFamilies.body.bold }, indicator: { width: 22, height: 3, borderRadius: 2, backgroundColor: colors.violetBright, marginTop: 2 } });
