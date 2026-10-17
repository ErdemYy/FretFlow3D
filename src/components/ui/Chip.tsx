import { Pressable, StyleSheet } from 'react-native';
import { AppText } from './Typography';
import { colors, radii, spacing } from '@/theme/tokens';

export function Chip({ label, selected = false, accent = colors.violet, onPress }: { label: string; selected?: boolean; accent?: string; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }} accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.root, selected && { borderColor: accent, backgroundColor: `${accent}22` }, pressed && styles.pressed]}>
      <AppText variant="label" style={{ color: selected ? colors.text : colors.textMuted }}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({ root: { paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, minHeight: 44, minWidth: 44, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' }, pressed: { opacity: 0.72, transform: [{ scale: 0.98 }] } });
