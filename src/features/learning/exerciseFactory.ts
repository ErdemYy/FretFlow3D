import type { Chord } from '@/types';
import type { NoteEvent, PracticeExercise } from '@/features/practice/types';
import { getChord, getChordMidi, getSoundingStrings } from './chords';
import type { ChordTransition } from './transitions';

export function chordEvents(chord: Chord, startMs: number, prefix: string, durationMs = 650): NoteEvent[] {
  const midi = getChordMidi(chord);
  return getSoundingStrings(chord).map((string, index) => ({ id: `${prefix}-${string.string}`, midi: midi[index], string: string.string, fret: string.fret ?? 0, startMs, durationMs, velocity: 0.78 }));
}

export function createChordExercise(id: string, title: string, chordId: string, bpm = 60): PracticeExercise {
  const chord = getChord(chordId);
  return { id, title, subtitle: `${chord.name} · yönlendirilmiş akor`, bpm, guitar: 'Akustik', durationMs: 4000, notes: [0, 1000, 2000, 3000].flatMap((start, index) => chordEvents(chord, start, `${id}-${index}`)) };
}

export function createTransitionExercise(transition: ChordTransition): PracticeExercise {
  const beatMs = 60000 / transition.bpm;
  const starts = Array.from({ length: transition.repetitions * 2 }, (_, index) => index * beatMs * 2);
  const notes = starts.flatMap((start, index) => chordEvents(getChord(index % 2 === 0 ? transition.fromId : transition.toId), start, `${transition.id}-${index}`, beatMs * 1.4));
  return { id: `transition-${transition.id}`, title: `${getChord(transition.fromId).symbol} → ${getChord(transition.toId).symbol}`, subtitle: 'Yavaş akor geçişi', bpm: transition.bpm, guitar: 'Akustik', durationMs: Math.ceil(starts.at(-1)! + beatMs * 2), notes };
}

export function createNoteExercise(id: string, title: string, positions: [number, number][], bpm = 70): PracticeExercise {
  const beatMs = 60000 / bpm;
  const tuning = [64, 59, 55, 50, 45, 40];
  const notes = positions.map(([string, fret], index) => ({ id: `${id}-${index}`, midi: tuning[string - 1] + fret, string, fret, startMs: Math.round(index * beatMs), durationMs: Math.round(beatMs * 0.72), velocity: 0.8 }));
  return { id, title, subtitle: 'Özgün yönlendirilmiş egzersiz', bpm, guitar: 'Akustik', durationMs: Math.ceil(notes.at(-1)!.startMs + beatMs), notes };
}
