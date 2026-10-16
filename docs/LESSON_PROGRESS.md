# Lesson Progress

## Storage

`useAppStore` uses Zustand `persist` with Expo-compatible AsyncStorage under `fretflow-app-state`. Schema version 5 preserves all prior guitar, audio, graphics, favorite, catalog, calibration, lesson, and tempo preferences and adds selected learning goals, a daily goal, bounded practice sessions, 90 daily summaries, achievements, and an explicit review list.

`progressSchema.ts` owns migration and sanitization. It deduplicates string lists, bounds numeric settings, rejects malformed sessions, converts legacy guided records, accepts empty or unknown input, caps practice history at 120 records, and rebuilds bounded daily summaries. Raw microphone audio is never persisted. Hydration exposes `hasHydrated` and `hydrationError`; failed or invalid storage falls back to safe defaults without inventing activity.

## Product semantics

Home and Profile use the deterministic prerequisite-aware recommendation engine. Profile derives today's active minutes, seven-day total, consistency, curriculum completion, most-practiced exercises, review suggestions, history, and milestones only from persisted events. A new user sees zeros and designed empty states, not demo statistics.

An eligible practice second is wall-clock time while `PracticeTimeline` is actively playing after countdown. Paused, idle, countdown, background, and post-completion time is excluded. Playback speed changes musical position but do not multiply eligible time. Event IDs prevent the same session from being counted twice.

Completion means the learner advanced through and self-reported a guided lesson. Tempo-tier completion means guided playback reached completion at that tier. Neither is an automatic physical playing-accuracy score.

Listening evidence is stored only as small aggregate counters for confident observations. It remains experimental, is never rendered as a guaranteed accuracy percentage, and contains no PCM or detected-note stream.
