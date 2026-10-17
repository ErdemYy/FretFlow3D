import { Image, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CheckCircle2 } from 'lucide-react-native';
import { AppText } from './Typography';
import { colors, radii, shadows, spacing } from '@/theme/tokens';
import type { GuitarType } from '@/types';

const images = {
  Akustik: require('../../../assets/images/acoustic-hero.png'),
  Elektro: require('../../../assets/images/electric-hero.png'),
};

export function GuitarHero({ type, selected = false, onPress, compact = false }: { type: GuitarType; selected?: boolean; onPress?: () => void; compact?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={`${type} gitarı seç`} accessibilityState={{ selected }} onPress={onPress} style={[styles.root, compact && styles.compact, selected && styles.selected]}><Image accessible={false} source={images[type]} resizeMode="cover" style={styles.image} /><LinearGradient colors={['transparent', 'rgba(2,7,18,.94)']} style={styles.overlay} /><View style={styles.copy}><AppText variant="h3">{type} Gitar</AppText><AppText variant="caption">{type === 'Akustik' ? 'Sıcak • Doğal • Zamansız' : 'Güçlü • Modern • Sınırsız'}</AppText></View>{selected ? <CheckCircle2 size={24} color={colors.gold} style={styles.check} /> : null}</Pressable>;
}

const styles = StyleSheet.create({ root: { flex: 1, minHeight: 170, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.borderStrong, overflow: 'hidden', backgroundColor: colors.surface, ...shadows.card }, compact: { minHeight: 145 }, selected: { borderColor: colors.gold, borderWidth: 2, ...shadows.glow }, image: { position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: '150%', top: -32 }, overlay: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }, copy: { position: 'absolute', left: spacing.lg, right: spacing.sm, bottom: spacing.lg }, check: { position: 'absolute', top: spacing.md, right: spacing.md } });
