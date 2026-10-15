# Chord Engine

## Authoritative contract

`src/features/learning/chords.ts` is the only chord dataset. Each definition contains symbol, Turkish and conventional names, chord tones, difficulty, six ordered string records, teaching instructions, common mistakes, and tips. String numbering is always standard guitar numbering: 1 is high E and 6 is low E. `fret: null` means muted, `fret: 0` means open, and positive frets require finger 1–4.

`validateChord` checks string ordering, open/muted finger consistency, fretted finger presence, and sounding pitch classes. Sounding MIDI derives from `[64, 59, 55, 50, 45, 40] + fret`; UI and audio do not maintain duplicate pitch tables.

## 3D and diagrams

`ChordDiagram` renders the same string records used by audio and 3D. `ChordMarkers` calls `mapFretboardPosition` for every string, so acoustic/electric calibration and left-handed mirroring stay centralized. Fretted notes use colored markers and finger digits; open strings use cyan rings and muted strings use restrained gold crosses at the nut. The GLB files are unchanged, and declarative Three.js objects unmount with the scene.

## Audio and transitions

Chord preview passes the computed MIDI notes to the existing original offline audio bank. Guided transition exercises are `PracticeExercise` objects and therefore run on `PracticeTimeline`. `findAnchorFingers` reports a stationary finger only when the same finger remains on the same string and fret. Am→C keeps fingers 1 and 2; Em→Am, C→G, and G→D deliberately report no anchor.
