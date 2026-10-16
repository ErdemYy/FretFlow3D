import type { NoteEvent } from '@/features/practice/types';
import type { StrokeDirection } from './types';

export function orderStrumNotes(notes: NoteEvent[], direction: StrokeDirection) {
  return [...notes].sort((left, right) => direction === 'aşağı' ? right.string - left.string : left.string - right.string);
}

export function staggerStrumNotes(notes: NoteEvent[], direction: StrokeDirection, startMs: number, offsetMs = 18) {
  return orderStrumNotes(notes, direction).map((event, index) => ({ ...event, startMs: startMs + index * offsetMs }));
}

export function hasChronologicalEvents(notes: NoteEvent[]) {
  return notes.every((note, index) => index === 0 || note.startMs >= notes[index - 1].startMs);
}
