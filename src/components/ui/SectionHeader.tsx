import { Pressable, StyleSheet, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { AppText } from './Typography';
import { colors } from '@/theme/tokens';

export function SectionHeader({ title, action = 'Tümünü Gör', onPress }: { title: string; action?: string; onPress?: () => void }) {
  return (
    <View style={styles.row}>
      <AppText variant="h2">{title}</AppText>
      {onPress ? <Pressable accessibilityRole="button" accessibilityLabel={`${title}: ${action}`} onPress={onPress} style={styles.action}><AppText variant="caption">{action}</AppText><ChevronRight size={16} color={colors.textMuted} /></Pressable> : null}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, action: { flexDirection: 'row', alignItems: 'center', gap: 2 } });
