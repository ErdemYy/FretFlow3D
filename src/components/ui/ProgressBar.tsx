import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, radii } from '@/theme/tokens';

export function ProgressBar({ progress, height = 7 }: { progress: number; height?: number }) {
  return <View style={[styles.track, { height }]}><LinearGradient colors={gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.fill, { width: `${Math.min(100, Math.max(0, progress))}%` }]} /></View>;
}
const styles = StyleSheet.create({ track: { width: '100%', backgroundColor: colors.surfaceBright, borderRadius: radii.pill, overflow: 'hidden' }, fill: { height: '100%', borderRadius: radii.pill } });
