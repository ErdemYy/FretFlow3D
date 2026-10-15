import type { NoteEvent } from '../types';

export function getTabState(notes: NoteEvent[], musicalTimeMs: number, activeWindowMs = 150) {
  return {
    playheadMs: musicalTimeMs,
    activeIds: notes.filter((note) => musicalTimeMs >= note.startMs && musicalTimeMs < note.startMs + activeWindowMs).map((note) => note.id),
    upcomingIds: notes.filter((note) => note.startMs >= musicalTimeMs).map((note) => note.id),
  };
}
