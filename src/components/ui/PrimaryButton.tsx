import type { LucideIcon } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from './Typography';
import { gradients, radii, shadows, spacing } from '@/theme/tokens';

export function PrimaryButton({ label, icon: Icon, onPress }: { label: string; icon?: LucideIcon; onPress?: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}><LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.root}>{Icon ? <Icon color="#fff" size={19} /> : null}<AppText variant="label" style={styles.text}>{label}</AppText></LinearGradient></Pressable>;
}

const styles = StyleSheet.create({ root: { minHeight: 52, borderRadius: radii.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingHorizontal: spacing.xl, ...shadows.glow }, text: { fontSize: 15 } });
