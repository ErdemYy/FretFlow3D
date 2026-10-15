import type { PropsWithChildren } from 'react';
import { Text, type TextProps, StyleSheet } from 'react-native';
import { colors, fontFamilies, typography } from '@/theme/tokens';

type Variant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';

export function AppText({ variant = 'body', style, children, ...props }: PropsWithChildren<TextProps & { variant?: Variant }>) {
  return <Text {...props} style={[styles.base, styles[variant], style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  base: { color: colors.text, fontFamily: fontFamilies.body.regular },
  display: typography.display,
  h1: typography.h1,
  h2: typography.h2,
  h3: typography.h3,
  body: typography.body,
  caption: { ...typography.caption, color: colors.textMuted },
  label: typography.label,
});
