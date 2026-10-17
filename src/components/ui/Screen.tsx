import type { PropsWithChildren, ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme/tokens';

interface ScreenProps extends PropsWithChildren {
  scroll?: boolean;
  contentStyle?: ViewStyle;
  footer?: ReactNode;
}

export function Screen({ children, scroll = true, contentStyle, footer }: ScreenProps) {
  const content = <View style={[styles.content, contentStyle]}>{children}</View>;
  return (
    <LinearGradient colors={['#020712', '#061224', '#030812']} style={styles.root}>
      <View pointerEvents="none" style={styles.orbOne} />
      <View pointerEvents="none" style={styles.orbTwo} />
      <SafeAreaView style={styles.safe} edges={['top']}>
        {scroll ? <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.scroll}>{content}</ScrollView> : content}
        {footer}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  safe: { flex: 1 },
  scroll: { paddingBottom: 128 },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, gap: spacing.xl },
  orbOne: { position: 'absolute', width: 250, height: 250, borderRadius: 125, backgroundColor: '#103A6E', opacity: 0.22, top: -90, right: -100 },
  orbTwo: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: '#6E2FE1', opacity: 0.08, top: 300, left: -140 },
});
