import type { GraphicsQuality } from '@/features/guitar3d/types';
import { DEFAULT_CALIBRATION, type CalibrationSettings } from '@/features/listening/types';
import type { AchievementId, AchievementRecord, DailyPracticeSummary, LearningGoal, PracticeSessionRecord } from '@/features/progress/types';
import type { GuitarType } from '@/types';
import { knownCatalogIds, knownChordIds, knownExerciseIds, knownFavoriteIds, knownLessonIds, lessonExerciseIdByLessonId } from '@/features/progress/contentReferences';

export type TempoTier = 0.5 | 0.6 | 0.75 | 0.9 | 1;
export type SkillLevel = 'ilk-kez' | 'başlangıç' | 'orta' | 'ileri';
export interface GuidedPracticeRecord { id: string; lessonId: string; completedAt: string; durationSeconds: number }
export interface PersistedState {
  onboardingCompleted: boolean; onboardingStep: number; skillLevel: SkillLevel; microphoneIntroSeen: boolean;
  guitarType: GuitarType; selectedChordId: string; leftHanded: boolean; graphicsQuality: GraphicsQuality; reduceMotion: boolean; audioVolume: number; metronome: boolean; notifications: boolean;
  favorites: string[]; startedLessons: string[]; completedLessons: string[]; lessonSteps: Record<string, number>; lastOpenedLessonId: string | null; practiceDurationSeconds: number;
  selectedTempoTier: TempoTier; completedTempoTiers: TempoTier[]; recentGuidedPractice: GuidedPracticeRecord[]; recentCatalogIds: string[]; listeningCalibration: CalibrationSettings;
  dailyPracticeGoalMinutes: number; learningGoals: LearningGoal[]; practiceSessions: PracticeSessionRecord[]; dailyPracticeSummaries: DailyPracticeSummary[]; achievements: AchievementRecord[]; reviewExerciseIds: string[];
}

export const STORAGE_VERSION = 7;
const tempoTiers: TempoTier[] = [0.5, 0.6, 0.75, 0.9, 1];
const learningGoals: LearningGoal[] = ['temeller', 'akorlar', 'ritim', 'melodi', 'teknik'];
const achievementIds: AchievementId[] = ['first-session', 'first-lesson', 'five-lessons', 'seven-days', 'first-path'];
const uniqueStrings = (value: unknown) => Array.isArray(value) ? [...new Set(value.filter((item): item is string => typeof item === 'string'))] : [];
const validTier = (value: unknown): value is TempoTier => tempoTiers.includes(value as TempoTier);
const skillLevels: SkillLevel[] = ['ilk-kez', 'başlangıç', 'orta', 'ileri'];
const finiteInRange = (value: unknown, fallback: number, minimum: number, maximum: number) => typeof value === 'number' && Number.isFinite(value) ? Math.min(maximum, Math.max(minimum, value)) : fallback;

function migrateCalibration(value: unknown): CalibrationSettings {
  const calibration = value && typeof value === 'object' ? value as Record<string, unknown> : {};
  return {
    noiseFloor: finiteInRange(calibration.noiseFloor, DEFAULT_CALIBRATION.noiseFloor, 0.001, 0.2), signalThreshold: finiteInRange(calibration.signalThreshold, DEFAULT_CALIBRATION.signalThreshold, 0.003, 0.4),
    latencyOffsetMs: finiteInRange(calibration.latencyOffsetMs, DEFAULT_CALIBRATION.latencyOffsetMs, -500, 1000), confidenceThreshold: finiteInRange(calibration.confidenceThreshold, DEFAULT_CALIBRATION.confidenceThreshold, 0.5, 0.99),
    timingToleranceMs: finiteInRange(calibration.timingToleranceMs, DEFAULT_CALIBRATION.timingToleranceMs, 60, 500), tuningToleranceCents: finiteInRange(calibration.tuningToleranceCents, DEFAULT_CALIBRATION.tuningToleranceCents, 2, 20),
  };
}

export function clearLearningProgress(state: PersistedState): PersistedState {
  return {
    ...state,
    favorites: [], startedLessons: [], completedLessons: [], lessonSteps: {}, lastOpenedLessonId: null,
    practiceDurationSeconds: 0, completedTempoTiers: [], recentGuidedPractice: [], recentCatalogIds: [],
    practiceSessions: [], dailyPracticeSummaries: [], achievements: [], reviewExerciseIds: [],
  };
}

function migrateGuidedPractice(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is GuidedPracticeRecord => Boolean(item && typeof item === 'object'
    && typeof (item as GuidedPracticeRecord).id === 'string'
    && typeof (item as GuidedPracticeRecord).lessonId === 'string' && knownLessonIds.has((item as GuidedPracticeRecord).lessonId)
    && typeof (item as GuidedPracticeRecord).completedAt === 'string'
    && typeof (item as GuidedPracticeRecord).durationSeconds === 'number' && Number.isFinite((item as GuidedPracticeRecord).durationSeconds) && (item as GuidedPracticeRecord).durationSeconds >= 0)).slice(0, 8) : [];
}

function migrateSession(value: unknown): PracticeSessionRecord | null {
  if (!value || typeof value !== 'object') return null;
  const item = value as Record<string, unknown>;
  if (typeof item.id !== 'string' || typeof item.exerciseId !== 'string' || typeof item.exerciseTitle !== 'string' || typeof item.completedAt !== 'string') return null;
  const evidence = item.listeningEvidence && typeof item.listeningEvidence === 'object' ? item.listeningEvidence as Record<string, unknown> : null;
  return { id: item.id, exerciseId: item.exerciseId, exerciseTitle: item.exerciseTitle, lessonId: typeof item.lessonId === 'string' && knownLessonIds.has(item.lessonId) ? item.lessonId : null, catalogId: typeof item.catalogId === 'string' && knownCatalogIds.has(item.catalogId) ? item.catalogId : null,
    completedAt: item.completedAt, dateKey: typeof item.dateKey === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(item.dateKey) ? item.dateKey : item.completedAt.slice(0, 10), activeSeconds: Math.round(finiteInRange(item.activeSeconds, 0, 0, 86400)), speed: validTier(item.speed) ? item.speed : 0.5,
    sectionsCovered: uniqueStrings(item.sectionsCovered).slice(0, 12), chordIds: uniqueStrings(item.chordIds).slice(0, 12), completed: item.completed === true, requestedReview: item.requestedReview === true, source: item.source === 'lesson' ? 'lesson' : 'practice',
    listeningEvidence: evidence ? { confidentObservations: Math.round(finiteInRange(evidence.confidentObservations, 0, 0, 10000)), matchedNotes: Math.round(finiteInRange(evidence.matchedNotes, 0, 0, 10000)), differentNotes: Math.round(finiteInRange(evidence.differentNotes, 0, 0, 10000)) } : null };
}

function legacySessions(records: GuidedPracticeRecord[]): PracticeSessionRecord[] {
  return records.map((item) => ({ id: `legacy-${item.id}`, exerciseId: lessonExerciseIdByLessonId.get(item.lessonId)!, exerciseTitle: item.lessonId, lessonId: item.lessonId, catalogId: null, completedAt: item.completedAt, dateKey: item.completedAt.slice(0, 10), activeSeconds: Math.max(0, Math.round(item.durationSeconds)), speed: 0.5, sectionsCovered: ['Eski rehberli pratik kaydı'], chordIds: [], completed: true, requestedReview: false, source: 'lesson', listeningEvidence: null }));
}

function deriveDailySummaries(sessions: PracticeSessionRecord[]): DailyPracticeSummary[] {
  const byDay = new Map<string, DailyPracticeSummary>();
  for (const session of sessions) { const current = byDay.get(session.dateKey) ?? { dateKey: session.dateKey, activeSeconds: 0, sessionCount: 0 }; current.activeSeconds += session.activeSeconds; current.sessionCount += 1; byDay.set(session.dateKey, current); }
  return [...byDay.values()].sort((a, b) => b.dateKey.localeCompare(a.dateKey)).slice(0, 90);
}

export function migrateAppState(value: unknown): PersistedState {
  const state = value && typeof value === 'object' ? value as Record<string, unknown> : {};
  const recentGuidedPractice = migrateGuidedPractice(state.recentGuidedPractice);
  const migratedSessions = Array.isArray(state.practiceSessions) ? state.practiceSessions.map(migrateSession).filter((item): item is PracticeSessionRecord => item !== null) : [];
  const storedSessions = migratedSessions.filter((item, index, all) => knownExerciseIds.has(item.exerciseId) && all.findIndex((candidate) => candidate.id === item.id) === index).slice(0, 120);
  const practiceSessions = storedSessions.length ? storedSessions : legacySessions(recentGuidedPractice);
  return {
    // Existing persisted users have already passed first launch; only a genuinely
    // new store starts with onboardingCompleted=false in useAppStore.
    onboardingCompleted: typeof state.onboardingCompleted === 'boolean' ? state.onboardingCompleted : true,
    onboardingStep: Math.round(finiteInRange(state.onboardingStep, 0, 0, 5)),
    skillLevel: skillLevels.includes(state.skillLevel as SkillLevel) ? state.skillLevel as SkillLevel : 'başlangıç',
    microphoneIntroSeen: state.microphoneIntroSeen === true,
    guitarType: state.guitarType === 'Elektro' ? 'Elektro' : 'Akustik', selectedChordId: typeof state.selectedChordId === 'string' && knownChordIds.has(state.selectedChordId) ? state.selectedChordId : 'c', leftHanded: state.leftHanded === true,
    reduceMotion: state.reduceMotion === true,
    graphicsQuality: state.graphicsQuality === 'Düşük' || state.graphicsQuality === 'Orta' ? state.graphicsQuality : 'Yüksek', audioVolume: finiteInRange(state.audioVolume, 0.7, 0, 1), metronome: state.metronome !== false, notifications: state.notifications !== false,
    favorites: uniqueStrings(state.favorites).filter((id) => knownFavoriteIds.has(id)), startedLessons: uniqueStrings(state.startedLessons).filter((id) => knownLessonIds.has(id)), completedLessons: uniqueStrings(state.completedLessons).filter((id) => knownLessonIds.has(id)), lessonSteps: state.lessonSteps && typeof state.lessonSteps === 'object' ? Object.fromEntries(Object.entries(state.lessonSteps as Record<string, unknown>).filter((entry): entry is [string, number] => knownLessonIds.has(entry[0]) && Number.isInteger(entry[1]) && (entry[1] as number) >= 0)) : {},
    lastOpenedLessonId: typeof state.lastOpenedLessonId === 'string' && knownLessonIds.has(state.lastOpenedLessonId) ? state.lastOpenedLessonId : null, practiceDurationSeconds: Math.round(finiteInRange(state.practiceDurationSeconds, 0, 0, Number.MAX_SAFE_INTEGER)), selectedTempoTier: validTier(state.selectedTempoTier) ? state.selectedTempoTier : 0.5,
    completedTempoTiers: Array.isArray(state.completedTempoTiers) ? [...new Set(state.completedTempoTiers.filter(validTier))] : [], recentGuidedPractice, recentCatalogIds: uniqueStrings(state.recentCatalogIds).filter((id) => knownCatalogIds.has(id)).slice(0, 8), listeningCalibration: migrateCalibration(state.listeningCalibration),
    dailyPracticeGoalMinutes: Math.round(finiteInRange(state.dailyPracticeGoalMinutes, 10, 1, 240)), learningGoals: Array.isArray(state.learningGoals) ? [...new Set(state.learningGoals.filter((item): item is LearningGoal => learningGoals.includes(item as LearningGoal)))] : ['temeller'],
    practiceSessions, dailyPracticeSummaries: deriveDailySummaries(practiceSessions), achievements: Array.isArray(state.achievements) ? state.achievements.filter((item): item is AchievementRecord => Boolean(item && typeof item === 'object' && achievementIds.includes((item as AchievementRecord).id) && typeof (item as AchievementRecord).awardedAt === 'string')).filter((item, index, all) => all.findIndex((candidate) => candidate.id === item.id) === index) : [], reviewExerciseIds: uniqueStrings(state.reviewExerciseIds).filter((id) => knownExerciseIds.has(id)).slice(0, 24),
  };
}
