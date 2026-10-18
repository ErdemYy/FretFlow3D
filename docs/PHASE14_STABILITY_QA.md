# Phase 14 Stability QA

Phase 14 is a hardening phase. It does not expand the 33-lesson, 28-item catalog, or 63-exercise product scope, and it does not change completion from guided self-reporting into measured playing accuracy.

## Automated end-to-end learning integrity

- The production prerequisite graph is enforced at both the lesson route and progress mutation boundary, while historical already-completed lessons remain readable.
- Every production lesson and catalog exercise validates through the shared content and `PracticeExercise` validators.
- Recommendation output changes deterministically after progress and remains based on real stored events.
- Each exercise's first note appears in TAB and maps to finite acoustic/electric positions through `mapFretboardPosition`.
- `PracticeTimeline` remains the sole musical clock; countdown and pause are excluded from active duration.
- Session IDs and achievements are idempotent; persistence migration preserves guitar, goals, and valid completion while filtering unknown content.

## Backup and recovery

- Input is capped at 2,000,000 JSON characters before parsing.
- Required preferences, calibration ranges, sessions, daily summaries, dates, tempo tiers, learning goals, achievements, and bounded arrays are validated before mutation.
- Unknown lessons/catalog/favorites/exercises and sessions referring to unknown exercises cannot enter restored state.
- Duplicate records inside one backup and across successive imports are skipped; practice duration is not counted twice.
- Invalid JSON and schema errors leave current state untouched and present a Turkish recovery message.

## Audio, 3D, and listening lifecycle

- Missing or failed sample playback surfaces a Turkish warning while visual/TAB practice remains usable.
- Player-pool disposal attempts every player even when one native `remove()` call throws.
- Listening stop failures are caught and published as an error state rather than escaping as unhandled promises.
- The selected persisted guitar drives audio bank, calibration, viewport, and display in Lesson and Practice.

## Accessibility and musical audit

- Invalid/locked route states announce an alert with a semantic heading and actionable recovery.
- Existing reduced-motion, spoken fretboard alternatives, touch targets, and status semantics remain covered by the full regression chain.
- String numbering stays standard (1 = high E, 6 = low E); chord and exercise validation preserves fret/finger/timing constraints.

## Evidence boundary

| Evidence | Phase 14 status | What it proves |
| --- | --- | --- |
| Unit/integration/regression tests | Required | Domain logic, migration, lifecycle state machines, and content invariants |
| TypeScript, ESLint, Expo Doctor, dependency compatibility | Required | Static/API/config consistency for the installed SDK 57 set |
| Android/iOS JavaScript exports | Required | Metro bundling and packaged asset reachability |
| Native compilation | Not performed in Phase 14 | Must be established separately by development/production builds |
| Physical-device QA | Not performed in Phase 14 | Required for GPU, audio, microphone, gestures, accessibility services, memory, thermal, and latency claims |

Use `npm run test:phase14:all` as the source regression gate. Follow `RELEASE_BLOCKERS.md`, `PHASE11_NATIVE_QA.md`, `LISTENING_MODE_QA.md`, and platform testing guides for the remaining native gate.
