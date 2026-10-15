import { Pressable, ScrollView, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import { AppText } from '@/components/ui/Typography';
import { colors, radii, spacing } from '@/theme/tokens';
import { midiToTurkishNoteName } from '@/features/guitar3d/fretboardMapping';
import type { NoteEvent } from '../types';
import { getTabState } from '../engine/tabModel';

interface TabStripProps { notes: NoteEvent[]; currentMs: number; durationMs: number; onSeek?: (milliseconds: number) => void; chordLabels?: { atMs: number; label: string }[] }
const labels = ['e', 'B', 'G', 'D', 'A', 'E'];
const CONTENT_WIDTH = 760;

export function TabStrip({ notes, currentMs, durationMs, onSeek, chordLabels = [] }: TabStripProps) {
  const progress = Math.min(1, Math.max(0, currentMs / durationMs));
  const tabState = getTabState(notes, currentMs);
  const seek = (event: GestureResponderEvent) => onSeek?.(Math.max(0, Math.min(durationMs, (event.nativeEvent.locationX - 42) / (CONTENT_WIDTH - 58) * durationMs)));
  return <View style={styles.root}>
    <View style={styles.header}><AppText variant="label">ALTI TELLİ TAB</AppText><AppText variant="caption">{notes.filter((note) => Math.abs(note.startMs - currentMs) < 160).map((note) => `${midiToTurkishNoteName(note.midi)} · ${note.string}. tel`).join(' + ') || 'Yaklaşan notaları izle'}</AppText></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
      <Pressable accessibilityRole="adjustable" accessibilityLabel="TAB oynatma konumu" onPress={seek} style={[styles.staff, { width: CONTENT_WIDTH }]}>
        {chordLabels.map((item) => <AppText key={`${item.atMs}-${item.label}`} variant="caption" style={[styles.chordLabel, { left: 42 + item.atMs / durationMs * (CONTENT_WIDTH - 58) }]}>{item.label}</AppText>)}
        {labels.map((label, index) => <View key={label} style={[styles.stringLine, { top: 25 + index * 18 }]}><AppText variant="caption" style={styles.stringLabel}>{label}</AppText><View style={styles.line} /></View>)}
        {notes.map((note) => {
          const left = 42 + note.startMs / durationMs * (CONTENT_WIDTH - 58);
          const active = tabState.activeIds.includes(note.id); const upcoming = tabState.upcomingIds.includes(note.id);
          return <View key={note.id} style={[styles.fret, { left, top: 18 + (note.string - 1) * 18 }, upcoming && styles.upcoming, active && styles.active]}><AppText variant="caption" style={styles.fretText}>{note.fret}</AppText></View>;
        })}
        <View style={[styles.playhead, { left: 42 + progress * (CONTENT_WIDTH - 58) }]} />
      </Pressable>
    </ScrollView>
  </View>;
}

const styles = StyleSheet.create({
  root: { borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: 'rgba(7,17,31,.92)', paddingVertical: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, marginBottom: spacing.sm, paddingHorizontal: spacing.md }, scroll: { paddingHorizontal: spacing.sm },
  staff: { height: 140, position: 'relative' }, chordLabel: { position: 'absolute', top: 0, color: colors.gold, transform: [{ translateX: -10 }] },
  stringLine: { position: 'absolute', left: 0, right: 0, height: 18, flexDirection: 'row', alignItems: 'center' }, stringLabel: { width: 26, color: colors.textMuted, textAlign: 'center' }, line: { flex: 1, height: 1, backgroundColor: colors.textSubtle },
  fret: { position: 'absolute', width: 24, height: 24, marginLeft: -12, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceBright, borderWidth: 1, borderColor: colors.borderStrong, opacity: 0.55 }, upcoming: { opacity: 1, borderColor: colors.violet }, active: { opacity: 1, backgroundColor: colors.cyan, borderColor: colors.white, transform: [{ scale: 1.15 }] }, fretText: { color: colors.white, fontSize: 10 },
  playhead: { position: 'absolute', top: 16, bottom: 0, width: 2, backgroundColor: colors.gold, shadowColor: colors.gold, shadowOpacity: 0.8, shadowRadius: 6 },
});
