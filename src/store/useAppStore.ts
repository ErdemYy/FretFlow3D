import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { GuitarType } from '@/types';
import type { GraphicsQuality } from '@/features/guitar3d/types';
import { DEFAULT_CALIBRATION, type CalibrationSettings } from '@/features/listening/types';
import { appendPracticeSession, deriveAchievements } from '@/features/progress/learningIntelligence';
import { clampOnboardingStep, completionPatch, skipPatch } from '@/features/onboarding/model';
import { addCompletedLesson } from '@/features/learning/access';
import type { AchievementRecord, DailyPracticeSummary, LearningGoal, PracticeSessionInput, PracticeSessionRecord } from '@/features/progress/types';
import { clearLearningProgress, migrateAppState, STORAGE_VERSION, type GuidedPracticeRecord, type PersistedState, type SkillLevel, type TempoTier } from './progressSchema';
export type { SkillLevel, TempoTier } from './progressSchema';

export interface AppState {
  onboardingCompleted: boolean; onboardingStep: number; skillLevel: SkillLevel; microphoneIntroSeen: boolean;
  guitarType: GuitarType; selectedChordId: string; leftHanded: boolean; graphicsQuality: GraphicsQuality; reduceMotion: boolean; audioVolume: number; metronome: boolean; notifications: boolean;
  favorites: string[]; startedLessons: string[]; completedLessons: string[]; lessonSteps: Record<string, number>; lastOpenedLessonId: string | null; practiceDurationSeconds: number;
  selectedTempoTier: TempoTier; completedTempoTiers: TempoTier[]; recentGuidedPractice: GuidedPracticeRecord[]; recentCatalogIds: string[]; hasHydrated: boolean; hydrationError: string | null;
  listeningCalibration: CalibrationSettings;
  dailyPracticeGoalMinutes: number; learningGoals: LearningGoal[]; practiceSessions: PracticeSessionRecord[]; dailyPracticeSummaries: DailyPracticeSummary[]; achievements: AchievementRecord[]; reviewExerciseIds: string[];
  setGuitarType: (guitarType: GuitarType) => void; selectChord: (id: string) => void; toggleLeftHanded: () => void; toggleReduceMotion: () => void; cycleGraphicsQuality: () => void; cycleAudioVolume: () => void;
  toggleMetronome: () => void; toggleNotifications: () => void; toggleFavorite: (id: string) => void; openLesson: (id: string) => void; setLessonStep: (id: string, step: number) => void;
  completeLesson: (id: string, durationSeconds: number) => void; addPracticeDuration: (seconds: number, lessonId?: string) => void; setTempoTier: (tier: TempoTier) => void; completeTempoTier: (tier: TempoTier) => void; finishHydration: (error?: unknown) => void;
  updateListeningCalibration: (calibration: Partial<CalibrationSettings>) => void;
  markCatalogPracticed: (id: string) => void;
  setDailyPracticeGoal: (minutes: number) => void; toggleLearningGoal: (goal: LearningGoal) => void; recordPracticeSession: (session: PracticeSessionInput) => void; toggleExerciseReview: (exerciseId: string) => void;
  setSkillLevel: (level: SkillLevel) => void; setPrimaryLearningGoal: (goal: LearningGoal) => void; setOnboardingStep: (step: number) => void; completeOnboarding: () => void; skipOnboarding: () => void; restartOnboarding: () => void; clearLearningData: () => void;
  applyImportedProgress: (state: PersistedState) => void;
}

export const useAppStore = create<AppState>()(persist((set) => ({
  onboardingCompleted: false, onboardingStep: 0, skillLevel: 'başlangıç', microphoneIntroSeen: false,
  guitarType: 'Akustik', selectedChordId: 'c', leftHanded: false, graphicsQuality: 'Yüksek', reduceMotion: false, audioVolume: 0.7, metronome: true, notifications: true,
  favorites: [], startedLessons: [], completedLessons: [], lessonSteps: {}, lastOpenedLessonId: null, practiceDurationSeconds: 0, selectedTempoTier: 0.5, completedTempoTiers: [], recentGuidedPractice: [], recentCatalogIds: [], hasHydrated: false, hydrationError: null,
  listeningCalibration: DEFAULT_CALIBRATION,
  dailyPracticeGoalMinutes: 10, learningGoals: ['temeller'], practiceSessions: [], dailyPracticeSummaries: [], achievements: [], reviewExerciseIds: [],
  setGuitarType: (guitarType) => set({ guitarType }), selectChord: (selectedChordId) => set({ selectedChordId }), toggleLeftHanded: () => set((state) => ({ leftHanded: !state.leftHanded })),
  toggleReduceMotion: () => set((state) => ({ reduceMotion: !state.reduceMotion })),
  cycleGraphicsQuality: () => set((state) => ({ graphicsQuality: state.graphicsQuality === 'Yüksek' ? 'Orta' : state.graphicsQuality === 'Orta' ? 'Düşük' : 'Yüksek' })),
  cycleAudioVolume: () => set((state) => ({ audioVolume: state.audioVolume >= 1 ? 0 : Math.round((state.audioVolume + 0.25) * 100) / 100 })),
  toggleMetronome: () => set((state) => ({ metronome: !state.metronome })), toggleNotifications: () => set((state) => ({ notifications: !state.notifications })),
  toggleFavorite: (id) => set((state) => ({ favorites: state.favorites.includes(id) ? state.favorites.filter((item) => item !== id) : [...state.favorites, id] })),
  openLesson: (id) => set((state) => ({ lastOpenedLessonId: id, startedLessons: state.startedLessons.includes(id) ? state.startedLessons : [...state.startedLessons, id] })),
  setLessonStep: (id, step) => set((state) => ({ lessonSteps: { ...state.lessonSteps, [id]: Math.max(0, Math.round(step)) }, lastOpenedLessonId: id, startedLessons: state.startedLessons.includes(id) ? state.startedLessons : [...state.startedLessons, id] })),
  completeLesson: (id, durationSeconds) => set((state) => {
    const completedLessons = addCompletedLesson(id, state.completedLessons);
    if (completedLessons === state.completedLessons) return state;
    const now = new Date().toISOString();
    return { completedLessons, achievements: deriveAchievements(completedLessons, state.practiceSessions, state.achievements, now), recentGuidedPractice: durationSeconds > 0 ? [{ id: `${id}-${Date.now()}`, lessonId: id, completedAt: now, durationSeconds: Math.max(0, Math.round(durationSeconds)) }, ...state.recentGuidedPractice].slice(0, 8) : state.recentGuidedPractice };
  }),
  addPracticeDuration: (seconds, lessonId) => set((state) => ({ practiceDurationSeconds: state.practiceDurationSeconds + Math.max(0, Math.round(seconds)), recentGuidedPractice: lessonId ? [{ id: `${lessonId}-${Date.now()}`, lessonId, completedAt: new Date().toISOString(), durationSeconds: Math.max(0, Math.round(seconds)) }, ...state.recentGuidedPractice].slice(0, 8) : state.recentGuidedPractice })),
  setTempoTier: (selectedTempoTier) => set({ selectedTempoTier }), completeTempoTier: (tier) => set((state) => ({ completedTempoTiers: state.completedTempoTiers.includes(tier) ? state.completedTempoTiers : [...state.completedTempoTiers, tier] })),
  updateListeningCalibration: (calibration) => set((state) => ({ listeningCalibration: { ...state.listeningCalibration, ...calibration } })),
  markCatalogPracticed: (id) => set((state) => ({ recentCatalogIds: [id, ...state.recentCatalogIds.filter((item) => item !== id)].slice(0, 8) })),
  setDailyPracticeGoal: (minutes) => set({ dailyPracticeGoalMinutes: Math.min(240, Math.max(1, Math.round(minutes))) }),
  setSkillLevel: (skillLevel) => set({ skillLevel }),
  setPrimaryLearningGoal: (goal) => set({ learningGoals: [goal] }),
  setOnboardingStep: (step) => set({ onboardingStep: clampOnboardingStep(step) }),
  completeOnboarding: () => set(completionPatch()),
  skipOnboarding: () => set(skipPatch()),
  restartOnboarding: () => set({ onboardingCompleted: false, onboardingStep: 0 }),
  clearLearningData: () => set((state) => clearLearningProgress(state)),
  toggleLearningGoal: (goal) => set((state) => ({ learningGoals: state.learningGoals.includes(goal) ? state.learningGoals.filter((item) => item !== goal) : [...state.learningGoals, goal] })),
  toggleExerciseReview: (exerciseId) => set((state) => ({ reviewExerciseIds: state.reviewExerciseIds.includes(exerciseId) ? state.reviewExerciseIds.filter((id) => id !== exerciseId) : [exerciseId, ...state.reviewExerciseIds].slice(0, 24) })),
  recordPracticeSession: (input) => set((state) => {
    const session: PracticeSessionRecord = { ...input, activeSeconds: Math.max(0, Math.round(input.activeSeconds)), sectionsCovered: [...new Set(input.sectionsCovered ?? [])].slice(0, 12), chordIds: [...new Set(input.chordIds ?? [])].slice(0, 12), requestedReview: input.requestedReview === true };
    const result = appendPracticeSession(state.practiceSessions, state.dailyPracticeSummaries, state.practiceDurationSeconds, session);
    if (!result.added) return state;
    return { practiceSessions: result.sessions, dailyPracticeSummaries: result.daily, practiceDurationSeconds: result.totalSeconds, achievements: deriveAchievements(state.completedLessons, result.sessions, state.achievements, input.completedAt) };
  }),
  applyImportedProgress: (imported) => set(imported),
  finishHydration: (error) => set({ hasHydrated: true, hydrationError: error instanceof Error ? error.message : error ? 'Kayıtlı ilerleme okunamadı.' : null }),
}), {
  name: 'fretflow-app-state', version: STORAGE_VERSION, storage: createJSONStorage(() => AsyncStorage), migrate: (persistedState) => migrateAppState(persistedState),
  partialize: ({ hasHydrated: _hasHydrated, hydrationError: _hydrationError, ...state }) => state,
  onRehydrateStorage: () => (state, error) => state?.finishHydration(error),
}));
