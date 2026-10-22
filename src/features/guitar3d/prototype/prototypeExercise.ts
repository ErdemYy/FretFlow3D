import { getGuitarCalibration } from '../modelRegistry';
import { validateExercise } from '@/features/practice/engine/validation';
import type { NoteEvent, PracticeExercise } from '@/features/practice/types';

export const prototypeExercise: PracticeExercise = {
  id: 'development-performance-lab',
  title: 'Performance Lab',
  subtitle: 'Development-only visual study',
  bpm: 72,
  guitar: 'Akustik',
  durationMs: 10 * 60 * 1000,
  notes: [
    { id: 'prototype-clock-anchor', midi: 66, string: 1, fret: 2, startMs: 9 * 60 * 1000, durationMs: 400, velocity: 0.8 },
  ],
};

validateExercise(prototypeExercise, getGuitarCalibration('Akustik'));
validateExercise(prototypeExercise, getGuitarCalibration('Elektro'));

const openMidi = [64, 59, 55, 50, 45, 40] as const;

export function createPrototypeNote(id: string, string: number, fret: number, velocity = 0.9): NoteEvent {
  return {
    id,
    string,
    fret,
    midi: openMidi[string - 1] + fret,
    startMs: 0,
    durationMs: 520,
    velocity,
  };
}

export const prototypeTests = {
  openString: [createPrototypeNote('prototype-open', 1, 0, 0.72)],
  fretted: [createPrototypeNote('prototype-fretted', 3, 5, 0.92)],
  risingNote: [createPrototypeNote('prototype-rise', 2, 3, 0.84)],
  chord: [
    createPrototypeNote('prototype-chord-1', 1, 0, 0.78),
    createPrototypeNote('prototype-chord-2', 2, 0, 0.78),
    createPrototypeNote('prototype-chord-3', 3, 1, 0.86),
    createPrototypeNote('prototype-chord-4', 4, 2, 0.9),
    createPrototypeNote('prototype-chord-5', 5, 2, 0.88),
    createPrototypeNote('prototype-chord-6', 6, 0, 0.82),
  ],
} as const;
