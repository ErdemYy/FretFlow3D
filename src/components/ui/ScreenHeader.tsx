import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { Settings } from 'lucide-react-native';
import { AppText } from './Typography';
import { colors, radii } from '@/theme/tokens';

export function ScreenHeader({ title, subtitle, actionIcon: ActionIcon = Settings, actionLabel = 'Ayarları aç', onAction }: { title: string; subtitle?: string; actionIcon?: LucideIcon; actionLabel?: string; onAction?: () => void }) {
  return <View style={styles.row}><View style={styles.copy}><AppText accessibilityRole="header" variant="display">{title}</AppText>{subtitle ? <AppText style={styles.subtitle}>{subtitle}</AppText> : null}<View style={styles.wave} /></View>{onAction ? <Pressable accessibilityRole="button" accessibilityLabel={actionLabel} hitSlop={8} onPress={onAction} style={styles.action}><ActionIcon size={21} color={colors.text} /></Pressable> : null}</View>;
}
const styles = StyleSheet.create({ row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }, copy: { flex: 1 }, subtitle: { color: colors.textMuted, marginTop: 4 }, wave: { width: 62, height: 3, borderRadius: 2, backgroundColor: colors.violet, marginTop: 10 }, action: { width: 44, height: 44, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' } });
