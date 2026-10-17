# Phase 13 Curriculum QA

## Scope and result

Phase 13 expands the existing five-path curriculum without creating a second learning or practice engine.

| Content | Before | After | Added |
| --- | ---: | ---: | ---: |
| Lessons | 17 | 33 | 16 |
| Catalog items | 8 | 28 | 20 |
| Total exercises | 27 | 63 | 36 |

All new material is original FretFlow educational content. No commercial melody, song transcription, recording, or third-party visual was added.

## Pedagogical progression

- Fundamentals: posture/pick, clean fretting pressure, first-position mapping, chromatic finger independence.
- Chords: A major, D minor, D–A and E–A transitions after the existing Em/Am/C/G/D sequence.
- Rhythm: rests, accents, eighth-note string coordination, and introductory sixteenth-note subdivision.
- Melody: bass–treble coordination after single-string, multi-string, and guided TAB work.
- Early intermediate: E minor pentatonic, C major and A natural minor scales, alternate picking, fingerstyle, triad arpeggio, legato preparation, and combined performance.

Prerequisites are acyclic and every lesson remains reachable from the introductory path. Recommendations still unlock only lessons whose prerequisites are completed. This is curriculum sequencing, not a fabricated assessment of playing skill.

## Musical/content validation

The existing Phase 10 validator verifies stable IDs, standard EADGBE MIDI relationships, model fret limits, chronological timing, no same-string overlap, TAB consistency, right/left-handed finite mapping, lesson/path references, catalog metadata, guitar compatibility, chord events, and offline audio resolution. Phase 13 adds exact scope, uniqueness, path/objective, prerequisite-cycle, historical-ID, and migration regression checks.

## Runtime integration

New lessons automatically appear in Home learning paths, deterministic recommendations, lesson navigation, progress counts, review mapping, backup/import, and achievement logic. New catalog entries automatically appear in search, difficulty/guitar/category filtering, favorites, recents, detail, and Practice deep links. All playback continues through `PracticeTimeline`, existing TAB/3D mapping, and the recorded-first/sample-fallback audio architecture.

## Automated verification

- `npm run typecheck`, `npm run lint`, `npm run test:phase13`, `npm run validate:content`, and the complete `npm run test:phase13:all` chain passed.
- Expo Doctor passed all 21 checks, and `npx expo install --check` reported compatible dependencies.
- A clean non-OneDrive Android export completed with 3,855 modules, 152 assets, and an 8.1 MB Hermes bundle.
- A clean non-OneDrive iOS export completed with 3,772 modules, 148 assets, and a 7.9 MB Hermes bundle.
- Both exports contain the two production guitar GLBs and all 100 recorded practice WAV files.
- The refreshed Graphify index contains 1,195 nodes, 2,808 edges, and 65 communities. Diagnostics found no missing or dangling endpoints, duplicate nodes, or collapsed node IDs; the single reported self-loop is the known `catalog.ts` normalization false positive.

## Validation boundary

Source tests and JavaScript exports can prove contracts, bundling, references, and packaged assets. They do not verify real-device layout, touch feel, GPU rendering, audio latency/timbre, microphone behavior, accessibility services, memory, battery, or thermal performance. Physical Android/iOS behavior remains unverified by explicit user direction.
