import type { PracticeExercise } from '@/features/practice/types';

export type LessonInteraction = 'inspect' | 'listen' | 'practice' | 'self-check';

export interface LessonStep {
  id: string;
  title: string;
  instruction: string;
  interaction: LessonInteraction;
  chordId?: string;
  note?: { string: number; fret: number };
}

export interface Lesson {
  id: string;
  pathId: string;
  title: string;
  description: string;
  objectives: string[];
  durationMinutes: number;
  chordId?: string;
  transitionId?: string;
  steps: LessonStep[];
  exercise: PracticeExercise;
}

export interface LearningPath {
  id: string;
  order: number;
  title: string;
  description: string;
  lessonIds: string[];
}
