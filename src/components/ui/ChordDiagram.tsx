import { StyleSheet, View } from 'react-native';
import { AppText } from './Typography';
import { colors } from '@/theme/tokens';
import type { Chord } from '@/types';

export function ChordDiagram({ chord, size = 92 }: { chord: Chord; size?: number }) {
  const height = size * 0.82;
  return <View accessibilityLabel={`${chord.name} akor diyagramı`} style={{ width: size, alignItems: 'center' }}>
    <View style={[styles.indicators, { width: size }]}>{chord.strings.map((item, index) => <AppText key={item.string} variant="caption" style={[styles.indicator, { left: size / 5 * index - 7 }, item.fret === null ? styles.muted : styles.open]}>{item.fret === null ? '×' : item.fret === 0 ? '○' : ''}</AppText>)}</View>
    <View style={[styles.grid, { width: size, height }]}>
      {Array.from({ length: 6 }).map((_, index) => <View key={`s-${index}`} style={[styles.string, { left: size / 5 * index }]} />)}
      {Array.from({ length: 5 }).map((_, index) => <View key={`f-${index}`} style={[styles.fret, { top: height / 4 * index }]} />)}
      {chord.strings.map((item, index) => item.fret !== null && item.fret > 0 ? <View key={`d-${item.string}`} style={[styles.dot, { left: size / 5 * index - 8, top: Math.min(3, item.fret - 1) * (height / 4) + height / 8 - 8 }]}><AppText variant="caption" style={styles.dotText}>{item.finger}</AppText></View> : null)}
    </View>
  </View>;
}

const styles = StyleSheet.create({
  indicators: { height: 18, position: 'relative' }, indicator: { position: 'absolute', top: -3, width: 14, textAlign: 'center', fontSize: 12 }, open: { color: colors.cyan }, muted: { color: colors.gold },
  grid: { borderTopWidth: 3, borderColor: colors.text }, string: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: colors.textMuted }, fret: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: colors.textMuted },
  dot: { position: 'absolute', width: 16, height: 16, borderRadius: 8, backgroundColor: colors.cyan, alignItems: 'center', justifyContent: 'center', shadowColor: colors.cyan, shadowOpacity: 0.8, shadowRadius: 8 }, dotText: { color: colors.black, fontSize: 9, lineHeight: 11 },
});
