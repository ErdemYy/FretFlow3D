# Offline Content Authoring

Phase 10 adds a developer-facing, offline toolkit. It deliberately does not add an in-app editor or a second content schema. The helpers return the existing `PracticeExercise`, `NoteEvent`, `Lesson`, and `CatalogItem` contracts used by the runtime.

## Workflow

1. Copy the relevant pattern from `scripts/content-authoring.example.ts` into a typed source file.
2. Build melodies and scales with `createExerciseFromPositions`; build chord/rhythm material with `createRhythmExercise`.
3. Wrap the exercise with `createStructuredLesson` and/or `createCatalogMetadata`.
4. Add the final object to the existing authority: catalog data in `src/features/catalog/catalog.ts`, curriculum data in `src/features/learning/curriculum.ts`, and chord data only in `src/features/learning/chords.ts`.
5. Run `npm run validate:content`, the relevant phase tests, TypeScript, and ESLint. Invalid musical data is rejected, never repaired.

```ts
const melody = createExerciseFromPositions({
  id: 'morning-line', title: 'Sabah Çizgisi', subtitle: 'Özgün iki telli melodi', bpm: 76, guitar: 'Akustik',
  events: [{ string: 2, fret: 1 }, { string: 2, fret: 3 }, { string: 1, fret: 0, durationBeats: 1.5 }],
});
```

`beats` optionally places an event at an absolute beat. If omitted, the cursor advances in one-beat steps. `durationBeats` defaults to `0.72`, and `velocity` defaults to `0.8`. All timing is converted to `PracticeTimeline` musical milliseconds; the toolkit creates no playback clock.

## Supported original content

- Exercises, melodies, scales, and arpeggios: `createExerciseFromPositions`
- Chord transitions and rhythm patterns: `createRhythmExercise`
- Structured lessons: `createStructuredLesson`
- Catalog metadata: `createCatalogMetadata`

Phase 13 uses these same helpers in `src/features/content/phase13Exercises.ts` for 36 new original exercises. Sixteen are lesson exercises and twenty are searchable catalog exercises. The file contains explicit string/fret patterns, BPM, guitar, musical context, difficulty, lesson association, and Turkish teaching copy; it is content data built into the existing contracts, not another runtime engine.

When adding a collection-sized expansion, preserve every historical ID, associate catalog work with a real lesson where possible, and test exact before/after counts. Keep pitches inside the packaged playback range for catalog content. Lesson exercises must still pass model-specific fret and standard-tuning validation.

The example module is not runtime catalog content. New audio must remain under `assets/audio/practice/`, be registered in the existing sample-bank/manifest architecture, and include licensing documentation. Reference PNGs are not 3D models.
