import type { TempoTier } from '@/store/progressSchema';

export type LearningGoal = 'temeller' | 'akorlar' | 'ritim' | 'melodi' | 'teknik';
export type AchievementId = 'first-session' | 'first-lesson' | 'five-lessons' | 'seven-days' | 'first-path';

export interface ListeningEvidence {
  confidentObservations: number;
  matchedNotes: number;
  differentNotes: number;
}

export interface PracticeSessionRecord {
  id: string;
  exerciseId: string;
  exerciseTitle: string;
  lessonId: string | null;
  catalogId: string | null;
  completedAt: string;
  dateKey: string;
  activeSeconds: number;
  speed: TempoTier;
  sectionsCovered: string[];
  chordIds: string[];
  completed: boolean;
  requestedReview: boolean;
  source: 'lesson' | 'practice';
  listeningEvidence: ListeningEvidence | null;
}

export interface DailyPracticeSummary {
  dateKey: string;
  activeSeconds: number;
  sessionCount: number;
}

export interface AchievementRecord {
  id: AchievementId;
  awardedAt: string;
}

export interface PracticeSessionInput extends Omit<PracticeSessionRecord, 'activeSeconds' | 'sectionsCovered' | 'chordIds' | 'requestedReview'> {
  activeSeconds: number;
  sectionsCovered?: string[];
  chordIds?: string[];
  requestedReview?: boolean;
}

export const learningGoalLabels: Record<LearningGoal, string> = {
  temeller: 'Gitar Temelleri',
  akorlar: 'Akor Geçişleri',
  ritim: 'Ritim',
  melodi: 'Melodi ve TAB',
  teknik: 'Teknik Gelişim',
};

export const achievementCopy: Record<AchievementId, { title: string; description: string }> = {
  'first-session': { title: 'İlk Akış', description: 'İlk geçerli pratik oturumunu tamamladın.' },
  'first-lesson': { title: 'İlk Ders', description: 'İlk yönlendirilmiş dersini tamamladın.' },
  'five-lessons': { title: 'Sağlam Temel', description: 'Beş dersi tamamladın.' },
  'seven-days': { title: 'Yedi Ayrı Gün', description: 'Yedi farklı günde pratik yaptın.' },
  'first-path': { title: 'Bir Yol Tamam', description: 'İlk öğrenme yolunu tamamladın.' },
};
