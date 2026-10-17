# Graph Report - FretFlow3D  (2026-10-17)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1168 nodes · 2751 edges · 66 communities (58 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 77 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b8156489`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- practice.tsx
- PracticeTimeline
- fretboardMapping.ts
- Android Device Testing
- wav-analysis.mjs
- Phase 12 UX QA
- scripts
- dependencies
- backup.ts
- expo
- catalog.ts
- package.json
- useAppStore.ts
- GuitarViewport.tsx
- PracticeTimeline
- listeningEngine.test.ts
- Microphone Architecture
- Recorded and Fallback Sound Banks
- progressEngine.test.ts
- runtimeCompatibility.test.ts
- audioAssetManifest.ts
- FretFlow 3D — Codex Handoff
- contentTooling.test.ts
- listening/types.ts
- sampleBankModel.ts
- chords.ts
- curriculum.ts
- learningEngine.test.ts
- progressSchema.ts
- model.ts
- authoring.ts
- Development Plan
- PlayerPool
- ListeningSessionController
- Phase 11 Native Runtime QA
- content/validation.ts
- ListeningSessionController.ts
- sampleBank.ts
- Listening Mode QA
- compilerOptions
- audioFoundation.test.ts
- Phase 9 Learning Intelligence
- useListeningSession.ts
- FakeAdapter
- mapFretboardPosition
- devDependencies
- recordedBank.test.ts
- Pitch Detection
- app/_layout.tsx
- Expo Go Compatibility
- iOS Device Testing
- eslint.config.js
- Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships
- Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?
- Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?
- RendererBoundary
- PlayerPool.ts
- Acoustic Guitar Realistic Details
- Phase 10 QA
- FretFlow 3D Architecture Query
- PHASE9_QA.md
- GuitarScene
- Guided Chord Transitions

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 55 edges
2. `PracticeTimeline` - 35 edges
3. `react-native` - 34 edges
4. `scripts` - 34 edges
5. `useAppStore` - 32 edges
6. `GuitarType` - 30 edges
7. `colors` - 30 edges
8. `NoteEvent` - 27 edges
9. `mapFretboardPosition()` - 26 edges
10. `Android Device Testing` - 25 edges

## Surprising Connections (you probably didn't know these)
- `Runtime` --references--> `PracticeTimeline`  [INFERRED]
  docs/AUDIO_SAMPLE_BANKS.md → src/features/practice/engine/PracticeTimeline.ts
- `Current readiness` --references--> `PracticeTimeline`  [INFERRED]
  docs/IOS_DEVICE_TESTING.md → src/features/practice/engine/PracticeTimeline.ts
- `Onset detection` --references--> `OnsetDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/onsetDetection.ts
- `Structure` --references--> `PracticeExercise`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/types.ts
- `Algorithm` --references--> `PitchDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/pitchDetection.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 12 Onboarding State Flow** — docs_phase12_ux_qa_resumable_six_step_onboarding, docs_onboarding_architecture_protected_onboarding_route_gate, docs_onboarding_architecture_schema_v7_onboarding_migration, docs_onboarding_architecture_reuse_persisted_preference_authorities [INFERRED 0.95]
- **Phase 6 Local Listening Pipeline** — docs_microphone_architecture_expo_pcm_capture_adapter, docs_microphone_architecture_bounded_pcm_processing_pipeline, docs_pitch_detection_yin_pitch_detection_engine, docs_pitch_detection_onset_detection_engine, docs_pitch_detection_timeline_aware_practice_matcher [INFERRED 0.95]
- **Recorded Audio Provenance Runtime and QA** — docs_audio_asset_licensing_production_provenance_gate, docs_audio_sample_banks_processing_and_metadata_audit, docs_audio_sample_banks_runtime_sample_bank, docs_phase8b_audio_qa_recorded_bank_result [INFERRED 0.95]

## Communities (66 total, 8 thin omitted)

### Community 0 - "practice.tsx"
Cohesion: 0.05
Nodes (123): expo-linear-gradient, expo-router, lucide-react-native, react, react-native, NotFoundScreen(), ChoiceChips(), ChoiceStep() (+115 more)

### Community 1 - "PracticeTimeline"
Cohesion: 0.05
Nodes (45): Curriculum Architecture, Player and timeline, Structure, Lesson Progress, Product semantics, Storage, Automated evidence, Deferred physical-device checks (+37 more)

### Community 2 - "fretboardMapping.ts"
Cohesion: 0.07
Nodes (42): 3D and diagrams, Audio and transitions, Authoritative Chord Contract, Authoritative contract, Centralized Chord Fretboard Mapping, Chord Engine, Shared Chord Representation for Diagram Audio and 3D, Phase 4 Chord Curriculum Progress and Timeline Findings (+34 more)

### Community 3 - "Android Device Testing"
Cohesion: 0.06
Nodes (39): GLTF Clone and Cache Lifecycle, FretFlow 3D Rendering Architecture, GuitarViewport and GuitarScene Ownership, Native Expo GL Rendering, Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle (+31 more)

### Community 4 - "wav-analysis.mjs"
Cohesion: 0.08
Nodes (25): args, jsonIndex, requestedFiles, sourceRootIndex, output, assets, clamp(), inferRootMidiFromSourcePath() (+17 more)

### Community 5 - "Phase 12 UX QA"
Cohesion: 0.06
Nodes (24): Extension rules, Onboarding Architecture, Protected Onboarding Route Gate, Route and gate, Schema v7 Onboarding Migration, State authority, Automated evidence, Implemented journey (+16 more)

### Community 6 - "scripts"
Cohesion: 0.06
Nodes (34): scripts, android, doctor, ios, lint, start, test:audio-foundation, test:catalog (+26 more)

### Community 7 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-document-picker (+25 more)

### Community 8 - "backup.ts"
Cohesion: 0.08
Nodes (30): createProgressBackup(), isRecord(), isStringArray(), knownCatalog, knownExercises, knownFavorites, knownLessons, mergeProgressBackup() (+22 more)

### Community 9 - "expo"
Cohesion: 0.06
Nodes (30): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, permissions, predictiveBackGestureEnabled (+22 more)

### Community 10 - "catalog.ts"
Cohesion: 0.11
Nodes (24): Offline Practice Catalog, Offline storage decision, arpeggio(), beat(), catalogExerciseById, filterCatalog(), gece, gunbatimi (+16 more)

### Community 11 - "package.json"
Cohesion: 0.07
Nodes (27): main, name, private, version, expo-asset, expo-blur, expo-constants, expo-dev-client (+19 more)

### Community 12 - "useAppStore.ts"
Cohesion: 0.16
Nodes (25): CalibrationSettings, ProgressBackup, appendPracticeSession(), deriveAchievements(), goalPaths, MAX_DAILY_SUMMARIES, MAX_PRACTICE_SESSIONS, MIN_ABANDONED_SESSION_SECONDS (+17 more)

### Community 13 - "GuitarViewport.tsx"
Cohesion: 0.22
Nodes (16): describeGuitarViewport(), useReduceMotion(), GuitarSceneProps, GuitarViewportProps, MathUtilsClamp(), styles, touchDistance(), guitarCalibrations (+8 more)

### Community 14 - "PracticeTimeline"
Cohesion: 0.10
Nodes (18): Offline Content Authoring Toolkit, Phase 10 Cross-Domain Content Validator, Five-Path Curriculum, Versioned Progress Persistence, Eligible Active Practice Accounting, Active Elapsed Wall Time, Note Event Contract, Practice Session Completion Summary (+10 more)

### Community 15 - "listeningEngine.test.ts"
Cohesion: 0.11
Nodes (15): assert, calibration, detector, harmonicHeavy, int16, matcher, migrated, noise (+7 more)

### Community 16 - "Microphone Architecture"
Cohesion: 0.10
Nodes (14): Learning Data Authorities, Listening Privacy and Lifecycle Boundary, PracticeTimeline Musical Clock Authority, FretFlow 3D Project Instructions, Bounded PCM Processing Pipeline, Capability boundary, Expo PCM Capture Adapter, Lifecycle and privacy (+6 more)

### Community 17 - "Recorded and Fallback Sound Banks"
Cohesion: 0.11
Nodes (16): Expo Audio Architecture, Recorded and Fallback Sound Banks, Audio Asset Licensing and Distribution Attribution, Integrated CC0 Recorded Sources, Integrated recordings, Production Audio Provenance and Eligibility Gate, Release policy, Researched but not integrated (+8 more)

### Community 18 - "progressEngine.test.ts"
Cohesion: 0.12
Nodes (17): getReviewRecommendations(), buildPracticeSessionSummary(), formatListeningEvidence(), PracticeSessionSummary, achievements, assert, duplicate, firstAppend (+9 more)

### Community 19 - "runtimeCompatibility.test.ts"
Cohesion: 0.13
Nodes (13): config, { getDefaultConfig }, expo, ParsedRouteId, parseRouteId(), RouteParam, runtimeCapabilities, capabilityPolicy() (+5 more)

### Community 20 - "audioAssetManifest.ts"
Cohesion: 0.16
Nodes (14): AudioAssetKind, audioAssetManifestById, AudioAssetManifestEntry, AudioAssetOrigin, guitarAssets, isProductionAudioAsset(), LicenseVerificationStatus, originalMetadata (+6 more)

### Community 21 - "FretFlow 3D — Codex Handoff"
Cohesion: 0.12
Nodes (16): Completed Phases, Current Architecture, Current validation boundary, Development Rules, FretFlow 3D — Codex Handoff, How to Continue, Known Technical Risks, Pending Device Testing (+8 more)

### Community 22 - "contentTooling.test.ts"
Cohesion: 0.17
Nodes (13): exercises, assert, exercises, invalid, invalidIssues, lesson, melody, metadata (+5 more)

### Community 23 - "listening/types.ts"
Cohesion: 0.19
Nodes (10): Practice matching, Props, ListeningPracticeMatcher, ListeningSessionState, ListeningSessionStatus, ListeningUpdate, MatchContext, PcmEncoding (+2 more)

### Community 24 - "sampleBankModel.ts"
Cohesion: 0.19
Nodes (13): catalogById, catalogItems, assert, migrated, pool, availableMidiRange(), layerDistance(), MAX_PITCH_SHIFT_SEMITONES (+5 more)

### Community 25 - "chords.ts"
Cohesion: 0.28
Nodes (12): createRhythmExercise(), midiToTurkishNoteName(), getChord(), getChordMidi(), getChordPitchNames(), getSoundingStrings(), STANDARD_TUNING_MIDI, validateChord() (+4 more)

### Community 26 - "curriculum.ts"
Cohesion: 0.24
Nodes (12): ContentBundle, lesson(), steps(), transitionExercise(), validateCurriculum(), LearningPath, Lesson, LessonInteraction (+4 more)

### Community 27 - "learningEngine.test.ts"
Cohesion: 0.17
Nodes (12): assert, migrated, simultaneous, syncedTab, tab, tick, timeline, ChordTransition (+4 more)

### Community 28 - "progressSchema.ts"
Cohesion: 0.25
Nodes (14): DEFAULT_CALIBRATION, achievementIds, deriveDailySummaries(), finiteInRange(), learningGoals, legacySessions(), migrateAppState(), migrateCalibration() (+6 more)

### Community 29 - "model.ts"
Cohesion: 0.17
Nodes (13): clampOnboardingStep(), completionPatch(), DAILY_GOAL_OPTIONS, ONBOARDING_LAST_STEP, ONBOARDING_STEP_COUNT, onboardingLearningGoals, skipPatch(), assert (+5 more)

### Community 30 - "authoring.ts"
Cohesion: 0.18
Nodes (12): originalCatalogItem, originalLesson, originalMelody, originalRhythm, originalScale, createCatalogMetadata(), createExerciseFromPositions(), createStructuredLesson() (+4 more)

### Community 31 - "Development Plan"
Cohesion: 0.15
Nodes (13): Phase 10 — content tooling, accessibility, and product hardening implemented, Phase 11 — native runtime stabilization and device readiness implemented, Phase 1 — complete, Phase 2 — implemented, Phase 3 — implemented, Phase 4 — implemented, Phase 9 — personalized learning and progress implemented, Development Plan (+5 more)

### Community 32 - "PlayerPool"
Cohesion: 0.17
Nodes (6): Runtime and lifecycle review, Automated evidence (2026-10-16), Limits and follow-up, Phase 8B Audio QA, Result, PlayerPool

### Community 34 - "Phase 11 Native Runtime QA"
Cohesion: 0.17
Nodes (10): Classification, Dependency Security Review, Build record, Crash evidence, Device QA matrix, Evidence levels, Automated gate, Native configuration (+2 more)

### Community 35 - "content/validation.ts"
Cohesion: 0.36
Nodes (11): add(), assertValidContent(), collectExerciseIssues(), ContentValidationCode, ContentValidationIssue, findDependencyCycles(), STANDARD_TUNING, validateChordStrums() (+3 more)

### Community 36 - "ListeningSessionController.ts"
Cohesion: 0.30
Nodes (4): initialState, calculateRms(), PcmNormalizer, PitchDetectionEngine

### Community 37 - "sampleBank.ts"
Cohesion: 0.30
Nodes (9): metronomeSources, noteAudioSources, GuitarSampleZone, ResolvedGuitarSample, resolveGuitarSample(), sampleBank, gainDbToLinear(), ResolvedSampleDescriptor (+1 more)

### Community 38 - "Listening Mode QA"
Cohesion: 0.20
Nodes (9): Deterministic Listening Source Verification, Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Practice Listening Checklist, Studio Tuner Checklist (+1 more)

### Community 39 - "compilerOptions"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 40 - "audioFoundation.test.ts"
Cohesion: 0.22
Nodes (7): assert, entries, externalBase, layerPool, manifestIds, notes, pool

### Community 41 - "Phase 9 Learning Intelligence"
Cohesion: 0.25
Nodes (7): Lesson Prerequisite Graph, Deterministic personalization, Phase 9 Learning Intelligence, Practice accounting, Progress, review, and achievements, Validation boundary, Phase 9 Quality Assurance

### Community 42 - "useListeningSession.ts"
Cohesion: 0.29
Nodes (5): Data flow, expo-audio, MicrophonePermissionState, useExpoMicrophoneInput(), idleState

### Community 43 - "FakeAdapter"
Cohesion: 0.36
Nodes (3): controllerTests(), FakeAdapter, AudioInputBuffer

### Community 44 - "mapFretboardPosition"
Cohesion: 0.29
Nodes (7): Equal-Temperament Fret Mapping, mapFretboardPosition, Model-Space Calibration, Standard Guitar String Numbering, mapFretboardPosition, Musical Time, Time-Derived Note Animation Phases

### Community 45 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, eslint, eslint-config-expo, @expo/ngrok, tsx, @types/react, typescript

### Community 46 - "recordedBank.test.ts"
Cohesion: 0.29
Nodes (5): audioAssetManifest, combined, recorded, zones, synthesizedFallbackZones

### Community 47 - "Pitch Detection"
Cohesion: 0.33
Nodes (5): Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection

### Community 48 - "app/_layout.tsx"
Cohesion: 0.33
Nodes (5): @expo-google-fonts/manrope, @expo-google-fonts/plus-jakarta-sans, expo-status-bar, react-native-safe-area-context, RootLayout()

### Community 49 - "Expo Go Compatibility"
Cohesion: 0.40
Nodes (4): Capability table, Crash diagnosis and fix, Expo Go Compatibility, Supported runtime matrix

### Community 50 - "iOS Device Testing"
Cohesion: 0.40
Nodes (4): Account and signing boundary, Current readiness, iOS Device Testing, Physical iPhone matrix

### Community 51 - "eslint.config.js"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 52 - "Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 53 - "Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 54 - "Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?, Source Nodes

### Community 56 - "PlayerPool.ts"
Cohesion: 0.40
Nodes (4): PlayerPoolEntry, PlayerPoolPolicy, PlayerSlot, RemovablePlayer

### Community 57 - "Acoustic Guitar Realistic Details"
Cohesion: 0.67
Nodes (4): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models

### Community 58 - "Phase 10 QA"
Cohesion: 0.50
Nodes (4): Dependency audit — 2026-10-17, Implemented scope, Phase 10 QA, Validation boundary

### Community 60 - "FretFlow 3D Architecture Query"
Cohesion: 0.67
Nodes (3): FretFlow 3D Architecture Query, expo-router, useAppStore

## Knowledge Gaps
- **80 isolated node(s):** `expo-asset`, `expo-constants`, `expo-dev-client`, `expo-font`, `expo-gl` (+75 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 560 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PracticeTimeline` connect `PracticeTimeline` to `PlayerPool`, `fretboardMapping.ts`, `Android Device Testing`, `catalog.ts`, `Recorded and Fallback Sound Banks`, `iOS Device Testing`, `progressEngine.test.ts`, `listening/types.ts`, `learningEngine.test.ts`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Are the 10 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `expo-asset`, `expo-constants`, `expo-dev-client` to the rest of the system?**
  _80 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `practice.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.051429026351405144 - nodes in this community are weakly interconnected._
- **Why does `Phase 11 Native Runtime QA` connect `Phase 11 Native Runtime QA` to `PlayerPool`, `Android Device Testing`, `Expo Go Compatibility`, `iOS Device Testing`, `FretFlow 3D — Codex Handoff`, `Development Plan`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `PracticeTimeline` be split into smaller, more focused modules?**
  _Cohesion score 0.05352112676056338 - nodes in this community are weakly interconnected._
- **Why does `Runtime and lifecycle review` connect `PlayerPool` to `PracticeTimeline`, `Phase 11 Native Runtime QA`, `fretboardMapping.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._