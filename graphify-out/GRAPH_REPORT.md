# Graph Report - FretFlow3D  (2026-10-19)

## Corpus Check
- 174 files · ~70,549 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 1293 nodes · 3029 edges · 79 communities (72 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 99 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fbe1b6b6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- listeningEngine.test.ts
- NoteEvent
- PracticeTimeline
- FretFlow 3D Codex Handoff
- wav-analysis.mjs
- Android Device Testing
- scripts
- practice.tsx
- dependencies
- phase14Stability.test.ts
- expo
- progressBackup.test.ts
- chords.ts
- package.json
- fretboardMapping.ts
- useAppStore.ts
- listening/types.ts
- audioAssetManifest.ts
- sampleBank.ts
- GuitarScene.tsx
- backup.ts
- content/validation.ts
- learningIntelligence.ts
- practice/types.ts
- Microphone Architecture
- GuitarViewport.tsx
- Recorded and Fallback Sound Banks
- progressEngine.test.ts
- capabilities.ts
- progressSchema.ts
- audioFoundation.test.ts
- model.ts
- contentTooling.test.ts
- Phase 14 Release Blockers
- useListeningSession.ts
- Privacy and Local Data Inventory
- PlayerPool
- catalog.ts
- Offline Practice Catalog
- Phase 12 UX QA
- Curriculum Architecture
- Phase 9 Learning Intelligence
- Listening Mode QA
- Onboarding Architecture
- Phase 13 Curriculum QA
- sampleBankModel.ts
- Phase 14 Security Triage
- curriculum.ts
- Release Readiness
- compilerOptions
- ChordMarkers.tsx
- mapFretboardPosition
- devDependencies
- Active Elapsed Wall Time
- ListeningPracticeMatcher
- app/_layout.tsx
- ESLint Configuration
- Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships
- Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?
- Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?
- RendererBoundary
- Acoustic Guitar Realistic Details
- Phase 10 QA
- FretFlow 3D Architecture Query
- PHASE9_QA.md
- GuitarScene
- Guided Chord Transitions
- ListeningSessionController
- ListeningSessionController.ts
- runtimeCompatibility.test.ts
- FakeAdapter
- Phase 15 — Cinematic Interactive Practice
- recordedBank.test.ts
- Pitch Detection
- Phase 15 Visual QA
- PlayerPool.ts
- End-to-End Learning Integrity

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 55 edges
2. `scripts` - 38 edges
3. `PracticeTimeline` - 38 edges
4. `react-native` - 34 edges
5. `useAppStore` - 34 edges
6. `mapFretboardPosition()` - 30 edges
7. `NoteEvent` - 30 edges
8. `colors` - 30 edges
9. `GuitarType` - 30 edges
10. `Android Device Testing` - 25 edges

## Surprising Connections (you probably didn't know these)
- `Authoritative contract` --references--> `validateChord()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/features/learning/chords.ts
- `Onset detection` --references--> `OnsetDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/onsetDetection.ts
- `Algorithm` --references--> `PitchDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/pitchDetection.ts
- `Runtime` --references--> `PracticeTimeline`  [INFERRED]
  docs/AUDIO_SAMPLE_BANKS.md → src/features/practice/engine/PracticeTimeline.ts
- `Player and timeline` --references--> `PracticeTimeline`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/engine/PracticeTimeline.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Local Progress Data Lifecycle** — docs_onboarding_architecture_legacy_user_safe_migration, docs_privacy_data_inventory_local_only_data_boundary, docs_privacy_data_inventory_user_initiated_backup, docs_phase14_stability_qa_idempotent_backup_recovery [INFERRED 0.85]
- **Phase 12 Onboarding State Flow** — docs_phase12_ux_qa_resumable_six_step_onboarding, docs_onboarding_architecture_protected_onboarding_gate, docs_onboarding_architecture_schema_v7_onboarding_migration, docs_onboarding_architecture_reuse_persisted_preference_authorities [INFERRED 0.95]
- **Phase 14 Learning Integrity System** — docs_curriculum_architecture_lesson_prerequisites, docs_content_validation_cross_domain_validator, docs_phase13_curriculum_qa_production_content_corpus, docs_phase14_stability_qa_end_to_end_learning_integrity [INFERRED 0.95]
- **Phase 14 Release Evidence Boundary** — docs_codex_handoff_native_validation_boundary, docs_phase14_stability_qa_phase_14_stability_qa, docs_release_blockers_physical_device_acceptance, docs_release_readiness_automated_release_gate [INFERRED 0.95]
- **Phase 6 Local Listening Pipeline** — docs_microphone_architecture_expo_pcm_capture_adapter, docs_microphone_architecture_bounded_pcm_processing_pipeline, docs_pitch_detection_yin_pitch_detection_engine, docs_pitch_detection_onset_detection_engine, docs_pitch_detection_timeline_aware_practice_matcher [INFERRED 0.95]
- **Recorded Audio Provenance Runtime and QA** — docs_audio_asset_licensing_production_provenance_gate, docs_audio_sample_banks_processing_and_metadata_audit, docs_audio_sample_banks_runtime_sample_bank, docs_phase8b_audio_qa_recorded_bank_result [INFERRED 0.95]

## Communities (79 total, 7 thin omitted)

### Community 0 - "listeningEngine.test.ts"
Cohesion: 0.11
Nodes (15): assert, calibration, detector, harmonicHeavy, int16, matcher, migrated, noise (+7 more)

### Community 1 - "NoteEvent"
Cohesion: 0.16
Nodes (21): Timeline-driven visual effects, @react-three/fiber, GuitarCalibration, Vector3Tuple, TabStripProps, clamp01(), getInstrumentEffectState(), InstrumentEffectState (+13 more)

### Community 2 - "PracticeTimeline"
Cohesion: 0.06
Nodes (34): Lesson Progress, Product semantics, Storage, Runtime and lifecycle review, Source audit results, Automated evidence, Deferred physical-device checks, Known limitations (+26 more)

### Community 3 - "FretFlow 3D Codex Handoff"
Cohesion: 0.05
Nodes (45): FretFlow 3D Codex Handoff, Completed Phases, Current Architecture, Current validation boundary, Development Rules, How to Continue, Known Technical Risks, Pending Device Testing (+37 more)

### Community 4 - "wav-analysis.mjs"
Cohesion: 0.07
Nodes (27): args, jsonIndex, requestedFiles, sourceRootIndex, output, assets, clamp(), inferRootMidiFromSourcePath() (+19 more)

### Community 5 - "Android Device Testing"
Cohesion: 0.06
Nodes (38): GLTF Clone and Cache Lifecycle, FretFlow 3D Rendering Architecture, GuitarViewport and GuitarScene Ownership, Native Expo GL Rendering, Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle (+30 more)

### Community 6 - "scripts"
Cohesion: 0.05
Nodes (38): scripts, android, doctor, ios, lint, start, test:audio-foundation, test:catalog (+30 more)

### Community 7 - "practice.tsx"
Cohesion: 0.05
Nodes (124): expo-linear-gradient, expo-router, lucide-react-native, react, react-native, NotFoundScreen(), ChoiceChips(), ChoiceStep() (+116 more)

### Community 8 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-document-picker (+25 more)

### Community 9 - "phase14Stability.test.ts"
Cohesion: 0.13
Nodes (17): addCompletedLesson(), getLessonAccess(), LessonAccess, lessonIds, lessons, getTabState(), assert, completed (+9 more)

### Community 10 - "expo"
Cohesion: 0.06
Nodes (30): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, permissions, predictiveBackGestureEnabled (+22 more)

### Community 11 - "progressBackup.test.ts"
Cohesion: 0.11
Nodes (17): assert, backup, before, json, merged, mergedOnce, mergedTwice, migrationFixtures (+9 more)

### Community 12 - "chords.ts"
Cohesion: 0.14
Nodes (22): Audio and transitions, validateChordStrums(), getChord(), getChordMidi(), getSoundingStrings(), STANDARD_TUNING_MIDI, validateChord(), chordEvents() (+14 more)

### Community 13 - "package.json"
Cohesion: 0.07
Nodes (27): main, name, private, version, expo-asset, expo-blur, expo-constants, expo-dev-client (+19 more)

### Community 14 - "fretboardMapping.ts"
Cohesion: 0.17
Nodes (16): Native interaction, findNearestFretboardPosition(), fretTargetRatio(), fretWireRatio(), mapFretboardPosition(), midiToFrequency(), ModelTransform, NOTE_NAMES_TR (+8 more)

### Community 15 - "useAppStore.ts"
Cohesion: 0.33
Nodes (14): CalibrationSettings, ProgressBackup, RecommendationContext, achievementCopy, AchievementRecord, DailyPracticeSummary, LearningGoal, PracticeSessionInput (+6 more)

### Community 16 - "listening/types.ts"
Cohesion: 0.19
Nodes (10): Practice matching, Props, ListeningPracticeMatcher, ListeningSessionState, ListeningSessionStatus, ListeningUpdate, MatchContext, PcmEncoding (+2 more)

### Community 17 - "audioAssetManifest.ts"
Cohesion: 0.16
Nodes (14): AudioAssetKind, audioAssetManifestById, AudioAssetManifestEntry, AudioAssetOrigin, guitarAssets, isProductionAudioAsset(), LicenseVerificationStatus, originalMetadata (+6 more)

### Community 18 - "sampleBank.ts"
Cohesion: 0.30
Nodes (9): metronomeSources, noteAudioSources, GuitarSampleZone, ResolvedGuitarSample, resolveGuitarSample(), sampleBank, gainDbToLinear(), ResolvedSampleDescriptor (+1 more)

### Community 19 - "GuitarScene.tsx"
Cohesion: 0.30
Nodes (13): three, degreesToRadians(), getCameraPreset(), getPerspectiveFitDistance(), createModelTransform(), getFretboardAnchors(), BoundaryProps, BoundaryState (+5 more)

### Community 20 - "backup.ts"
Cohesion: 0.14
Nodes (20): achievementIds, createProgressBackup(), finiteNumber(), isRecord(), isStringArray(), learningGoals, MAX_PROGRESS_BACKUP_JSON_CHARS, parseProgressBackup() (+12 more)

### Community 21 - "content/validation.ts"
Cohesion: 0.38
Nodes (10): add(), assertValidContent(), collectExerciseIssues(), ContentValidationCode, ContentValidationIssue, findDependencyCycles(), STANDARD_TUNING, validateContentBundle() (+2 more)

### Community 22 - "learningIntelligence.ts"
Cohesion: 0.15
Nodes (13): appendPracticeSession(), deriveAchievements(), getReviewRecommendations(), goalPaths, legacyPathCompletions, MAX_DAILY_SUMMARIES, MAX_PRACTICE_SESSIONS, MIN_ABANDONED_SESSION_SECONDS (+5 more)

### Community 23 - "practice/types.ts"
Cohesion: 0.14
Nodes (23): originalCatalogItem, originalLesson, originalMelody, originalRhythm, originalScale, CatalogCategory, CatalogFilters, CatalogItem (+15 more)

### Community 24 - "Microphone Architecture"
Cohesion: 0.10
Nodes (14): Learning Data Authorities, Listening Privacy and Lifecycle Boundary, PracticeTimeline Musical Clock Authority, FretFlow 3D Project Instructions, Bounded PCM Processing Pipeline, Capability boundary, Expo PCM Capture Adapter, Lifecycle and privacy (+6 more)

### Community 25 - "GuitarViewport.tsx"
Cohesion: 0.20
Nodes (16): describeGuitarViewport(), useReduceMotion(), GuitarSceneProps, GuitarScene, GuitarViewportProps, MathUtilsClamp(), styles, touchDistance() (+8 more)

### Community 26 - "Recorded and Fallback Sound Banks"
Cohesion: 0.11
Nodes (16): Expo Audio Architecture, Recorded and Fallback Sound Banks, Audio Asset Licensing and Distribution Attribution, Integrated CC0 Recorded Sources, Integrated recordings, Production Audio Provenance and Eligibility Gate, Release policy, Researched but not integrated (+8 more)

### Community 27 - "progressEngine.test.ts"
Cohesion: 0.12
Nodes (17): buildPracticeSessionSummary(), formatListeningEvidence(), PracticeSessionSummary, achievements, assert, duplicate, firstAppend, locked (+9 more)

### Community 28 - "capabilities.ts"
Cohesion: 0.25
Nodes (6): config, { getDefaultConfig }, expo, runtimeCapabilities, capabilityPolicy(), RuntimeCapabilities

### Community 29 - "progressSchema.ts"
Cohesion: 0.21
Nodes (16): DEFAULT_CALIBRATION, mergeProgressBackup(), achievementIds, clearLearningProgress(), deriveDailySummaries(), finiteInRange(), learningGoals, legacySessions() (+8 more)

### Community 30 - "audioFoundation.test.ts"
Cohesion: 0.20
Nodes (8): assert, entries, externalBase, layerPool, manifestIds, notes, pool, resilientPool

### Community 31 - "model.ts"
Cohesion: 0.21
Nodes (11): clampOnboardingStep(), completionPatch(), DAILY_GOAL_OPTIONS, ONBOARDING_LAST_STEP, ONBOARDING_STEP_COUNT, onboardingLearningGoals, skipPatch(), assert (+3 more)

### Community 32 - "contentTooling.test.ts"
Cohesion: 0.11
Nodes (23): exercises, catalogItems, assert, exercises, invalid, invalidIssues, lesson, melody (+15 more)

### Community 33 - "Phase 14 Release Blockers"
Cohesion: 0.15
Nodes (14): Phase 14 Security and End-to-End Stability Hardening, Phase 14 Stability QA, Safe Native Failure States, Backup Import Integrity Hardening, Expo Code-Signing Dependency Blocker, Malformed Deep-Link Availability Risk, Metro Glob Tooling Risk, Microphone Stop Failure Handling (+6 more)

### Community 34 - "useListeningSession.ts"
Cohesion: 0.29
Nodes (5): Data flow, expo-audio, MicrophonePermissionState, useExpoMicrophoneInput(), idleState

### Community 35 - "Privacy and Local Data Inventory"
Cohesion: 0.17
Nodes (7): Idempotent Backup and Recovery, Clearing data, Microphone boundary, Offline Local Personalization Data, Persisted locally, Privacy and Local Data Inventory, User-Initiated Backup

### Community 36 - "PlayerPool"
Cohesion: 0.18
Nodes (5): Automated evidence (2026-10-16), Limits and follow-up, Phase 8B Audio QA, Result, PlayerPool

### Community 37 - "catalog.ts"
Cohesion: 0.16
Nodes (17): arpeggio(), beat(), catalogExerciseById, filterCatalog(), gece, gunbatimi, legacyCatalogItems, normalize() (+9 more)

### Community 38 - "Offline Practice Catalog"
Cohesion: 0.16
Nodes (9): Offline Content Authoring Toolkit, Cross-Domain Content Validator, Five-Path Curriculum, Note Event Contract, Offline Practice Catalog, Offline storage decision, Catalog PracticeTimeline Integration, PracticeTimeline (+1 more)

### Community 39 - "Phase 12 UX QA"
Cohesion: 0.18
Nodes (9): Automated evidence, Implemented journey, Manual/device gates, Outcome, Phase 12 UX QA, Shared Control Feedback, UX and accessibility checks, Physical Android and iOS Acceptance Gate (+1 more)

### Community 40 - "Curriculum Architecture"
Cohesion: 0.29
Nodes (5): Offline Content Authoring, Content Validation, Curriculum Architecture, Player and timeline, Structure

### Community 41 - "Phase 9 Learning Intelligence"
Cohesion: 0.18
Nodes (7): Lesson Prerequisite Graph, Deterministic personalization, Phase 9 Learning Intelligence, Practice accounting, Progress, review, and achievements, Validation boundary, Phase 9 Quality Assurance

### Community 42 - "Listening Mode QA"
Cohesion: 0.20
Nodes (9): Deterministic Listening Source Verification, Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Practice Listening Checklist, Studio Tuner Checklist (+1 more)

### Community 43 - "Onboarding Architecture"
Cohesion: 0.22
Nodes (8): Extension rules, Onboarding Architecture, Protected Onboarding Gate, Route and gate, Schema v7 Onboarding Migration, State authority, Resumable Six-Step Onboarding, Resumable Turkish Onboarding Journey

### Community 44 - "Phase 13 Curriculum QA"
Cohesion: 0.18
Nodes (8): Existing Runtime Integration, Musical/content validation, Pedagogical progression, Phase 13 Curriculum Expansion, Phase 13 Curriculum QA, Runtime integration, Scope and result, Validation boundary

### Community 45 - "sampleBankModel.ts"
Cohesion: 0.17
Nodes (14): catalogById, assert, migrated, pool, availableMidiRange(), layerDistance(), MAX_PITCH_SHIFT_SEMITONES, resolveSampleDescriptor() (+6 more)

### Community 46 - "Phase 14 Security Triage"
Cohesion: 0.29
Nodes (7): Classification, Dependency Security Review, GHSA-vfj7-8cjw-p6xm Braces Advisory, GHSA-vcc3-ghjq-m6fr Decode-URI-Component Advisory, GHSA-86w9-cpqp-85rv Node-Forge Advisory, Phase 14 Security Triage, GHSA-w5hq-g745-h8pq UUID Advisory

### Community 47 - "curriculum.ts"
Cohesion: 0.21
Nodes (12): ContentBundle, lesson(), steps(), transitionExercise(), validateCurriculum(), LearningPath, Lesson, LessonInteraction (+4 more)

### Community 48 - "Release Readiness"
Cohesion: 0.22
Nodes (4): Performance evidence, Phase 12 Source Readiness, Phase 14 Source Readiness, Release Readiness

### Community 49 - "compilerOptions"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 50 - "ChordMarkers.tsx"
Cohesion: 0.15
Nodes (13): 3D and diagrams, Authoritative Chord Contract, Authoritative contract, Centralized Chord Fretboard Mapping, Chord Engine, Shared Chord Representation for Diagram Audio and 3D, Phase 4 Chord Curriculum Progress and Timeline Findings, Phase 4 Relationship Query (+5 more)

### Community 51 - "mapFretboardPosition"
Cohesion: 0.29
Nodes (7): Equal-Temperament Fret Mapping, mapFretboardPosition, Model-Space Calibration, Standard Guitar String Numbering, mapFretboardPosition, Musical Time, Time-Derived Note Animation Phases

### Community 52 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, eslint, eslint-config-expo, @expo/ngrok, tsx, @types/react, typescript

### Community 53 - "Active Elapsed Wall Time"
Cohesion: 0.33
Nodes (5): Versioned Progress Persistence, Eligible Active Practice Accounting, Active Elapsed Wall Time, Practice Session Completion Summary, Progress Interchange Format

### Community 54 - "ListeningPracticeMatcher"
Cohesion: 0.33
Nodes (6): Calibration Settings, ListeningPracticeMatcher, ListeningSessionController, MicrophoneInputAdapter, Phase 6 Listening Flow, Pitch and Onset Detection

### Community 55 - "app/_layout.tsx"
Cohesion: 0.33
Nodes (5): @expo-google-fonts/manrope, @expo-google-fonts/plus-jakarta-sans, expo-status-bar, react-native-safe-area-context, RootLayout()

### Community 56 - "ESLint Configuration"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 57 - "Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 58 - "Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 59 - "Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?, Source Nodes

### Community 61 - "Acoustic Guitar Realistic Details"
Cohesion: 0.67
Nodes (4): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models

### Community 62 - "Phase 10 QA"
Cohesion: 0.50
Nodes (4): Dependency audit — 2026-10-17, Implemented scope, Phase 10 QA, Validation boundary

### Community 63 - "FretFlow 3D Architecture Query"
Cohesion: 0.67
Nodes (3): FretFlow 3D Architecture Query, expo-router, useAppStore

### Community 70 - "ListeningSessionController.ts"
Cohesion: 0.30
Nodes (4): initialState, calculateRms(), PcmNormalizer, PitchDetectionEngine

### Community 71 - "runtimeCompatibility.test.ts"
Cohesion: 0.25
Nodes (7): ParsedRouteId, parseRouteId(), RouteParam, assert, expoGo, known, nativeBuild

### Community 72 - "FakeAdapter"
Cohesion: 0.36
Nodes (3): controllerTests(), FakeAdapter, AudioInputBuffer

### Community 73 - "Phase 15 — Cinematic Interactive Practice"
Cohesion: 0.29
Nodes (6): Camera and model framing, Outcome, Performance characteristics, Phase 15 — Cinematic Interactive Practice, Runtime boundary, Validation boundary

### Community 74 - "recordedBank.test.ts"
Cohesion: 0.29
Nodes (5): audioAssetManifest, combined, recorded, zones, synthesizedFallbackZones

### Community 75 - "Pitch Detection"
Cohesion: 0.33
Nodes (5): Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection

### Community 76 - "Phase 15 Visual QA"
Cohesion: 0.40
Nodes (4): Automated/source evidence, Evidence limits, Phase 15 Visual QA, Physical-device matrix — pending

### Community 77 - "PlayerPool.ts"
Cohesion: 0.40
Nodes (4): PlayerPoolEntry, PlayerPoolPolicy, PlayerSlot, RemovablePlayer

### Community 78 - "End-to-End Learning Integrity"
Cohesion: 0.50
Nodes (3): Phase 14 Implementation, Production 33-Lesson 28-Catalog 63-Exercise Corpus, End-to-End Learning Integrity

## Knowledge Gaps
- **90 isolated node(s):** `@expo/metro-runtime`, `@types/three`, `expo-asset`, `expo-constants`, `expo-dev-client` (+85 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 619 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PracticeTimeline` connect `PracticeTimeline` to `NoteEvent`, `FretFlow 3D Codex Handoff`, `Offline Practice Catalog`, `Curriculum Architecture`, `phase14Stability.test.ts`, `chords.ts`, `Phase 13 Curriculum QA`, `listening/types.ts`, `Recorded and Fallback Sound Banks`, `progressEngine.test.ts`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Are the 12 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 12 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@expo/metro-runtime`, `@types/three`, `expo-asset` to the rest of the system?**
  _90 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `listeningEngine.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10952380952380952 - nodes in this community are weakly interconnected._
- **Why does `Phase 11 Native Runtime QA` connect `FretFlow 3D Codex Handoff` to `PracticeTimeline`, `Android Device Testing`, `Phase 14 Security Triage`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `PracticeTimeline` be split into smaller, more focused modules?**
  _Cohesion score 0.05792349726775956 - nodes in this community are weakly interconnected._
- **Why does `Runtime and lifecycle review` connect `PracticeTimeline` to `FretFlow 3D Codex Handoff`, `PlayerPool`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._