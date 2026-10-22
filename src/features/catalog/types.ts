import type { PracticeExercise } from '@/features/practice/types';
import type { Difficulty, GuitarType } from '@/types';

export type CatalogCategory = 'Şarkı' | 'Melodi' | 'Akor' | 'Ritim' | 'Gam' | 'Program';
export type StrokeDirection = 'aşağı' | 'yukarı';
export type RightsStatus = 'original' | 'public-domain' | 'licensed' | 'pending';
export type PublicationState = 'published' | 'metadata-only' | 'pending-rights';
export type ContentType = 'metadata' | 'tab' | 'timeline' | 'sample-playback' | 'recording';

export interface RightsGrant {
  status: RightsStatus;
  owner: string;
  licenseReference: string;
  territories: string[];
  expiresAt: string | null;
  sourceUrl?: string;
  attribution?: string;
}

export interface CatalogRights {
  composition: RightsGrant;
  arrangement: RightsGrant;
  recording: RightsGrant;
  reviewedAt: string;
  notes: string;
}

export interface StrumEvent {
  startMs: number;
  direction: StrokeDirection;
  chordId: string;
}

export interface CatalogItem {
  id: string;
  title: string;
  composer: string;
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
  featured?: boolean;
  publicationState: PublicationState;
  availableContent: ContentType[];
  rights: CatalogRights;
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
