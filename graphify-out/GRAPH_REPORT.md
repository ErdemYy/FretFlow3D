# Graph Report - FretFlow3D  (2026-10-20)

## Corpus Check
- 177 files · ~72,812 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 1312 nodes · 3088 edges · 75 communities (68 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `57cebed1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- listeningEngine.test.ts
- noteAnimation.ts
- PracticeTimeline
- FretFlow 3D Codex Handoff
- wav-analysis.mjs
- Android Device Testing
- scripts
- profile.tsx
- dependencies
- chords.tsx
- expo
- progressBackup.test.ts
- chords.ts
- package.json
- fretboardMapping.ts
- useAppStore.ts
- OnsetDetectionEngine
- audioAssetManifest.ts
- GuitarType
- contentTooling.test.ts
- backup.ts
- content/validation.ts
- progressEngine.test.ts
- authoring.ts
- Microphone Architecture
- GuitarScene.tsx
- Recorded and Fallback Sound Banks
- practice.tsx
- runtimeCompatibility.test.ts
- progressSchema.ts
- audioFoundation.test.ts
- model.ts
- phase14Stability.test.ts
- Phase 14 Release Blockers
- listening/types.ts
- Privacy and Local Data Inventory
- PlayerPool
- catalog.ts
- Cross-Domain Content Validator
- Phase 12 UX QA
- NoteHighway.tsx
- Phase 9 Learning Intelligence
- Listening Mode QA
- Onboarding Architecture
- Phase 13 Curriculum QA
- lesson.tsx
- Phase 14 Security Triage
- Phase 15 — Cinematic Interactive Practice
- ChordMarkers.tsx
- compilerOptions
- Shared Chord Representation for Diagram Audio and 3D
- mapFretboardPosition
- Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships
- Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?
- Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?
- GuitarViewport.tsx
- Acoustic Guitar Realistic Details
- Phase 10 QA
- FretFlow 3D Architecture Query
- PHASE9_QA.md
- GuitarScene
- Guided Chord Transitions
- ListeningSessionController
- ListeningSessionController.ts
- phase15Hotfix.test.ts
- FakeAdapter
- tokens.ts
- songs.tsx
- Phase 15 Visual QA
- sampleBankModel.ts
- End-to-End Learning Integrity
- AppText
- (tabs)/_layout.tsx

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 55 edges
2. `PracticeTimeline` - 40 edges
3. `scripts` - 38 edges
4. `react-native` - 35 edges
5. `useAppStore` - 34 edges
6. `mapFretboardPosition()` - 32 edges
7. `NoteEvent` - 30 edges
8. `colors` - 30 edges
9. `GuitarType` - 30 edges
10. `Android Device Testing` - 25 edges

## Surprising Connections (you probably didn't know these)
- `Algorithm` --references--> `PitchDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/pitchDetection.ts
- `Runtime` --references--> `PracticeTimeline`  [INFERRED]
  docs/AUDIO_SAMPLE_BANKS.md → src/features/practice/engine/PracticeTimeline.ts
- `Current readiness` --references--> `PracticeTimeline`  [INFERRED]
  docs/IOS_DEVICE_TESTING.md → src/features/practice/engine/PracticeTimeline.ts
- `Runtime integration` --references--> `PracticeTimeline`  [INFERRED]
  docs/PHASE13_CURRICULUM_QA.md → src/features/practice/engine/PracticeTimeline.ts
- `3D and diagrams` --references--> `ChordDiagram()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/components/ui/ChordDiagram.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Local Progress Data Lifecycle** — docs_onboarding_architecture_legacy_user_safe_migration, docs_privacy_data_inventory_local_only_data_boundary, docs_privacy_data_inventory_user_initiated_backup, docs_phase14_stability_qa_idempotent_backup_recovery [INFERRED 0.85]
- **Phase 12 Onboarding State Flow** — docs_phase12_ux_qa_resumable_six_step_onboarding, docs_onboarding_architecture_protected_onboarding_gate, docs_onboarding_architecture_schema_v7_onboarding_migration, docs_onboarding_architecture_reuse_persisted_preference_authorities [INFERRED 0.95]
- **Phase 14 Learning Integrity System** — docs_curriculum_architecture_lesson_prerequisites, docs_content_validation_cross_domain_validator, docs_phase13_curriculum_qa_production_content_corpus, docs_phase14_stability_qa_end_to_end_learning_integrity [INFERRED 0.95]
- **Phase 14 Release Evidence Boundary** — docs_codex_handoff_native_validation_boundary, docs_phase14_stability_qa_phase_14_stability_qa, docs_release_blockers_physical_device_acceptance, docs_release_readiness_automated_release_gate [INFERRED 0.95]
- **Phase 6 Local Listening Pipeline** — docs_microphone_architecture_expo_pcm_capture_adapter, docs_microphone_architecture_bounded_pcm_processing_pipeline, docs_pitch_detection_yin_pitch_detection_engine, docs_pitch_detection_onset_detection_engine, docs_pitch_detection_timeline_aware_practice_matcher [INFERRED 0.95]
- **Recorded Audio Provenance Runtime and QA** — docs_audio_asset_licensing_production_provenance_gate, docs_audio_sample_banks_processing_and_metadata_audit, docs_audio_sample_banks_runtime_sample_bank, docs_phase8b_audio_qa_recorded_bank_result [INFERRED 0.95]

## Communities (75 total, 7 thin omitted)

### Community 0 - "listeningEngine.test.ts"
Cohesion: 0.12
Nodes (13): assert, calibration, detector, harmonicHeavy, int16, matcher, migrated, noise (+5 more)

### Community 1 - "noteAnimation.ts"
Cohesion: 0.23
Nodes (11): FretboardSceneFrame, Vector3Tuple, clamp01(), DEFAULT_PREVIEW_MS, easeOutCubic(), getNoteAnimation(), getNotePhase(), NoteAnimationState (+3 more)

### Community 2 - "PracticeTimeline"
Cohesion: 0.06
Nodes (42): Curriculum Architecture, Player and timeline, Structure, Lesson Progress, Product semantics, Storage, Timeline-driven visual effects, Automated evidence (+34 more)

### Community 3 - "FretFlow 3D Codex Handoff"
Cohesion: 0.05
Nodes (45): FretFlow 3D Codex Handoff, Completed Phases, Current Architecture, Current validation boundary, Development Rules, How to Continue, Known Technical Risks, Pending Device Testing (+37 more)

### Community 4 - "wav-analysis.mjs"
Cohesion: 0.07
Nodes (27): args, jsonIndex, requestedFiles, sourceRootIndex, output, assets, clamp(), inferRootMidiFromSourcePath() (+19 more)

### Community 5 - "Android Device Testing"
Cohesion: 0.06
Nodes (39): GLTF Clone and Cache Lifecycle, FretFlow 3D Rendering Architecture, GuitarViewport and GuitarScene Ownership, Native Expo GL Rendering, Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle (+31 more)

### Community 6 - "scripts"
Cohesion: 0.05
Nodes (38): scripts, android, doctor, ios, lint, start, test:audio-foundation, test:catalog (+30 more)

### Community 7 - "profile.tsx"
Cohesion: 0.16
Nodes (19): expo-linear-gradient, HomeScreen(), shortcuts, styles, formatDuration(), goals, ProfileScreen(), styles (+11 more)

### Community 8 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-document-picker (+25 more)

### Community 9 - "chords.tsx"
Cohesion: 0.17
Nodes (18): react, ChordsScreen(), Family, styles, SongsScreen(), actions, standardTuningMidi, StudioScreen() (+10 more)

### Community 10 - "expo"
Cohesion: 0.06
Nodes (30): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, permissions, predictiveBackGestureEnabled (+22 more)

### Community 11 - "progressBackup.test.ts"
Cohesion: 0.11
Nodes (18): MAX_PROGRESS_BACKUP_JSON_CHARS, assert, backup, before, json, merged, mergedOnce, mergedTwice (+10 more)

### Community 12 - "chords.ts"
Cohesion: 0.13
Nodes (22): 3D and diagrams, Audio and transitions, Authoritative contract, Chord Engine, getChord(), getChordMidi(), getSoundingStrings(), validateChord() (+14 more)

### Community 13 - "package.json"
Cohesion: 0.05
Nodes (43): { defineConfig }, expoConfig, devDependencies, eslint, eslint-config-expo, @expo/ngrok, tsx, @types/react (+35 more)

### Community 14 - "fretboardMapping.ts"
Cohesion: 0.22
Nodes (15): Native interaction, createModelTransform(), findNearestFretboardPosition(), fretTargetRatio(), fretWireRatio(), getFretboardAnchors(), mapFretboardPosition(), midiToFrequency() (+7 more)

### Community 15 - "useAppStore.ts"
Cohesion: 0.16
Nodes (25): CalibrationSettings, ProgressBackup, appendPracticeSession(), deriveAchievements(), goalPaths, legacyPathCompletions, MAX_DAILY_SUMMARIES, MAX_PRACTICE_SESSIONS (+17 more)

### Community 16 - "OnsetDetectionEngine"
Cohesion: 0.14
Nodes (11): Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection, Practice matching, Props, OnsetDetectionEngine (+3 more)

### Community 17 - "audioAssetManifest.ts"
Cohesion: 0.12
Nodes (19): AudioAssetKind, audioAssetManifest, audioAssetManifestById, AudioAssetManifestEntry, AudioAssetOrigin, guitarAssets, isProductionAudioAsset(), LicenseVerificationStatus (+11 more)

### Community 18 - "GuitarType"
Cohesion: 0.28
Nodes (11): metronomeSources, noteAudioSources, GuitarSampleZone, ResolvedGuitarSample, resolveGuitarSample(), sampleBank, gainDbToLinear(), ResolvedSampleDescriptor (+3 more)

### Community 19 - "contentTooling.test.ts"
Cohesion: 0.15
Nodes (16): exercises, catalogItems, assert, exercises, invalid, invalidIssues, lesson, melody (+8 more)

### Community 20 - "backup.ts"
Cohesion: 0.13
Nodes (22): achievementIds, finiteNumber(), isRecord(), isStringArray(), learningGoals, mergeProgressBackup(), parseProgressBackup(), PROGRESS_BACKUP_SOURCE (+14 more)

### Community 21 - "content/validation.ts"
Cohesion: 0.19
Nodes (18): add(), assertValidContent(), collectExerciseIssues(), ContentBundle, ContentValidationCode, ContentValidationIssue, findDependencyCycles(), STANDARD_TUNING (+10 more)

### Community 22 - "progressEngine.test.ts"
Cohesion: 0.13
Nodes (16): buildPracticeSessionSummary(), formatListeningEvidence(), PracticeSessionSummary, achievements, assert, duplicate, firstAppend, locked (+8 more)

### Community 23 - "authoring.ts"
Cohesion: 0.13
Nodes (21): originalCatalogItem, originalLesson, originalMelody, originalRhythm, originalScale, CatalogCategory, CatalogFilters, CatalogItem (+13 more)

### Community 24 - "Microphone Architecture"
Cohesion: 0.10
Nodes (14): Learning Data Authorities, Listening Privacy and Lifecycle Boundary, PracticeTimeline Musical Clock Authority, FretFlow 3D Project Instructions, Bounded PCM Processing Pipeline, Capability boundary, Expo PCM Capture Adapter, Lifecycle and privacy (+6 more)

### Community 25 - "GuitarScene.tsx"
Cohesion: 0.14
Nodes (18): BoundaryProps, BoundaryState, CameraRig(), GuitarModel(), GuitarScene(), GuitarSceneProps, NoteTarget(), SceneContent() (+10 more)

### Community 26 - "Recorded and Fallback Sound Banks"
Cohesion: 0.11
Nodes (16): Expo Audio Architecture, Recorded and Fallback Sound Banks, Audio Asset Licensing and Distribution Attribution, Integrated CC0 Recorded Sources, Integrated recordings, Production Audio Provenance and Eligibility Gate, Release policy, Researched but not integrated (+8 more)

### Community 27 - "practice.tsx"
Cohesion: 0.15
Nodes (19): allPracticeExercises, formatTime(), PracticeContent(), practiceExerciseIds, PracticeMode, PracticeScreen(), PracticeSession(), speeds (+11 more)

### Community 28 - "runtimeCompatibility.test.ts"
Cohesion: 0.12
Nodes (14): config, { getDefaultConfig }, expo, ParsedRouteId, parseRouteId(), RouteParam, runtimeCapabilities, capabilityPolicy() (+6 more)

### Community 29 - "progressSchema.ts"
Cohesion: 0.23
Nodes (15): knownChordIds, lessonExerciseIdByLessonId, achievementIds, deriveDailySummaries(), finiteInRange(), learningGoals, legacySessions(), migrateAppState() (+7 more)

### Community 30 - "audioFoundation.test.ts"
Cohesion: 0.20
Nodes (8): assert, entries, externalBase, layerPool, manifestIds, notes, pool, resilientPool

### Community 31 - "model.ts"
Cohesion: 0.17
Nodes (13): clampOnboardingStep(), completionPatch(), DAILY_GOAL_OPTIONS, ONBOARDING_LAST_STEP, ONBOARDING_STEP_COUNT, onboardingLearningGoals, skipPatch(), assert (+5 more)

### Community 32 - "phase14Stability.test.ts"
Cohesion: 0.11
Nodes (21): addCompletedLesson(), getLessonAccess(), LessonAccess, lessonIds, lesson(), lessonPrerequisites, lessons, steps() (+13 more)

### Community 33 - "Phase 14 Release Blockers"
Cohesion: 0.18
Nodes (12): Phase 14 Security and End-to-End Stability Hardening, Phase 14 Stability QA, Safe Native Failure States, Backup Import Integrity Hardening, Metro Glob Tooling Risk, Microphone Stop Failure Handling, Native Lifecycle and Integration Validation, Persisted Guitar Selection Integrity (+4 more)

### Community 34 - "listening/types.ts"
Cohesion: 0.17
Nodes (11): Data flow, expo-audio, DEFAULT_CALIBRATION, ListeningSessionState, ListeningSessionStatus, ListeningUpdate, MicrophonePermissionState, PcmEncoding (+3 more)

### Community 35 - "Privacy and Local Data Inventory"
Cohesion: 0.17
Nodes (7): Idempotent Backup and Recovery, Clearing data, Microphone boundary, Offline Local Personalization Data, Persisted locally, Privacy and Local Data Inventory, User-Initiated Backup

### Community 36 - "PlayerPool"
Cohesion: 0.12
Nodes (10): Runtime and lifecycle review, Automated evidence (2026-10-16), Limits and follow-up, Phase 8B Audio QA, Result, PlayerPool, PlayerPoolEntry, PlayerPoolPolicy (+2 more)

### Community 37 - "catalog.ts"
Cohesion: 0.15
Nodes (18): arpeggio(), beat(), catalogExerciseById, filterCatalog(), gece, gunbatimi, legacyCatalogItems, normalize() (+10 more)

### Community 38 - "Cross-Domain Content Validator"
Cohesion: 0.08
Nodes (20): Offline Content Authoring, Offline Content Authoring Toolkit, Content Validation, Cross-Domain Content Validator, Five-Path Curriculum, Versioned Progress Persistence, Eligible Active Practice Accounting, Active Elapsed Wall Time (+12 more)

### Community 39 - "Phase 12 UX QA"
Cohesion: 0.11
Nodes (13): Automated evidence, Implemented journey, Manual/device gates, Outcome, Phase 12 UX QA, Shared Control Feedback, UX and accessibility checks, Physical Android and iOS Acceptance Gate (+5 more)

### Community 40 - "NoteHighway.tsx"
Cohesion: 0.23
Nodes (10): Critical web viewport correction, Phase 15 visual-response hotfix, @react-three/fiber, getFretboardSceneFrame(), GuitarCalibration, NoteHighway(), NoteHighwayProps, TriggeredNoteEffect() (+2 more)

### Community 41 - "Phase 9 Learning Intelligence"
Cohesion: 0.29
Nodes (6): Deterministic personalization, Phase 9 Learning Intelligence, Practice accounting, Progress, review, and achievements, Validation boundary, Phase 9 Quality Assurance

### Community 42 - "Listening Mode QA"
Cohesion: 0.20
Nodes (9): Deterministic Listening Source Verification, Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Practice Listening Checklist, Studio Tuner Checklist (+1 more)

### Community 43 - "Onboarding Architecture"
Cohesion: 0.22
Nodes (8): Extension rules, Onboarding Architecture, Protected Onboarding Gate, Route and gate, Schema v7 Onboarding Migration, State authority, Resumable Six-Step Onboarding, Resumable Turkish Onboarding Journey

### Community 44 - "Phase 13 Curriculum QA"
Cohesion: 0.18
Nodes (8): Existing Runtime Integration, Musical/content validation, Pedagogical progression, Phase 13 Curriculum Expansion, Phase 13 Curriculum QA, Runtime integration, Scope and result, Validation boundary

### Community 45 - "lesson.tsx"
Cohesion: 0.18
Nodes (22): expo-router, NotFoundScreen(), LessonContent(), lessonIds, LessonScreen(), styles, tiers, ViewMode (+14 more)

### Community 46 - "Phase 14 Security Triage"
Cohesion: 0.23
Nodes (9): Classification, Dependency Security Review, Expo Code-Signing Dependency Blocker, Malformed Deep-Link Availability Risk, GHSA-vfj7-8cjw-p6xm Braces Advisory, GHSA-vcc3-ghjq-m6fr Decode-URI-Component Advisory, GHSA-86w9-cpqp-85rv Node-Forge Advisory, Phase 14 Security Triage (+1 more)

### Community 47 - "Phase 15 — Cinematic Interactive Practice"
Cohesion: 0.29
Nodes (6): Camera and model framing, Outcome, Performance characteristics, Phase 15 — Cinematic Interactive Practice, Runtime boundary, Validation boundary

### Community 48 - "ChordMarkers.tsx"
Cohesion: 0.47
Nodes (5): ChordMarkers(), FingerDigit(), MutedMark(), segments, segmentTransforms

### Community 49 - "compilerOptions"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 50 - "Shared Chord Representation for Diagram Audio and 3D"
Cohesion: 0.40
Nodes (5): Authoritative Chord Contract, Centralized Chord Fretboard Mapping, Shared Chord Representation for Diagram Audio and 3D, Phase 4 Chord Curriculum Progress and Timeline Findings, Phase 4 Relationship Query

### Community 51 - "mapFretboardPosition"
Cohesion: 0.29
Nodes (7): Equal-Temperament Fret Mapping, mapFretboardPosition, Model-Space Calibration, Standard Guitar String Numbering, mapFretboardPosition, Musical Time, Time-Derived Note Animation Phases

### Community 57 - "Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 58 - "Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 59 - "Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?, Source Nodes

### Community 60 - "GuitarViewport.tsx"
Cohesion: 0.22
Nodes (8): describeGuitarViewport(), useReduceMotion(), GuitarScene, GuitarViewport(), MathUtilsClamp(), RendererBoundary, styles, touchDistance()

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

### Community 71 - "phase15Hotfix.test.ts"
Cohesion: 0.14
Nodes (19): three, degreesToRadians(), getCameraPreset(), getPerspectiveFitDistance(), guitarCalibrations, clamp01(), getInstrumentEffectState(), getTriggeredInstrumentEffectState() (+11 more)

### Community 72 - "FakeAdapter"
Cohesion: 0.36
Nodes (3): controllerTests(), FakeAdapter, AudioInputBuffer

### Community 73 - "tokens.ts"
Cohesion: 0.16
Nodes (22): lucide-react-native, react-native, BottomNavProps, styles, tabs, styles, styles, styles (+14 more)

### Community 74 - "songs.tsx"
Cohesion: 0.14
Nodes (9): categories, CategoryFilter, DifficultyFilter, GuitarFilter, styles, accents, formatDuration(), SongCard() (+1 more)

### Community 76 - "Phase 15 Visual QA"
Cohesion: 0.40
Nodes (4): Automated/source evidence, Evidence limits, Phase 15 Visual QA, Physical-device matrix — pending

### Community 77 - "sampleBankModel.ts"
Cohesion: 0.17
Nodes (14): catalogById, assert, migrated, pool, availableMidiRange(), layerDistance(), MAX_PITCH_SHIFT_SEMITONES, resolveSampleDescriptor() (+6 more)

### Community 78 - "End-to-End Learning Integrity"
Cohesion: 0.25
Nodes (4): Lesson Prerequisite Graph, Phase 14 Implementation, Production 33-Lesson 28-Catalog 63-Exercise Corpus, End-to-End Learning Integrity

### Community 79 - "AppText"
Cohesion: 0.23
Nodes (16): ChoiceChips(), ChoiceStep(), Intro(), MicrophoneIntro(), OnboardingScreen(), styles, SettingsScreen(), SettingsSection() (+8 more)

## Knowledge Gaps
- **90 isolated node(s):** `@expo/metro-runtime`, `@types/three`, `expo-asset`, `expo-constants`, `expo-dev-client` (+85 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 629 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PracticeTimeline` connect `PracticeTimeline` to `phase14Stability.test.ts`, `FretFlow 3D Codex Handoff`, `PlayerPool`, `Android Device Testing`, `phase15Hotfix.test.ts`, `NoteHighway.tsx`, `chords.ts`, `Phase 13 Curriculum QA`, `OnsetDetectionEngine`, `progressEngine.test.ts`, `Recorded and Fallback Sound Banks`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Are the 13 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 13 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@expo/metro-runtime`, `@types/three`, `expo-asset` to the rest of the system?**
  _90 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `listeningEngine.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `Phase 11 Native Runtime QA` connect `FretFlow 3D Codex Handoff` to `PlayerPool`, `Android Device Testing`, `Phase 14 Security Triage`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `PracticeTimeline` be split into smaller, more focused modules?**
  _Cohesion score 0.05507246376811594 - nodes in this community are weakly interconnected._
- **Why does `Runtime and lifecycle review` connect `PlayerPool` to `GuitarScene.tsx`, `PracticeTimeline`, `FretFlow 3D Codex Handoff`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._