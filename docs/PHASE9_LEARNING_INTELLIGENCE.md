# Phase 9 Learning Intelligence

## Deterministic personalization

Phase 9 extends the existing curriculum rather than creating a second learning engine. `lessonPrerequisites` defines unlocks. `recommendLessons` ranks only unlocked, incomplete lessons from persisted completion, started lessons, selected goals, practiced chords, repeated exercises, explicit review choices, and recent activity. Scores are deterministic and each result includes understandable Turkish reasons. No ML model, network request, or AI claim is involved.

## Practice accounting

`PracticeTimeline.activeElapsedMs` is authoritative for eligible wall-clock practice. Countdown, pause, idle, completion, and background time do not count. Speed affects musical milliseconds only. Completed sessions require at least one active second; incomplete/abandoned events require five active seconds. Stable event IDs prevent duplicate writes.

History is capped at 120 session records and daily summaries at 90 days. A record contains exercise identity, optional lesson/catalog link, active seconds, selected speed, covered string regions, associated chord IDs, completion state, and optional aggregate Listening Mode evidence. It never contains PCM audio.

## Progress, review, and achievements

Profile statistics are derived from session and completion events: today, seven-day total, distinct days, current consistency, curriculum progress, most-practiced exercises, and history. Review suggestions can use missing prerequisites, two or more incomplete sessions, a seven-day gap, explicit repetition, or at least three confident experimental listening observations. Listening suggestions are visibly marked experimental and are not skill diagnoses.

Achievements are awarded once for the first valid session, first lesson, five lessons, seven distinct practice days, and first completed learning path. There are no streak penalties, artificial scarcity, or fabricated events.

## Validation boundary

Automated tests cover ranking, unlocks, wall-clock accounting, speed, pause/background semantics, summaries, achievements, duplicate prevention, bounded migration, history, and Listening Mode compatibility. No physical iOS/Android behavior or learning efficacy claim is made.
