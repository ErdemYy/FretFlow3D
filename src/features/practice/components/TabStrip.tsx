import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/ui/Typography';
import { colors, radii, spacing } from '@/theme/tokens';
import { midiToTurkishNoteName } from '@/features/guitar3d/fretboardMapping';
import type { NoteEvent } from '../types';
import { getTabState } from '../engine/tabModel';

interface TabStripProps { notes: NoteEvent[]; currentMs: number; durationMs: number }
const labels = ['e', 'B', 'G', 'D', 'A', 'E'];

export function TabStrip({ notes, currentMs, durationMs }: TabStripProps) {
  const progress = Math.min(1, Math.max(0, currentMs / durationMs));
  const tabState = getTabState(notes, currentMs);
  return <View style={styles.root}>
    <View style={styles.header}><AppText variant="label">TAB</AppText><AppText variant="caption">{notes.filter((note) => Math.abs(note.startMs - currentMs) < 160).map((note) => `${midiToTurkishNoteName(note.midi)} · ${note.string}. tel`).join(' + ') || 'Yaklaşan notaları izle'}</AppText></View>
    <View style={styles.staff}>
      {labels.map((label, index) => <View key={label} style={[styles.stringLine, { top: 10 + index * 18 }]}><AppText variant="caption" style={styles.stringLabel}>{label}</AppText><View style={styles.line} /></View>)}
      {notes.map((note) => {
        const left = 9 + (note.startMs / durationMs) * 86;
        const active = tabState.activeIds.includes(note.id);
        return <View key={note.id} style={[styles.fret, { left: `${left}%`, top: 3 + (note.string - 1) * 18 }, active && styles.active]}><AppText variant="caption" style={styles.fretText}>{note.fret}</AppText></View>;
      })}
      <View style={[styles.playhead, { left: `${9 + progress * 86}%` }]} />
    </View>
  </View>;
}

const styles = StyleSheet.create({
  root: { borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: 'rgba(7,17,31,.92)', padding: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, marginBottom: spacing.sm },
  staff: { height: 112, position: 'relative' }, stringLine: { position: 'absolute', left: 0, right: 0, height: 18, flexDirection: 'row', alignItems: 'center' }, stringLabel: { width: 18, color: colors.textMuted }, line: { flex: 1, height: 1, backgroundColor: colors.textSubtle },
  fret: { position: 'absolute', width: 24, height: 24, marginLeft: -12, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceBright, borderWidth: 1, borderColor: colors.violet }, active: { backgroundColor: colors.cyan, borderColor: colors.white, transform: [{ scale: 1.15 }] }, fretText: { color: colors.white, fontSize: 10 },
  playhead: { position: 'absolute', top: 0, bottom: 0, width: 2, backgroundColor: colors.gold, shadowColor: colors.gold, shadowOpacity: 0.8, shadowRadius: 6 },
});
