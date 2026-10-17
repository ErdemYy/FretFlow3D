import type { LucideIcon } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from './Typography';
import { gradients, radii, shadows, spacing } from '@/theme/tokens';

export function PrimaryButton({ label, icon: Icon, onPress, disabled = false }: { label: string; icon?: LucideIcon; onPress?: () => void; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => [pressed && !disabled && styles.pressed, disabled && styles.disabled]}><LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.root}>{Icon ? <Icon color="#fff" size={19} /> : null}<AppText variant="label" style={styles.text}>{label}</AppText></LinearGradient></Pressable>;
}

const styles = StyleSheet.create({ root: { minHeight: 52, borderRadius: radii.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingHorizontal: spacing.xl, ...shadows.glow }, pressed: { opacity: 0.82, transform: [{ scale: 0.985 }] }, disabled: { opacity: 0.45 }, text: { fontSize: 15 } });
