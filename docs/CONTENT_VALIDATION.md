# Content Validation

`src/features/content/validation.ts` is the comprehensive Phase 10 validator. `scripts/validate-content.ts` assembles the actual catalog, curriculum, chords, demo exercises, and learning paths, then fails with a complete actionable issue list.

Run `npm run validate:content`.

The validator checks:

- stable kebab-case and unique content/note IDs;
- BPM 30–240 and positive finite duration;
- MIDI 0–127, standard EADGBE tuning, string 1–6, and model-specific fret limits;
- finite standard and left-handed coordinates through `mapFretboardPosition`;
- non-negative starts, positive durations, exercise bounds, chronological ordering, TAB ambiguity, and same-string overlap;
- chord strum metadata against actual chord string/fret/MIDI events;
- lesson practice steps, prerequisite existence, and dependency cycles;
- lesson, chord, path, catalog, and exercise references;
- catalog/exercise BPM and duration agreement;
- guitar compatibility and a resolvable offline sample-bank zone for each supported guitar/note.

Issues include a stable code, data path, and concrete explanation. The validator does not sort notes, clamp frets, substitute pitches, invent asset mappings, or remove cycles. Authors must correct the source. Runtime `validateExercise`, `validateCatalog`, and `validateCurriculum` remain local guards; Phase 10 adds cross-domain validation rather than replacing them.
