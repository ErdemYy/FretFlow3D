import type { LearningGoal } from '@/features/progress/types';
import type { SkillLevel } from '@/store/progressSchema';

export const ONBOARDING_STEP_COUNT = 6;
export const ONBOARDING_LAST_STEP = ONBOARDING_STEP_COUNT - 1;
export const DAILY_GOAL_OPTIONS = [5, 10, 15, 30] as const;

export const skillLevelLabels: Record<SkillLevel, string> = {
  'ilk-kez': 'İlk kez gitar çalıyorum',
  'başlangıç': 'Başlangıç',
  orta: 'Orta',
  ileri: 'İleri',
};

export const onboardingLearningGoals: LearningGoal[] = ['temeller', 'akorlar', 'ritim', 'melodi', 'teknik'];

export function clampOnboardingStep(step: number) {
  return Math.min(ONBOARDING_LAST_STEP, Math.max(0, Math.round(step)));
}

export function completionPatch() {
  return { onboardingCompleted: true, onboardingStep: ONBOARDING_LAST_STEP, microphoneIntroSeen: true } as const;
}

export function skipPatch() {
  return { onboardingCompleted: true } as const;
}
