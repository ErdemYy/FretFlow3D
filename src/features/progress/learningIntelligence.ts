import { catalogItems } from '@/features/catalog';
import { learningPaths, lessonPrerequisites, lessons } from '@/features/learning/curriculum';
import type { Lesson } from '@/features/learning/types';
import type { AchievementId, AchievementRecord, DailyPracticeSummary, LearningGoal, PracticeSessionRecord } from './types';

const goalPaths: Record<LearningGoal, string[]> = {
  temeller: ['fundamentals'],
  akorlar: ['beginner-chords'],
  ritim: ['rhythm'],
  melodi: ['melodies'],
  teknik: ['intermediate'],
};
// Phase 13 expands existing paths without revoking milestones earned against
// their historical completion boundary.
const legacyPathCompletions = [
  ['guitar-anatomy', 'standard-tuning', 'first-fretboard-notes'],
  ['em-chord', 'em-am-transition', 'am-c-chords', 'c-g-transition', 'g-d-chords'],
  ['metronome-bpm', 'quarters-eighths', 'four-four-strum'],
  ['single-string-melody', 'multi-string-melody', 'guided-tab'],
  ['em-pentatonic', 'fingerstyle-intro', 'legato-coordination'],
] as const;

export const MAX_PRACTICE_SESSIONS = 120;
export const MAX_DAILY_SUMMARIES = 90;
export const MIN_VALID_SESSION_SECONDS = 1;
export const MIN_ABANDONED_SESSION_SECONDS = 5;

export function toDateKey(date: Date) {
  const pad = (value: number) => value.toString().padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function updateDailySummaries(current: DailyPracticeSummary[], session: PracticeSessionRecord) {
  const existing = current.find((item) => item.dateKey === session.dateKey);
  const next = existing
    ? current.map((item) => item.dateKey === session.dateKey ? { ...item, activeSeconds: item.activeSeconds + session.activeSeconds, sessionCount: item.sessionCount + 1 } : item)
    : [{ dateKey: session.dateKey, activeSeconds: session.activeSeconds, sessionCount: 1 }, ...current];
  return next.sort((left, right) => right.dateKey.localeCompare(left.dateKey)).slice(0, MAX_DAILY_SUMMARIES);
}

export function appendPracticeSession(current: PracticeSessionRecord[], daily: DailyPracticeSummary[], totalSeconds: number, session: PracticeSessionRecord) {
  if (session.activeSeconds < MIN_VALID_SESSION_SECONDS || current.some((item) => item.id === session.id)) return { added: false, sessions: current, daily, totalSeconds };
  const sessions = [session, ...current].slice(0, MAX_PRACTICE_SESSIONS);
  return { added: true, sessions, daily: updateDailySummaries(daily, session), totalSeconds: totalSeconds + session.activeSeconds };
}

export function deriveAchievements(completedLessons: string[], sessions: PracticeSessionRecord[], awarded: AchievementRecord[], nowIso: string): AchievementRecord[] {
  const ids = new Set<AchievementId>(awarded.map((item) => item.id));
  const distinctDays = new Set(sessions.map((item) => item.dateKey)).size;
  const completedPath = learningPaths.some((path) => path.lessonIds.every((id) => completedLessons.includes(id))) || legacyPathCompletions.some((path) => path.every((id) => completedLessons.includes(id)));
  const earned: AchievementId[] = [];
  if (sessions.length > 0) earned.push('first-session');
  if (completedLessons.length > 0) earned.push('first-lesson');
  if (completedLessons.length >= 5) earned.push('five-lessons');
  if (distinctDays >= 7) earned.push('seven-days');
  if (completedPath) earned.push('first-path');
  return [...awarded, ...earned.filter((id) => !ids.has(id)).map((id) => ({ id, awardedAt: nowIso }))];
}

export interface Recommendation {
  lesson: Lesson;
  score: number;
  reasons: string[];
}

export interface RecommendationContext {
  completedLessons: string[];
  startedLessons: string[];
  learningGoals: LearningGoal[];
  practiceSessions: PracticeSessionRecord[];
  reviewExerciseIds: string[];
}

export function recommendLessons(context: RecommendationContext, limit = 3): Recommendation[] {
  const completed = new Set(context.completedLessons);
  const started = new Set(context.startedLessons);
  const goalPathIds = new Set(context.learningGoals.flatMap((goal) => goalPaths[goal]));
  const recentIds = context.practiceSessions.slice(0, 8).map((item) => item.exerciseId);
  const practicedChords = new Set(context.practiceSessions.flatMap((item) => item.chordIds));
  const sessionCount = new Map<string, number>();
  for (const session of context.practiceSessions) sessionCount.set(session.exerciseId, (sessionCount.get(session.exerciseId) ?? 0) + 1);

  return lessons.filter((lesson) => !completed.has(lesson.id) && (lessonPrerequisites[lesson.id] ?? []).every((id) => completed.has(id))).map((lesson) => {
    const path = learningPaths.find((item) => item.id === lesson.pathId)!;
    const reasons: string[] = [];
    let score = 100 - path.order * 4 - path.lessonIds.indexOf(lesson.id);
    if (goalPathIds.has(lesson.pathId)) { score += 35; reasons.push('Seçtiğin öğrenme hedefiyle eşleşiyor.'); }
    if (started.has(lesson.id)) { score += 24; reasons.push('Daha önce başladığın dersi sürdürüyor.'); }
    const repetitions = sessionCount.get(lesson.exercise.id) ?? 0;
    if (repetitions > 0) { score += Math.min(12, repetitions * 3); reasons.push(`${repetitions} önceki çalışma bu konuyla bağlantılı.`); }
    if (lesson.chordId && practicedChords.has(lesson.chordId)) { score += 7; reasons.push(`Daha önce çalıştığın ${lesson.chordId.toLocaleUpperCase('tr')} akorunu geliştiriyor.`); }
    if (context.reviewExerciseIds.includes(lesson.exercise.id)) { score += 28; reasons.push('Tekrar listene eklediğin çalışma burada yer alıyor.'); }
    const recentIndex = recentIds.indexOf(lesson.exercise.id);
    if (recentIndex >= 0) { score -= Math.max(2, 10 - recentIndex); reasons.push('Yakın zamanda çalıştığın konuyu pekiştiriyor.'); }
    const prerequisites = lessonPrerequisites[lesson.id] ?? [];
    if (prerequisites.length) reasons.push('Gerekli önceki dersleri tamamladın.');
    if (!reasons.length) reasons.push('Müfredattaki sıradaki erişilebilir adım.');
    return { lesson, score, reasons };
  }).sort((left, right) => right.score - left.score || left.lesson.id.localeCompare(right.lesson.id)).slice(0, limit);
}

export interface ReviewRecommendation { exerciseId: string; title: string; reason: string; experimental: boolean }

export function getReviewRecommendations(sessions: PracticeSessionRecord[], reviewExerciseIds: string[], completedLessons: string[] = [], startedLessons: string[] = [], now = new Date()): ReviewRecommendation[] {
  const titles = new Map<string, string>([
    ...lessons.map((lesson) => [lesson.exercise.id, lesson.exercise.title] as const),
    ...catalogItems.map((item) => [item.exercise.id, item.title] as const),
  ]);
  const result = new Map<string, ReviewRecommendation>();
  const completed = new Set(completedLessons);
  for (const lessonId of startedLessons) for (const prerequisiteId of lessonPrerequisites[lessonId] ?? []) if (!completed.has(prerequisiteId)) {
    const prerequisite = lessons.find((item) => item.id === prerequisiteId);
    if (prerequisite) result.set(prerequisite.exercise.id, { exerciseId: prerequisite.exercise.id, title: prerequisite.title, reason: 'Başladığın dersin tamamlanmamış ön koşulu.', experimental: false });
  }
  for (const exerciseId of reviewExerciseIds) result.set(exerciseId, { exerciseId, title: titles.get(exerciseId) ?? exerciseId, reason: 'Bu çalışmayı tekrar listene ekledin.', experimental: false });
  const abandoned = new Map<string, number>();
  for (const session of sessions) if (!session.completed) abandoned.set(session.exerciseId, (abandoned.get(session.exerciseId) ?? 0) + 1);
  for (const [exerciseId, count] of abandoned) if (count >= 2 && !result.has(exerciseId)) result.set(exerciseId, { exerciseId, title: titles.get(exerciseId) ?? exerciseId, reason: `${count} oturum tamamlanmadan bitti; kısa bir tekrar yararlı olabilir.`, experimental: false });
  const last = sessions[0];
  if (last && now.getTime() - new Date(last.completedAt).getTime() >= 7 * 86400000 && !result.has(last.exerciseId)) result.set(last.exerciseId, { exerciseId: last.exerciseId, title: last.exerciseTitle, reason: 'Son çalışmanın üzerinden en az yedi gün geçti.', experimental: false });
  for (const session of sessions) {
    const evidence = session.listeningEvidence;
    if (evidence && evidence.confidentObservations >= 3 && evidence.differentNotes > evidence.matchedNotes && !result.has(session.exerciseId)) result.set(session.exerciseId, { exerciseId: session.exerciseId, title: session.exerciseTitle, reason: 'Deneysel Dinleme Modu bu bölümde birkaç farklı nota gözlemi kaydetti.', experimental: true });
  }
  return [...result.values()].slice(0, 5);
}

export function getProgressStats(sessions: PracticeSessionRecord[], now = new Date()) {
  const today = toDateKey(now);
  const days = Array.from({ length: 7 }, (_, index) => { const date = new Date(now); date.setHours(12, 0, 0, 0); date.setDate(date.getDate() - (6 - index)); return toDateKey(date); });
  const byDay = new Map<string, number>();
  const byExercise = new Map<string, { title: string; seconds: number; sessions: number }>();
  for (const session of sessions) {
    byDay.set(session.dateKey, (byDay.get(session.dateKey) ?? 0) + session.activeSeconds);
    const value = byExercise.get(session.exerciseId) ?? { title: session.exerciseTitle, seconds: 0, sessions: 0 };
    value.seconds += session.activeSeconds; value.sessions += 1; byExercise.set(session.exerciseId, value);
  }
  const practicedDays = new Set(sessions.map((item) => item.dateKey));
  let streak = 0; const cursor = new Date(now); cursor.setHours(12, 0, 0, 0);
  if (!practicedDays.has(toDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (practicedDays.has(toDateKey(cursor))) { streak += 1; cursor.setDate(cursor.getDate() - 1); }
  return {
    todaySeconds: byDay.get(today) ?? 0,
    weekSeconds: days.reduce((sum, day) => sum + (byDay.get(day) ?? 0), 0),
    distinctPracticeDays: practicedDays.size,
    streakDays: streak,
    daily: days.map((dateKey) => ({ dateKey, activeSeconds: byDay.get(dateKey) ?? 0 })),
    mostPracticed: [...byExercise.entries()].map(([exerciseId, value]) => ({ exerciseId, ...value })).sort((a, b) => b.seconds - a.seconds || a.exerciseId.localeCompare(b.exerciseId)).slice(0, 3),
  };
}
