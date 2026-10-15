# Lesson Progress

## Storage

`useAppStore` uses Zustand `persist` with Expo-compatible AsyncStorage under `fretflow-app-state`. Schema version 2 saves started/completed lessons, current step by lesson, last opened lesson, favorite chords, accumulated guided-practice seconds, selected/completed tempo tiers, recent guided sessions, and the pre-existing guitar/audio/settings preferences.

`progressSchema.ts` owns migration and sanitization. It deduplicates string lists, bounds volume, rejects invalid steps and tempo values, normalizes negative duration to zero, accepts empty or unknown input, and caps recent records. Hydration exposes `hasHydrated` and `hydrationError`; failed or invalid storage falls back to safe defaults without inventing activity.

## Product semantics

Home selects the last-opened or next incomplete lesson and derives its progress from stored steps. Profile derives completed counts, total guided time, path progress, favorite chords, and recent guided practice from the same store. A new user sees zeros and empty-state explanations, not demo completion data.

Completion means the learner advanced through and self-reported a guided lesson. Tempo-tier completion means guided playback reached completion at that tier. Neither is an automatic physical playing-accuracy score.
