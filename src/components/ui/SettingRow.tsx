import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { AppText } from './Typography';
import { colors, radii, spacing } from '@/theme/tokens';

export function SettingRow({ icon: Icon, title, subtitle, value, toggle, onPress, accent = colors.violet }: { icon: LucideIcon; title: string; subtitle: string; value?: string; toggle?: { enabled: boolean; onChange: () => void }; onPress?: () => void; accent?: string }) {
  return <Pressable onPress={onPress} style={styles.root}><View style={[styles.icon, { backgroundColor: `${accent}18` }]}><Icon size={20} color={accent} /></View><View style={styles.copy}><AppText variant="h3" style={styles.title}>{title}</AppText><AppText variant="caption">{subtitle}</AppText></View>{toggle ? <Switch value={toggle.enabled} onValueChange={toggle.onChange} trackColor={{ false: colors.surfaceBright, true: colors.violet }} thumbColor={colors.white} /> : <View style={styles.value}>{value ? <AppText variant="label" style={styles.valueText}>{value}</AppText> : null}<ChevronRight size={18} color={colors.textMuted} /></View>}</Pressable>;
}
const styles = StyleSheet.create({ root: { minHeight: 70, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }, icon: { width: 44, height: 44, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' }, copy: { flex: 1 }, title: { fontSize: 15 }, value: { flexDirection: 'row', alignItems: 'center', gap: 4 }, valueText: { color: colors.textMuted } });
