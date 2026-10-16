import type { PracticeExercise } from '@/features/practice/types';
import type { Difficulty, GuitarType } from '@/types';

export type CatalogCategory = 'Şarkı' | 'Melodi' | 'Akor' | 'Ritim' | 'Gam' | 'Program';
export type StrokeDirection = 'aşağı' | 'yukarı';

export interface StrumEvent {
  startMs: number;
  direction: StrokeDirection;
  chordId: string;
}

export interface CatalogItem {
  id: string;
  title: string;
  collection: string;
  description: string;
  difficulty: Difficulty;
  compatibleGuitars: GuitarType[];
  bpm: number;
  durationMs: number;
  musicalKey: string;
  category: CatalogCategory;
  tags: string[];
  accent: 'violet' | 'cyan' | 'gold';
  suggestedSpeed: number;
  lessonId?: string;
  chordIds?: string[];
  strums?: StrumEvent[];
  exercise: PracticeExercise;
}

export interface CatalogFilters {
  query?: string;
  difficulty?: Difficulty;
  guitar?: GuitarType;
  category?: CatalogCategory;
  favoriteIds?: string[];
}
