import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, radii, shadows, spacing } from '@/theme/tokens';

export function GlassCard({ children, style, ...props }: PropsWithChildren<ViewProps>) {
  return (
    <View {...props} style={[styles.shell, style]}>
      <LinearGradient colors={gradients.dark} style={styles.fill}>{children}</LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: { borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, overflow: 'hidden', ...shadows.card },
  fill: { padding: spacing.lg },
});
