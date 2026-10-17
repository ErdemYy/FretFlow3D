import { clearLearningProgress, migrateAppState, STORAGE_VERSION } from '@/store/progressSchema';
import { clampOnboardingStep, completionPatch, ONBOARDING_LAST_STEP, skipPatch } from './model';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  deepEqual(actual: unknown, expected: unknown, message = `${JSON.stringify(actual)} !== ${JSON.stringify(expected)}`) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

assert.equal(STORAGE_VERSION, 7);
assert.equal(migrateAppState({ guitarType: 'Elektro' }).onboardingCompleted, true, 'Eski kullanıcı zorla onboarding akışına alınmamalı');
const inProgress = migrateAppState({ onboardingCompleted: false, onboardingStep: 3, guitarType: 'Elektro', skillLevel: 'orta', learningGoals: ['ritim'], dailyPracticeGoalMinutes: 15 });
assert.equal(inProgress.onboardingCompleted, false);
assert.equal(inProgress.onboardingStep, 3);
assert.equal(inProgress.guitarType, 'Elektro');
assert.equal(inProgress.skillLevel, 'orta');
assert.deepEqual(inProgress.learningGoals, ['ritim']);
assert.equal(inProgress.dailyPracticeGoalMinutes, 15);
assert.deepEqual(migrateAppState(JSON.parse(JSON.stringify(inProgress))), inProgress, 'Onboarding seçimleri kalıcı turda korunmalı');

assert.equal(clampOnboardingStep(-3), 0); assert.equal(clampOnboardingStep(99), ONBOARDING_LAST_STEP);
assert.deepEqual(completionPatch(), { onboardingCompleted: true, onboardingStep: 5, microphoneIntroSeen: true });
assert.deepEqual(skipPatch(), { onboardingCompleted: true });

const populated = migrateAppState({
  onboardingCompleted: true, onboardingStep: 5, microphoneIntroSeen: true, guitarType: 'Elektro', skillLevel: 'ileri', learningGoals: ['teknik'], dailyPracticeGoalMinutes: 30,
  favorites: ['c'], startedLessons: ['guitar-anatomy'], completedLessons: ['guitar-anatomy'], lessonSteps: { 'guitar-anatomy': 2 }, practiceDurationSeconds: 90,
  completedTempoTiers: [0.5], recentCatalogIds: ['gece-rotasi'], reviewExerciseIds: ['first-melody'], achievements: [{ id: 'first-lesson', awardedAt: '2026-10-17T10:00:00.000Z' }],
});
const cleared = clearLearningProgress(populated);
assert.deepEqual(cleared.completedLessons, []); assert.deepEqual(cleared.favorites, []); assert.equal(cleared.practiceDurationSeconds, 0); assert.deepEqual(cleared.achievements, []);
assert.equal(cleared.guitarType, 'Elektro'); assert.equal(cleared.skillLevel, 'ileri'); assert.deepEqual(cleared.learningGoals, ['teknik']); assert.equal(cleared.dailyPracticeGoalMinutes, 30); assert.equal(cleared.onboardingCompleted, true);

console.log('Phase 12 onboarding, persistence, privacy, skip, and data-clear tests passed.');
