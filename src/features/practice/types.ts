import type { GuitarType } from '@/types';

export interface NoteEvent {
  id: string;
  midi: number;
  string: number;
  fret: number;
  startMs: number;
  durationMs: number;
  velocity: number;
}

export interface NoteVisualOccurrence {
  occurrenceId: string;
  note: NoteEvent;
  cycle: number;
  triggeredAtMs: number;
  source: 'timeline' | 'development-test';
}

export interface PracticeExercise {
  id: string;
  title: string;
  subtitle: string;
  bpm: number;
  guitar: GuitarType;
  durationMs: number;
  notes: NoteEvent[];
}

export type PlaybackSpeed = 0.5 | 0.6 | 0.75 | 0.9 | 1 | 1.25 | 1.5;
export type TimelineStatus = 'idle' | 'countdown' | 'playing' | 'paused' | 'completed';

export interface TimelineSnapshot {
  positionMs: number;
  durationMs: number;
  activeElapsedMs: number;
  speed: PlaybackSpeed;
  status: TimelineStatus;
  countdownValue: number | null;
  loop: { startMs: number; endMs: number } | null;
  cycle: number;
}
