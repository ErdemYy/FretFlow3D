import { recommendLessons, type RecommendationContext } from './learningIntelligence';
import type { ListeningEvidence, PracticeSessionRecord } from './types';

export interface PracticeSessionSummary {
  title: string;
  activeSeconds: number;
  speedPercent: number;
  sectionsCovered: string[];
  lessonCompleted: boolean;
  nextLessonId: string | null;
  nextLessonTitle: string | null;
  listeningCopy: string | null;
}

export function describeExerciseSections(strings: number[]) {
  const unique = [...new Set(strings)].sort((a, b) => b - a);
  return unique.length ? [`${unique.join(', ')}. teller`, `${unique.length} tel bölgesi`] : ['Bölüm bilgisi yok'];
}

export function buildPracticeSessionSummary(session: PracticeSessionRecord, recommendations: RecommendationContext): PracticeSessionSummary {
  const next = recommendLessons(recommendations, 1)[0]?.lesson;
  return {
    title: session.exerciseTitle,
    activeSeconds: session.activeSeconds,
    speedPercent: Math.round(session.speed * 100),
    sectionsCovered: session.sectionsCovered,
    lessonCompleted: Boolean(session.lessonId && recommendations.completedLessons.includes(session.lessonId)),
    nextLessonId: next?.id ?? null,
    nextLessonTitle: next?.title ?? null,
    listeningCopy: formatListeningEvidence(session.listeningEvidence),
  };
}

export function formatListeningEvidence(evidence: ListeningEvidence | null) {
  if (!evidence || evidence.confidentObservations === 0) return null;
  return `Deneysel dinleme: ${evidence.confidentObservations} güvenli gözlem · ${evidence.matchedNotes} eşleşen · ${evidence.differentNotes} farklı nota.`;
}
