# Onboarding Architecture

## Route and gate

`src/app/_layout.tsx` waits for fonts and Zustand hydration, then uses Expo Router protected screens. Incomplete users can reach only `onboarding`; completed users can reach the tab shell and unknown-route screen. Changing completion state causes the router guard to select the appropriate route without a second navigation authority.

## State authority

Schema v7 adds `onboardingCompleted`, `onboardingStep`, `skillLevel`, and `microphoneIntroSeen`. Existing guitar type, `learningGoals`, and `dailyPracticeGoalMinutes` remain the only authorities for those preferences. The onboarding route writes through existing store actions rather than maintaining a parallel draft model.

New installs use the store defaults and start incomplete. State that predates v7 has no onboarding flag and migrates to complete, preventing an upgrade from blocking an existing user. Explicitly incomplete v7 state preserves the current step and selections. Completion marks the microphone explanation seen; Skip only completes the gate and keeps any choices already made.

Settings calls `restartOnboarding`, which resets only the completion gate and step. Learning history and preferences remain intact. The flow does not request microphone access and imports no capture API.

## Extension rules

- Keep the route in `src/app/` and non-route options/helpers in `src/features/onboarding/`.
- Reuse persisted preference authorities; do not add duplicate onboarding-only guitar/goal fields.
- Increase the schema version and add migration coverage for persisted shape changes.
- Permission prompts remain just-in-time at the feature that needs them, never in onboarding.
