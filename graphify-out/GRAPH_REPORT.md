# Graph Report - FretFlow3D  (2026-10-17)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1195 nodes · 2808 edges · 65 communities (56 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 78 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `348623f6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- GuitarViewport.tsx
- sampleBank.ts
- package.json
- wav-analysis.mjs
- Android Device Testing
- tokens.ts
- Phase 12 UX QA
- scripts
- AppText
- catalog.ts
- dependencies
- practice.tsx
- expo
- learningEngine.test.ts
- learningIntelligence.ts
- Offline Practice Catalog
- onboarding.tsx
- listeningEngine.test.ts
- contentTooling.test.ts
- useAppStore.ts
- Microphone Architecture
- authoring.ts
- Recorded and Fallback Sound Banks
- ListeningSessionController.ts
- Phase 13 Curriculum QA
- runtimeCompatibility.test.ts
- content/validation.ts
- PracticeTimeline
- backup.ts
- FretFlow 3D — Codex Handoff
- model.ts
- Pitch Detection
- listening/types.ts
- ListeningSessionController
- practice/types.ts
- progressBackup.test.ts
- Development Plan
- Phase 11 Native Runtime QA
- Listening Mode QA
- chords.tsx
- studio.tsx
- curriculum.ts
- migrateAppState
- Chord Engine
- InvalidRouteState.tsx
- compilerOptions
- Phase 9 Learning Intelligence
- GuitarScene
- mapFretboardPosition
- iOS Device Testing
- Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships
- Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?
- Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?
- SceneErrorBoundary
- Curriculum Architecture
- Acoustic Guitar Realistic Details
- Lesson Progress
- Phase 10 QA
- FretFlow 3D Architecture Query
- PHASE9_QA.md
- GuitarScene
- Guided Chord Transitions

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 55 edges
2. `PracticeTimeline` - 36 edges
3. `scripts` - 36 edges
4. `react-native` - 34 edges
5. `useAppStore` - 32 edges
6. `GuitarType` - 30 edges
7. `colors` - 30 edges
8. `NoteEvent` - 27 edges
9. `mapFretboardPosition()` - 26 edges
10. `Android Device Testing` - 25 edges

## Surprising Connections (you probably didn't know these)
- `Onset detection` --references--> `OnsetDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/onsetDetection.ts
- `Algorithm` --references--> `PitchDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/pitchDetection.ts
- `Structure` --references--> `PracticeExercise`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/types.ts
- `Runtime` --references--> `PracticeTimeline`  [INFERRED]
  docs/AUDIO_SAMPLE_BANKS.md → src/features/practice/engine/PracticeTimeline.ts
- `Player and timeline` --references--> `PracticeTimeline`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/engine/PracticeTimeline.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 12 Onboarding State Flow** — docs_phase12_ux_qa_resumable_six_step_onboarding, docs_onboarding_architecture_protected_onboarding_route_gate, docs_onboarding_architecture_schema_v7_onboarding_migration, docs_onboarding_architecture_reuse_persisted_preference_authorities [INFERRED 0.95]
- **Phase 6 Local Listening Pipeline** — docs_microphone_architecture_expo_pcm_capture_adapter, docs_microphone_architecture_bounded_pcm_processing_pipeline, docs_pitch_detection_yin_pitch_detection_engine, docs_pitch_detection_onset_detection_engine, docs_pitch_detection_timeline_aware_practice_matcher [INFERRED 0.95]
- **Recorded Audio Provenance Runtime and QA** — docs_audio_asset_licensing_production_provenance_gate, docs_audio_sample_banks_processing_and_metadata_audit, docs_audio_sample_banks_runtime_sample_bank, docs_phase8b_audio_qa_recorded_bank_result [INFERRED 0.95]

## Communities (65 total, 9 thin omitted)

### Community 0 - "GuitarViewport.tsx"
Cohesion: 0.05
Nodes (68): @react-three/fiber, three, describeGuitarViewport(), getCameraPreset(), ChordMarkers(), FingerDigit(), MutedMark(), segments (+60 more)

### Community 1 - "sampleBank.ts"
Cohesion: 0.05
Nodes (51): Automated evidence (2026-10-16), Limits and follow-up, Phase 8B Audio QA, Result, assert, migrated, pool, AudioAssetKind (+43 more)

### Community 2 - "package.json"
Cohesion: 0.05
Nodes (42): { defineConfig }, expoConfig, devDependencies, eslint, eslint-config-expo, @expo/ngrok, tsx, @types/react (+34 more)

### Community 3 - "wav-analysis.mjs"
Cohesion: 0.07
Nodes (27): args, jsonIndex, requestedFiles, sourceRootIndex, output, assets, clamp(), inferRootMidiFromSourcePath() (+19 more)

### Community 4 - "Android Device Testing"
Cohesion: 0.06
Nodes (38): GLTF Clone and Cache Lifecycle, FretFlow 3D Rendering Architecture, GuitarViewport and GuitarScene Ownership, Native Expo GL Rendering, Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle (+30 more)

### Community 5 - "tokens.ts"
Cohesion: 0.13
Nodes (29): expo-linear-gradient, react-native, react-native-safe-area-context, shortcuts, styles, catalogIds, styles, BottomNavProps (+21 more)

### Community 6 - "Phase 12 UX QA"
Cohesion: 0.06
Nodes (24): Extension rules, Onboarding Architecture, Protected Onboarding Route Gate, Route and gate, Schema v7 Onboarding Migration, State authority, Automated evidence, Implemented journey (+16 more)

### Community 7 - "scripts"
Cohesion: 0.06
Nodes (36): scripts, android, doctor, ios, lint, start, test:audio-foundation, test:catalog (+28 more)

### Community 8 - "AppText"
Cohesion: 0.11
Nodes (24): lucide-react-native, SettingsScreen(), SettingsSection(), styles, categories, CategoryFilter, DifficultyFilter, GuitarFilter (+16 more)

### Community 9 - "catalog.ts"
Cohesion: 0.10
Nodes (28): arpeggio(), beat(), catalogById, catalogExerciseById, filterCatalog(), gece, gunbatimi, legacyCatalogItems (+20 more)

### Community 10 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-document-picker (+25 more)

### Community 11 - "practice.tsx"
Cohesion: 0.12
Nodes (30): LessonContent(), lessonIds, LessonScreen(), styles, tiers, ViewMode, allPracticeExercises, formatTime() (+22 more)

### Community 12 - "expo"
Cohesion: 0.06
Nodes (30): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, permissions, predictiveBackGestureEnabled (+22 more)

### Community 13 - "learningEngine.test.ts"
Cohesion: 0.12
Nodes (25): Audio and transitions, createRhythmExercise(), midiToTurkishNoteName(), getChord(), getChordMidi(), getChordPitchNames(), getSoundingStrings(), STANDARD_TUNING_MIDI (+17 more)

### Community 14 - "learningIntelligence.ts"
Cohesion: 0.09
Nodes (25): appendPracticeSession(), deriveAchievements(), getProgressStats(), goalPaths, legacyPathCompletions, MAX_DAILY_SUMMARIES, MAX_PRACTICE_SESSIONS, MIN_ABANDONED_SESSION_SECONDS (+17 more)

### Community 15 - "Offline Practice Catalog"
Cohesion: 0.09
Nodes (20): Offline Content Authoring Toolkit, Phase 10 Cross-Domain Content Validator, Five-Path Curriculum, Versioned Progress Persistence, Eligible Active Practice Accounting, Active Elapsed Wall Time, Note Event Contract, Practice Session Completion Summary (+12 more)

### Community 16 - "onboarding.tsx"
Cohesion: 0.16
Nodes (23): ChoiceChips(), ChoiceStep(), Intro(), MicrophoneIntro(), OnboardingScreen(), styles, HomeScreen(), formatDuration() (+15 more)

### Community 17 - "listeningEngine.test.ts"
Cohesion: 0.10
Nodes (16): assert, calibration, controllerTests(), detector, FakeAdapter, harmonicHeavy, int16, matcher (+8 more)

### Community 18 - "contentTooling.test.ts"
Cohesion: 0.15
Nodes (18): exercises, catalogItems, assert, exercises, invalid, invalidIssues, lesson, melody (+10 more)

### Community 19 - "useAppStore.ts"
Cohesion: 0.24
Nodes (19): CalibrationSettings, DEFAULT_CALIBRATION, RecommendationContext, achievementCopy, AchievementId, AchievementRecord, DailyPracticeSummary, LearningGoal (+11 more)

### Community 20 - "Microphone Architecture"
Cohesion: 0.10
Nodes (14): Learning Data Authorities, Listening Privacy and Lifecycle Boundary, PracticeTimeline Musical Clock Authority, FretFlow 3D Project Instructions, Bounded PCM Processing Pipeline, Capability boundary, Expo PCM Capture Adapter, Lifecycle and privacy (+6 more)

### Community 21 - "authoring.ts"
Cohesion: 0.14
Nodes (17): originalCatalogItem, originalLesson, originalMelody, originalRhythm, originalScale, createCatalogMetadata(), createExerciseFromPositions(), createStructuredLesson() (+9 more)

### Community 22 - "Recorded and Fallback Sound Banks"
Cohesion: 0.11
Nodes (16): Expo Audio Architecture, Recorded and Fallback Sound Banks, Audio Asset Licensing and Distribution Attribution, Integrated CC0 Recorded Sources, Integrated recordings, Production Audio Provenance and Eligibility Gate, Release policy, Researched but not integrated (+8 more)

### Community 23 - "ListeningSessionController.ts"
Cohesion: 0.21
Nodes (7): Data flow, initialState, OnsetDetectionEngine, calculateRms(), PcmNormalizer, PitchDetectionEngine, PitchObservation

### Community 24 - "Phase 13 Curriculum QA"
Cohesion: 0.10
Nodes (14): Existing Runtime Integration, Musical/content validation, Pedagogical progression, Phase 13 Curriculum Expansion, Phase 13 Curriculum QA, Runtime integration, Scope and result, Validation boundary (+6 more)

### Community 25 - "runtimeCompatibility.test.ts"
Cohesion: 0.13
Nodes (13): config, { getDefaultConfig }, expo, ParsedRouteId, parseRouteId(), RouteParam, runtimeCapabilities, capabilityPolicy() (+5 more)

### Community 26 - "content/validation.ts"
Cohesion: 0.25
Nodes (16): CatalogItem, add(), assertValidContent(), collectExerciseIssues(), ContentBundle, ContentValidationCode, ContentValidationIssue, findDependencyCycles() (+8 more)

### Community 28 - "backup.ts"
Cohesion: 0.15
Nodes (15): isRecord(), isStringArray(), knownCatalog, knownExercises, knownFavorites, knownLessons, parseProgressBackup(), PROGRESS_BACKUP_SOURCE (+7 more)

### Community 29 - "FretFlow 3D — Codex Handoff"
Cohesion: 0.12
Nodes (16): Completed Phases, Current Architecture, Current validation boundary, Development Rules, FretFlow 3D — Codex Handoff, How to Continue, Known Technical Risks, Pending Device Testing (+8 more)

### Community 30 - "model.ts"
Cohesion: 0.17
Nodes (13): clampOnboardingStep(), completionPatch(), DAILY_GOAL_OPTIONS, ONBOARDING_LAST_STEP, ONBOARDING_STEP_COUNT, onboardingLearningGoals, skipPatch(), assert (+5 more)

### Community 31 - "Pitch Detection"
Cohesion: 0.16
Nodes (10): Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection, Practice matching, Props, ListeningPracticeMatcher (+2 more)

### Community 32 - "listening/types.ts"
Cohesion: 0.21
Nodes (10): expo-audio, ListeningSessionState, ListeningSessionStatus, ListeningUpdate, MicrophonePermissionState, PcmEncoding, PracticeFeedbackKind, useExpoMicrophoneInput() (+2 more)

### Community 34 - "practice/types.ts"
Cohesion: 0.30
Nodes (9): TabStripProps, getMetronomeBeatsCrossed(), getMetronomeBeatsForTimelineStep(), COUNTDOWN_MS, Options, NoteEvent, PlaybackSpeed, TimelineSnapshot (+1 more)

### Community 35 - "progressBackup.test.ts"
Cohesion: 0.14
Nodes (13): assert, backup, before, json, merged, migrationFixtures, preview, selected (+5 more)

### Community 36 - "Development Plan"
Cohesion: 0.15
Nodes (13): Phase 10 — content tooling, accessibility, and product hardening implemented, Phase 11 — native runtime stabilization and device readiness implemented, Phase 1 — complete, Phase 2 — implemented, Phase 3 — implemented, Phase 4 — implemented, Phase 9 — personalized learning and progress implemented, Development Plan (+5 more)

### Community 37 - "Phase 11 Native Runtime QA"
Cohesion: 0.17
Nodes (10): Classification, Dependency Security Review, Build record, Crash evidence, Device QA matrix, Evidence levels, Automated gate, Native configuration (+2 more)

### Community 38 - "Listening Mode QA"
Cohesion: 0.20
Nodes (9): Deterministic Listening Source Verification, Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Practice Listening Checklist, Studio Tuner Checklist (+1 more)

### Community 39 - "chords.tsx"
Cohesion: 0.24
Nodes (8): react, ChordsScreen(), Family, styles, ChordDiagram(), styles, ScreenProps, styles

### Community 40 - "studio.tsx"
Cohesion: 0.29
Nodes (8): actions, standardTuningMidi, StudioScreen(), styles, GlassCard(), ListeningCard(), Step(), styles

### Community 41 - "curriculum.ts"
Cohesion: 0.29
Nodes (8): lesson(), steps(), transitionExercise(), validateCurriculum(), LessonInteraction, OPEN_STRING_MIDI, validateExercise(), validateNoteEvent()

### Community 42 - "migrateAppState"
Cohesion: 0.29
Nodes (10): mergeProgressBackup(), deriveDailySummaries(), finiteInRange(), legacySessions(), migrateAppState(), migrateCalibration(), migrateGuidedPractice(), migrateSession() (+2 more)

### Community 43 - "Chord Engine"
Cohesion: 0.22
Nodes (8): 3D and diagrams, Authoritative Chord Contract, Authoritative contract, Centralized Chord Fretboard Mapping, Chord Engine, Shared Chord Representation for Diagram Audio and 3D, Phase 4 Chord Curriculum Progress and Timeline Findings, Phase 4 Relationship Query

### Community 44 - "InvalidRouteState.tsx"
Cohesion: 0.31
Nodes (6): expo-router, NotFoundScreen(), TabsLayout(), BottomNav(), InvalidRouteState(), styles

### Community 45 - "compilerOptions"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 46 - "Phase 9 Learning Intelligence"
Cohesion: 0.25
Nodes (7): Lesson Prerequisite Graph, Deterministic personalization, Phase 9 Learning Intelligence, Practice accounting, Progress, review, and achievements, Validation boundary, Phase 9 Quality Assurance

### Community 47 - "GuitarScene"
Cohesion: 0.25
Nodes (7): Capability table, Crash diagnosis and fix, Expo Go Compatibility, Supported runtime matrix, Runtime and lifecycle review, Source audit results, GuitarScene()

### Community 48 - "mapFretboardPosition"
Cohesion: 0.29
Nodes (7): Equal-Temperament Fret Mapping, mapFretboardPosition, Model-Space Calibration, Standard Guitar String Numbering, mapFretboardPosition, Musical Time, Time-Derived Note Animation Phases

### Community 49 - "iOS Device Testing"
Cohesion: 0.40
Nodes (4): Account and signing boundary, Current readiness, iOS Device Testing, Physical iPhone matrix

### Community 50 - "Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 51 - "Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 52 - "Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?, Source Nodes

### Community 54 - "Curriculum Architecture"
Cohesion: 0.50
Nodes (3): Curriculum Architecture, Player and timeline, Structure

### Community 55 - "Acoustic Guitar Realistic Details"
Cohesion: 0.67
Nodes (4): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models

### Community 56 - "Lesson Progress"
Cohesion: 0.50
Nodes (3): Lesson Progress, Product semantics, Storage

### Community 57 - "Phase 10 QA"
Cohesion: 0.50
Nodes (4): Dependency audit — 2026-10-17, Implemented scope, Phase 10 QA, Validation boundary

### Community 59 - "FretFlow 3D Architecture Query"
Cohesion: 0.67
Nodes (3): FretFlow 3D Architecture Query, expo-router, useAppStore

## Knowledge Gaps
- **82 isolated node(s):** `expo-asset`, `expo-constants`, `expo-dev-client`, `expo-font`, `expo-gl` (+77 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 578 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PracticeTimeline` connect `PracticeTimeline` to `GuitarViewport.tsx`, `practice/types.ts`, `learningEngine.test.ts`, `learningIntelligence.ts`, `GuitarScene`, `Offline Practice Catalog`, `iOS Device Testing`, `Curriculum Architecture`, `Recorded and Fallback Sound Banks`, `Lesson Progress`, `Phase 13 Curriculum QA`, `Pitch Detection`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `expo-asset`, `expo-constants`, `expo-dev-client` to the rest of the system?**
  _82 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `GuitarViewport.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05346164127238706 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `sampleBank.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05115089514066496 - nodes in this community are weakly interconnected._
- **Why does `Runtime and lifecycle review` connect `GuitarScene` to `sampleBank.ts`, `PracticeTimeline`, `Phase 11 Native Runtime QA`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._