import { StyleSheet, View } from 'react-native';
import { AppText } from './Typography';
import { colors } from '@/theme/tokens';
import type { Chord } from '@/types';

export function ChordDiagram({ chord, size = 92 }: { chord: Chord; size?: number }) {
  const width = size;
  const height = size * 0.8;
  return <View style={{ width, alignItems: 'center' }}><View style={[styles.grid, { width, height }]}>{Array.from({ length: 6 }).map((_, index) => <View key={`s-${index}`} style={[styles.string, { left: (width / 5) * index }]} />)}{Array.from({ length: 5 }).map((_, index) => <View key={`f-${index}`} style={[styles.fret, { top: (height / 4) * index }]} />)}{chord.fingers.map((fret, string) => fret > 0 ? <View key={`d-${string}`} style={[styles.dot, { left: (width / 5) * string - 6, top: Math.min(3, fret - 1) * (height / 4) + height / 8 - 6 }]}><AppText variant="caption" style={styles.dotText}>{Math.min(3, fret)}</AppText></View> : null)}</View></View>;
}

const styles = StyleSheet.create({ grid: { marginTop: 8, borderTopWidth: 3, borderColor: colors.text }, string: { position: 'absolute', top: 0, bottom: 0, width: 1, backgroundColor: colors.textMuted }, fret: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: colors.textMuted }, dot: { position: 'absolute', width: 14, height: 14, borderRadius: 7, backgroundColor: colors.cyan, alignItems: 'center', justifyContent: 'center', shadowColor: colors.cyan, shadowOpacity: 0.8, shadowRadius: 8 }, dotText: { color: colors.white, fontSize: 8, lineHeight: 10 } });
