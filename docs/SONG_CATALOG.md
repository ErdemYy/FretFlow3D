# Offline Practice Catalog

`src/features/catalog/catalog.ts` is the bundled Phase 7 catalog. It contains original FretFlow exercises only; no copyrighted song melodies, recordings, cover artwork, or tablature are included.

Each `CatalogItem` has a stable ID, Turkish title and description, collection, difficulty, compatible guitars, BPM, duration, musical key, category, tags, suggested speed, and a validated `PracticeExercise`. Optional fields associate lessons, chord IDs, and directed strums. Its `exercise.notes` is the canonical TAB/playback data and reuses the shared `NoteEvent` contract.

Categories are Şarkı, Melodi, Akor, Ritim, Gam, and Program. Search normalizes Turkish text and indexes titles, collections, category, key, and tags. Filters are composable. `catalogById` and `catalogExerciseById` provide stable lookup.

Down/up strokes are encoded as `StrumEvent`s. Individual string `NoteEvent`s are staggered by 18 ms in the requested direction; fully simultaneous notes remain supported. Arpeggios and melodies are ordinary ordered note events. All playback, TAB, 3D markers, metronome, and listening feedback continue to derive from `PracticeTimeline` musical milliseconds.

Phase 8A audits all eight entries at module load and in tests: IDs and exercise IDs are unique, BPM/difficulty/speed values are bounded, duration and tempo match the exercise, events are chronological, pitches stay within the offline E2–G4 bank, guitar compatibility is consistent, lesson/chord references resolve, and strum metadata matches its chord set. Exercise validation remains responsible for string/fret/MIDI and calibration compatibility.

## Offline storage decision

SQLite was evaluated and rejected for this phase. The content set is small, immutable, packaged with the app, and fully type-checked at build/test time. A database would add a native dependency, migrations, and query/runtime failure modes without a current scale benefit. User-owned favorites and recent catalog IDs use the existing versioned Zustand/AsyncStorage state (schema v4); guitar, audio, lesson, settings, and listening calibration values are preserved by migration.

Reconsider SQLite only when content becomes remotely updated, user-authored, localized at large scale, or too large to load/index in memory.
