import type { PracticeExercise } from './types';

export const practiceExercises: PracticeExercise[] = [
  {
    id: 'first-melody', title: 'İlk Melodi', subtitle: 'Tek tel · temel adımlar', bpm: 80, guitar: 'Akustik', durationMs: 4000,
    notes: [
      { id: 'fm-1', midi: 64, string: 1, fret: 0, startMs: 0, durationMs: 520, velocity: 0.84 },
      { id: 'fm-2', midi: 66, string: 1, fret: 2, startMs: 750, durationMs: 520, velocity: 0.78 },
      { id: 'fm-3', midi: 67, string: 1, fret: 3, startMs: 1500, durationMs: 520, velocity: 0.9 },
      { id: 'fm-4', midi: 66, string: 1, fret: 2, startMs: 2250, durationMs: 520, velocity: 0.78 },
      { id: 'fm-5', midi: 64, string: 1, fret: 0, startMs: 3000, durationMs: 700, velocity: 0.86 },
    ],
  },
  {
    id: 'two-string-practice', title: 'İki Tel Çalışması', subtitle: 'Melodi · eşzamanlı notalar', bpm: 100, guitar: 'Elektro', durationMs: 4200,
    notes: [
      { id: 'ts-1', midi: 59, string: 2, fret: 0, startMs: 0, durationMs: 430, velocity: 0.76 },
      { id: 'ts-2', midi: 61, string: 2, fret: 2, startMs: 600, durationMs: 430, velocity: 0.8 },
      { id: 'ts-3a', midi: 64, string: 1, fret: 0, startMs: 1200, durationMs: 620, velocity: 0.9 },
      { id: 'ts-3b', midi: 59, string: 2, fret: 0, startMs: 1200, durationMs: 620, velocity: 0.72 },
      { id: 'ts-4', midi: 66, string: 1, fret: 2, startMs: 2100, durationMs: 480, velocity: 0.84 },
      { id: 'ts-5', midi: 67, string: 1, fret: 3, startMs: 2700, durationMs: 480, velocity: 0.92 },
      { id: 'ts-6', midi: 64, string: 1, fret: 0, startMs: 3300, durationMs: 650, velocity: 0.8 },
    ],
  },
];
