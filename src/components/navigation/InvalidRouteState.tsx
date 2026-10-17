import { router } from 'expo-router';
import { AlertTriangle, ArrowLeft } from 'lucide-react-native';
import { StyleSheet } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { GlassCard } from '@/components/ui/GlassCard';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { AppText } from '@/components/ui/Typography';
import { colors, spacing } from '@/theme/tokens';

export function InvalidRouteState({ title = 'Bağlantı geçersiz' }: { title?: string }) {
  return <Screen><GlassCard style={styles.card}><AlertTriangle color={colors.gold} size={30} /><AppText variant="h2">{title}</AppText><AppText style={styles.copy}>Bağlantıdaki içerik kimliği eksik, bozuk veya artık kullanılmıyor. Güvenli biçimde ana sayfaya dönebilirsin.</AppText><PrimaryButton label="Ana sayfaya dön" icon={ArrowLeft} onPress={() => router.replace('/')} /></GlassCard></Screen>;
}

const styles = StyleSheet.create({ card: { alignItems: 'center', gap: spacing.md, marginTop: spacing.xl }, copy: { color: colors.textMuted, textAlign: 'center' } });
