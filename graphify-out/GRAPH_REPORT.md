# Graph Report - FretFlow3D  (2026-10-17)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1104 nodes · 2606 edges · 58 communities (49 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 75 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cdc08902`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- practice.tsx
- PracticeTimeline
- fretboardMapping.ts
- progressEngine.test.ts
- package.json
- Android Device Testing
- backup.ts
- wav-analysis.mjs
- Offline Practice Catalog
- dependencies
- scripts
- expo
- contentTooling.test.ts
- GuitarType
- audioAssetManifest.ts
- Microphone Architecture
- progressSchema.ts
- catalog.ts
- Recorded and Fallback Sound Banks
- sampleBankModel.ts
- learningIntelligence.ts
- audioFoundation.test.ts
- PlayerPool
- FretFlow 3D — Codex Handoff
- listeningEngine.test.ts
- sampleBank.ts
- Development Plan
- content/validation.ts
- Listening Mode QA
- useAppStore.ts
- chords.ts
- Phase 9 Learning Intelligence
- compilerOptions
- curriculum.ts
- mapFretboardPosition
- Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships
- Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?
- Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?
- Acoustic Guitar Realistic Details
- GuitarScene
- SceneErrorBoundary
- PHASE9_QA.md
- GuitarScene
- Guided Chord Transitions
- practice/types.ts
- RendererBoundary
- practiceEngine.test.ts
- PlayerPool.ts
- runtimeCompatibility.test.ts
- Phase 11 Native Runtime QA
- practiceSummary.ts
- Phase 10 QA
- filterCatalog
- iOS Device Testing
- FretFlow 3D Architecture Query

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 50 edges
2. `PracticeTimeline` - 35 edges
3. `react-native` - 33 edges
4. `scripts` - 32 edges
5. `GuitarType` - 29 edges
6. `colors` - 29 edges
7. `NoteEvent` - 27 edges
8. `mapFretboardPosition()` - 26 edges
9. `Android Device Testing` - 25 edges
10. `PracticeSession()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `PracticeTimeline` --references--> `Runtime`  [INFERRED]
  src/features/practice/engine/PracticeTimeline.ts → docs/AUDIO_SAMPLE_BANKS.md
- `PracticeTimeline` --references--> `Current readiness`  [INFERRED]
  src/features/practice/engine/PracticeTimeline.ts → docs/IOS_DEVICE_TESTING.md
- `PracticeExercise` --references--> `Structure`  [INFERRED]
  src/features/practice/types.ts → docs/CURRICULUM_ARCHITECTURE.md
- `PracticeTimeline` --references--> `Audio and transitions`  [INFERRED]
  src/features/practice/engine/PracticeTimeline.ts → docs/CHORD_ENGINE.md
- `PracticeTimeline` --references--> `Player and timeline`  [INFERRED]
  src/features/practice/engine/PracticeTimeline.ts → docs/CURRICULUM_ARCHITECTURE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 6 Local Listening Pipeline** — docs_microphone_architecture_expo_pcm_capture_adapter, docs_microphone_architecture_bounded_pcm_processing_pipeline, docs_pitch_detection_yin_pitch_detection_engine, docs_pitch_detection_onset_detection_engine, docs_pitch_detection_timeline_aware_practice_matcher [INFERRED 0.95]
- **Recorded Audio Provenance Runtime and QA** — docs_audio_asset_licensing_production_provenance_gate, docs_audio_sample_banks_processing_and_metadata_audit, docs_audio_sample_banks_runtime_sample_bank, docs_phase8b_audio_qa_recorded_bank_result [INFERRED 0.95]

## Communities (58 total, 9 thin omitted)

### Community 0 - "practice.tsx"
Cohesion: 0.05
Nodes (123): expo-linear-gradient, expo-router, lucide-react-native, react, react-native, NotFoundScreen(), ChordsScreen(), Family (+115 more)

### Community 1 - "PracticeTimeline"
Cohesion: 0.11
Nodes (14): Curriculum Architecture, Player and timeline, Structure, Lesson Progress, Product semantics, Storage, Automated evidence, Deferred physical-device checks (+6 more)

### Community 2 - "fretboardMapping.ts"
Cohesion: 0.07
Nodes (50): 3D and diagrams, Authoritative Chord Contract, Centralized Chord Fretboard Mapping, Chord Engine, Shared Chord Representation for Diagram Audio and 3D, Phase 4 Chord Curriculum Progress and Timeline Findings, Phase 4 Relationship Query, @react-three/fiber (+42 more)

### Community 3 - "progressEngine.test.ts"
Cohesion: 0.15
Nodes (13): getReviewRecommendations(), achievements, assert, duplicate, firstAppend, locked, migrated, ranked (+5 more)

### Community 4 - "package.json"
Cohesion: 0.05
Nodes (42): { defineConfig }, expoConfig, devDependencies, eslint, eslint-config-expo, @expo/ngrok, tsx, @types/react (+34 more)

### Community 5 - "Android Device Testing"
Cohesion: 0.06
Nodes (38): GLTF Clone and Cache Lifecycle, FretFlow 3D Rendering Architecture, GuitarViewport and GuitarScene Ownership, Native Expo GL Rendering, Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle (+30 more)

### Community 6 - "backup.ts"
Cohesion: 0.08
Nodes (29): createProgressBackup(), isRecord(), isStringArray(), knownCatalog, knownExercises, knownFavorites, knownLessons, parseProgressBackup() (+21 more)

### Community 7 - "wav-analysis.mjs"
Cohesion: 0.08
Nodes (24): args, jsonIndex, requestedFiles, sourceRootIndex, output, assets, clamp(), inferRootMidiFromSourcePath() (+16 more)

### Community 8 - "Offline Practice Catalog"
Cohesion: 0.09
Nodes (20): Offline Content Authoring Toolkit, Phase 10 Cross-Domain Content Validator, Five-Path Curriculum, Versioned Progress Persistence, Eligible Active Practice Accounting, Active Elapsed Wall Time, Note Event Contract, Practice Session Completion Summary (+12 more)

### Community 9 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-document-picker (+25 more)

### Community 10 - "scripts"
Cohesion: 0.06
Nodes (32): scripts, android, doctor, ios, lint, start, test:audio-foundation, test:catalog (+24 more)

### Community 11 - "expo"
Cohesion: 0.06
Nodes (30): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, permissions, predictiveBackGestureEnabled (+22 more)

### Community 12 - "contentTooling.test.ts"
Cohesion: 0.10
Nodes (21): originalCatalogItem, originalLesson, originalMelody, originalRhythm, originalScale, exercises, createCatalogMetadata(), createExerciseFromPositions() (+13 more)

### Community 13 - "GuitarType"
Cohesion: 0.19
Nodes (18): CatalogCategory, CatalogFilters, CatalogItem, ExerciseDraft, PositionEvent, tuning, ContentBundle, GuitarSceneProps (+10 more)

### Community 14 - "audioAssetManifest.ts"
Cohesion: 0.12
Nodes (19): AudioAssetKind, audioAssetManifest, audioAssetManifestById, AudioAssetManifestEntry, AudioAssetOrigin, guitarAssets, isProductionAudioAsset(), LicenseVerificationStatus (+11 more)

### Community 15 - "Microphone Architecture"
Cohesion: 0.10
Nodes (14): Learning Data Authorities, Listening Privacy and Lifecycle Boundary, PracticeTimeline Musical Clock Authority, FretFlow 3D Project Instructions, Bounded PCM Processing Pipeline, Capability boundary, Expo PCM Capture Adapter, Lifecycle and privacy (+6 more)

### Community 16 - "progressSchema.ts"
Cohesion: 0.25
Nodes (14): mergeProgressBackup(), achievementIds, deriveDailySummaries(), finiteInRange(), learningGoals, legacySessions(), migrateAppState(), migrateCalibration() (+6 more)

### Community 17 - "catalog.ts"
Cohesion: 0.18
Nodes (14): arpeggio(), beat(), catalogExerciseById, gece, gunbatimi, scale(), strumExercise(), validateCatalog() (+6 more)

### Community 18 - "Recorded and Fallback Sound Banks"
Cohesion: 0.11
Nodes (16): Expo Audio Architecture, Recorded and Fallback Sound Banks, Audio Asset Licensing and Distribution Attribution, Integrated CC0 Recorded Sources, Integrated recordings, Production Audio Provenance and Eligibility Gate, Release policy, Researched but not integrated (+8 more)

### Community 19 - "sampleBankModel.ts"
Cohesion: 0.16
Nodes (15): catalogById, catalogItems, assert, migrated, pool, availableMidiRange(), layerDistance(), MAX_PITCH_SHIFT_SEMITONES (+7 more)

### Community 20 - "learningIntelligence.ts"
Cohesion: 0.18
Nodes (11): appendPracticeSession(), deriveAchievements(), goalPaths, MAX_DAILY_SUMMARIES, MAX_PRACTICE_SESSIONS, MIN_ABANDONED_SESSION_SECONDS, MIN_VALID_SESSION_SECONDS, Recommendation (+3 more)

### Community 21 - "audioFoundation.test.ts"
Cohesion: 0.22
Nodes (7): assert, entries, externalBase, layerPool, manifestIds, notes, pool

### Community 22 - "PlayerPool"
Cohesion: 0.18
Nodes (5): Automated evidence (2026-10-16), Limits and follow-up, Phase 8B Audio QA, Result, PlayerPool

### Community 23 - "FretFlow 3D — Codex Handoff"
Cohesion: 0.12
Nodes (16): Completed Phases, Current Architecture, Current validation boundary, Development Rules, FretFlow 3D — Codex Handoff, How to Continue, Known Technical Risks, Pending Device Testing (+8 more)

### Community 24 - "listeningEngine.test.ts"
Cohesion: 0.05
Nodes (46): Data flow, Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection, Practice matching, expo-audio (+38 more)

### Community 25 - "sampleBank.ts"
Cohesion: 0.30
Nodes (9): metronomeSources, noteAudioSources, GuitarSampleZone, ResolvedGuitarSample, resolveGuitarSample(), sampleBank, gainDbToLinear(), ResolvedSampleDescriptor (+1 more)

### Community 26 - "Development Plan"
Cohesion: 0.15
Nodes (13): Phase 10 — content tooling, accessibility, and product hardening implemented, Phase 11 — native runtime stabilization and device readiness implemented, Phase 1 — complete, Phase 2 — implemented, Phase 3 — implemented, Phase 4 — implemented, Phase 9 — personalized learning and progress implemented, Development Plan (+5 more)

### Community 27 - "content/validation.ts"
Cohesion: 0.38
Nodes (10): add(), assertValidContent(), collectExerciseIssues(), ContentValidationCode, ContentValidationIssue, findDependencyCycles(), STANDARD_TUNING, validateContentBundle() (+2 more)

### Community 28 - "Listening Mode QA"
Cohesion: 0.20
Nodes (9): Deterministic Listening Source Verification, Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Practice Listening Checklist, Studio Tuner Checklist (+1 more)

### Community 29 - "useAppStore.ts"
Cohesion: 0.34
Nodes (13): GraphicsQuality, ProgressBackup, achievementCopy, AchievementRecord, DailyPracticeSummary, LearningGoal, learningGoalLabels, PracticeSessionInput (+5 more)

### Community 30 - "chords.ts"
Cohesion: 0.19
Nodes (17): Audio and transitions, Authoritative contract, createRhythmExercise(), validateChordStrums(), getChord(), getChordMidi(), getSoundingStrings(), STANDARD_TUNING_MIDI (+9 more)

### Community 31 - "Phase 9 Learning Intelligence"
Cohesion: 0.25
Nodes (7): Lesson Prerequisite Graph, Deterministic personalization, Phase 9 Learning Intelligence, Practice accounting, Progress, review, and achievements, Validation boundary, Phase 9 Quality Assurance

### Community 32 - "compilerOptions"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 33 - "curriculum.ts"
Cohesion: 0.33
Nodes (7): lesson(), steps(), transitionExercise(), validateCurriculum(), OPEN_STRING_MIDI, validateExercise(), validateNoteEvent()

### Community 34 - "mapFretboardPosition"
Cohesion: 0.29
Nodes (7): Equal-Temperament Fret Mapping, mapFretboardPosition, Model-Space Calibration, Standard Guitar String Numbering, mapFretboardPosition, Musical Time, Time-Derived Note Animation Phases

### Community 35 - "Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 36 - "Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 37 - "Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?, Source Nodes

### Community 38 - "Acoustic Guitar Realistic Details"
Cohesion: 0.67
Nodes (4): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models

### Community 39 - "GuitarScene"
Cohesion: 0.25
Nodes (7): Capability table, Crash diagnosis and fix, Expo Go Compatibility, Supported runtime matrix, Runtime and lifecycle review, Source audit results, GuitarScene()

### Community 46 - "practice/types.ts"
Cohesion: 0.33
Nodes (9): TabStripProps, getMetronomeBeatsCrossed(), getMetronomeBeatsForTimelineStep(), COUNTDOWN_MS, Options, NoteEvent, PlaybackSpeed, TimelineSnapshot (+1 more)

### Community 48 - "practiceEngine.test.ts"
Cohesion: 0.09
Nodes (22): guitarCalibrations, guitarModels, assert, migrated, simultaneous, syncedTab, tab, tick (+14 more)

### Community 49 - "PlayerPool.ts"
Cohesion: 0.40
Nodes (4): PlayerPoolEntry, PlayerPoolPolicy, PlayerSlot, RemovablePlayer

### Community 50 - "runtimeCompatibility.test.ts"
Cohesion: 0.13
Nodes (13): config, { getDefaultConfig }, expo, ParsedRouteId, parseRouteId(), RouteParam, runtimeCapabilities, capabilityPolicy() (+5 more)

### Community 51 - "Phase 11 Native Runtime QA"
Cohesion: 0.17
Nodes (10): Classification, Dependency Security Review, Build record, Crash evidence, Device QA matrix, Evidence levels, Automated gate, Native configuration (+2 more)

### Community 52 - "practiceSummary.ts"
Cohesion: 0.40
Nodes (5): RecommendationContext, buildPracticeSessionSummary(), formatListeningEvidence(), PracticeSessionSummary, ListeningEvidence

### Community 53 - "Phase 10 QA"
Cohesion: 0.50
Nodes (4): Dependency audit — 2026-10-17, Implemented scope, Phase 10 QA, Validation boundary

### Community 55 - "iOS Device Testing"
Cohesion: 0.40
Nodes (4): Account and signing boundary, Current readiness, iOS Device Testing, Physical iPhone matrix

### Community 62 - "FretFlow 3D Architecture Query"
Cohesion: 0.67
Nodes (3): FretFlow 3D Architecture Query, expo-router, useAppStore

## Knowledge Gaps
- **78 isolated node(s):** `expo/tsconfig.base`, `expo-asset`, `expo-constants`, `expo-dev-client`, `expo-font` (+73 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 530 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PracticeTimeline` connect `PracticeTimeline` to `progressEngine.test.ts`, `GuitarScene`, `Offline Practice Catalog`, `practice/types.ts`, `practiceEngine.test.ts`, `Recorded and Fallback Sound Banks`, `iOS Device Testing`, `listeningEngine.test.ts`, `chords.ts`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `expo/tsconfig.base`, `expo-asset`, `expo-constants` to the rest of the system?**
  _78 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `practice.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05039308176100629 - nodes in this community are weakly interconnected._
- **Why does `Phase 11 Native Runtime QA` connect `Phase 11 Native Runtime QA` to `Android Device Testing`, `GuitarScene`, `FretFlow 3D — Codex Handoff`, `iOS Device Testing`, `Development Plan`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `PracticeTimeline` be split into smaller, more focused modules?**
  _Cohesion score 0.10695187165775401 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._