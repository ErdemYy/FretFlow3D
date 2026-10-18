# Graph Report - FretFlow3D  (2026-10-18)

## Corpus Check
- 4 files · ~68,230 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1266 nodes · 2955 edges · 69 communities (63 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 93 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Pitch Detection Pipeline
- 3D Runtime Architecture
- Lesson Progress Storage
- Project Handoff History
- Validation Script References
- Native 3D Validation
- Project Command Scripts
- Catalog Navigation UI
- Expo Runtime Dependencies
- Content Validation Tests
- Native App Configuration
- Progress Backup Settings
- Chord Engine Utilities
- Package Metadata
- Lesson Route Screen
- Learning Intelligence Engine
- Home Screen UI
- Audio Asset Manifest
- Practice Audio Runtime
- Onboarding Route UI
- Backup Validation Engine
- Offline Song Catalog
- Router Catalog Navigation
- Content Authoring Examples
- Project Architecture Policies
- Chord Screen Components
- Audio Licensing Architecture
- Practice Session Summaries
- Metro Route Parsing
- Progress Schema References
- Timeline Performance Validation
- Onboarding State Model
- Content Tooling Tests
- Phase 14 Hardening
- Studio Practice Screen
- Privacy Backup Lifecycle
- Phase 8B Audio QA
- Catalog Exercise Library
- Content Authoring Contracts
- Phase 12 UX QA
- Curriculum Content Model
- Learning Integrity Semantics
- Physical Listening QA
- Onboarding Architecture
- Phase 13 Curriculum
- Catalog Engine Tests
- Dependency Security Audit
- Curriculum Construction
- Release Readiness Gates
- TypeScript Configuration
- Chord Architecture
- Fretboard Coordinate Mapping
- Development Dependencies
- Progress Persistence Model
- Listening Calibration Flow
- App Fonts and Layout
- ESLint Configuration
- Phase 4 Graph Query
- Phase 5 Graph Query
- Phase 6 Graph Query
- Renderer Error Boundary
- Guitar Asset Attribution
- Phase 10 Audit
- Router Store Architecture
- Phase 9 QA
- Guitar Scene Components
- Guided Chord Transitions

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 55 edges
2. `scripts` - 38 edges
3. `PracticeTimeline` - 37 edges
4. `react-native` - 34 edges
5. `useAppStore` - 34 edges
6. `colors` - 30 edges
7. `GuitarType` - 29 edges
8. `NoteEvent` - 27 edges
9. `mapFretboardPosition()` - 27 edges
10. `Android Device Testing` - 25 edges

## Surprising Connections (you probably didn't know these)
- `Runtime` --references--> `PracticeTimeline`  [INFERRED]
  docs/AUDIO_SAMPLE_BANKS.md → src/features/practice/engine/PracticeTimeline.ts
- `Player and timeline` --references--> `PracticeTimeline`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/engine/PracticeTimeline.ts
- `Current readiness` --references--> `PracticeTimeline`  [INFERRED]
  docs/IOS_DEVICE_TESTING.md → src/features/practice/engine/PracticeTimeline.ts
- `Runtime integration` --references--> `PracticeTimeline`  [INFERRED]
  docs/PHASE13_CURRICULUM_QA.md → src/features/practice/engine/PracticeTimeline.ts
- `Structure` --references--> `PracticeExercise`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/types.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Local Progress Data Lifecycle** — docs_onboarding_architecture_legacy_user_safe_migration, docs_privacy_data_inventory_local_only_data_boundary, docs_privacy_data_inventory_user_initiated_backup, docs_phase14_stability_qa_idempotent_backup_recovery [INFERRED 0.85]
- **Phase 12 Onboarding State Flow** — docs_phase12_ux_qa_resumable_six_step_onboarding, docs_onboarding_architecture_protected_onboarding_gate, docs_onboarding_architecture_schema_v7_onboarding_migration, docs_onboarding_architecture_reuse_persisted_preference_authorities [INFERRED 0.95]
- **Phase 14 Learning Integrity System** — docs_curriculum_architecture_lesson_prerequisites, docs_content_validation_cross_domain_validator, docs_phase13_curriculum_qa_production_content_corpus, docs_phase14_stability_qa_end_to_end_learning_integrity [INFERRED 0.95]
- **Phase 14 Release Evidence Boundary** — docs_codex_handoff_native_validation_boundary, docs_phase14_stability_qa_phase_14_stability_qa, docs_release_blockers_physical_device_acceptance, docs_release_readiness_automated_release_gate [INFERRED 0.95]
- **Phase 6 Local Listening Pipeline** — docs_microphone_architecture_expo_pcm_capture_adapter, docs_microphone_architecture_bounded_pcm_processing_pipeline, docs_pitch_detection_yin_pitch_detection_engine, docs_pitch_detection_onset_detection_engine, docs_pitch_detection_timeline_aware_practice_matcher [INFERRED 0.95]
- **Recorded Audio Provenance Runtime and QA** — docs_audio_asset_licensing_production_provenance_gate, docs_audio_sample_banks_processing_and_metadata_audit, docs_audio_sample_banks_runtime_sample_bank, docs_phase8b_audio_qa_recorded_bank_result [INFERRED 0.95]

## Communities (69 total, 6 thin omitted)

### Community 0 - "Pitch Detection Pipeline"
Cohesion: 0.05
Nodes (42): Data flow, Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection, Practice matching, Props (+34 more)

### Community 1 - "3D Runtime Architecture"
Cohesion: 0.07
Nodes (53): 3D and diagrams, Runtime and lifecycle review, Source audit results, @react-three/fiber, three, getCameraPreset(), ChordMarkers(), FingerDigit() (+45 more)

### Community 2 - "Lesson Progress Storage"
Cohesion: 0.07
Nodes (32): Lesson Progress, Product semantics, Storage, Automated evidence, Deferred physical-device checks, Known limitations, Listening and lifecycle boundary, Phase 8A Audio QA Report (+24 more)

### Community 3 - "Project Handoff History"
Cohesion: 0.05
Nodes (45): FretFlow 3D Codex Handoff, Completed Phases, Current Architecture, Current validation boundary, Development Rules, How to Continue, Known Technical Risks, Pending Device Testing (+37 more)

### Community 4 - "Validation Script References"
Cohesion: 0.07
Nodes (27): args, jsonIndex, requestedFiles, sourceRootIndex, output, assets, clamp(), inferRootMidiFromSourcePath() (+19 more)

### Community 5 - "Native 3D Validation"
Cohesion: 0.06
Nodes (38): GLTF Clone and Cache Lifecycle, FretFlow 3D Rendering Architecture, GuitarViewport and GuitarScene Ownership, Native Expo GL Rendering, Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle (+30 more)

### Community 6 - "Project Command Scripts"
Cohesion: 0.05
Nodes (38): scripts, android, doctor, ios, lint, start, test:audio-foundation, test:catalog (+30 more)

### Community 7 - "Catalog Navigation UI"
Cohesion: 0.14
Nodes (26): expo-linear-gradient, react-native, catalogIds, styles, BottomNavProps, styles, tabs, styles (+18 more)

### Community 8 - "Expo Runtime Dependencies"
Cohesion: 0.06
Nodes (33): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-document-picker (+25 more)

### Community 9 - "Content Validation Tests"
Cohesion: 0.11
Nodes (26): exercises, catalogItems, assert, exercises, migrated, assertValidContent(), addCompletedLesson(), getLessonAccess() (+18 more)

### Community 10 - "Native App Configuration"
Cohesion: 0.06
Nodes (30): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, permissions, predictiveBackGestureEnabled (+22 more)

### Community 11 - "Progress Backup Settings"
Cohesion: 0.09
Nodes (28): SettingsScreen(), SettingsSection(), styles, SettingRow(), describeGuitarViewport(), createProgressBackup(), mergeProgressBackup(), parseProgressBackup() (+20 more)

### Community 12 - "Chord Engine Utilities"
Cohesion: 0.13
Nodes (23): Authoritative contract, validateChordStrums(), getChord(), getChordMidi(), getSoundingStrings(), STANDARD_TUNING_MIDI, validateChord(), chordEvents() (+15 more)

### Community 13 - "Package Metadata"
Cohesion: 0.07
Nodes (27): main, name, private, version, expo-asset, expo-blur, expo-constants, expo-dev-client (+19 more)

### Community 14 - "Lesson Route Screen"
Cohesion: 0.15
Nodes (26): LessonContent(), lessonIds, LessonScreen(), styles, tiers, ViewMode, allPracticeExercises, formatTime() (+18 more)

### Community 15 - "Learning Intelligence Engine"
Cohesion: 0.15
Nodes (24): Lesson, appendPracticeSession(), getReviewRecommendations(), goalPaths, legacyPathCompletions, MAX_DAILY_SUMMARIES, MAX_PRACTICE_SESSIONS, MIN_ABANDONED_SESSION_SECONDS (+16 more)

### Community 16 - "Home Screen UI"
Cohesion: 0.16
Nodes (20): lucide-react-native, HomeScreen(), shortcuts, styles, formatDuration(), goals, ProfileScreen(), styles (+12 more)

### Community 17 - "Audio Asset Manifest"
Cohesion: 0.12
Nodes (19): AudioAssetKind, audioAssetManifest, audioAssetManifestById, AudioAssetManifestEntry, AudioAssetOrigin, guitarAssets, isProductionAudioAsset(), LicenseVerificationStatus (+11 more)

### Community 18 - "Practice Audio Runtime"
Cohesion: 0.17
Nodes (19): expo-audio, metronomeSources, noteAudioSources, GuitarSampleZone, ResolvedGuitarSample, resolveGuitarSample(), sampleBank, gainDbToLinear() (+11 more)

### Community 19 - "Onboarding Route UI"
Cohesion: 0.20
Nodes (18): NotFoundScreen(), ChoiceChips(), ChoiceStep(), Intro(), MicrophoneIntro(), OnboardingScreen(), styles, StudioScreen() (+10 more)

### Community 20 - "Backup Validation Engine"
Cohesion: 0.14
Nodes (21): achievementIds, finiteNumber(), isRecord(), isStringArray(), learningGoals, MAX_PROGRESS_BACKUP_JSON_CHARS, PROGRESS_BACKUP_SOURCE, PROGRESS_BACKUP_VERSION (+13 more)

### Community 21 - "Offline Song Catalog"
Cohesion: 0.18
Nodes (15): Offline Practice Catalog, Offline storage decision, CatalogCategory, CatalogFilters, CatalogItem, StrumEvent, ContentBundle, ContentValidationCode (+7 more)

### Community 22 - "Router Catalog Navigation"
Cohesion: 0.11
Nodes (12): expo-router, TabsLayout(), categories, CategoryFilter, DifficultyFilter, GuitarFilter, styles, BottomNav() (+4 more)

### Community 23 - "Content Authoring Examples"
Cohesion: 0.14
Nodes (18): originalCatalogItem, originalLesson, originalMelody, originalRhythm, originalScale, createCatalogMetadata(), createExerciseFromPositions(), createRhythmExercise() (+10 more)

### Community 24 - "Project Architecture Policies"
Cohesion: 0.10
Nodes (14): Learning Data Authorities, Listening Privacy and Lifecycle Boundary, PracticeTimeline Musical Clock Authority, FretFlow 3D Project Instructions, Bounded PCM Processing Pipeline, Capability boundary, Expo PCM Capture Adapter, Lifecycle and privacy (+6 more)

### Community 25 - "Chord Screen Components"
Cohesion: 0.18
Nodes (15): ChordsScreen(), Family, styles, ChordDiagram(), styles, useReduceMotion(), GuitarScene, GuitarViewport() (+7 more)

### Community 26 - "Audio Licensing Architecture"
Cohesion: 0.11
Nodes (16): Expo Audio Architecture, Recorded and Fallback Sound Banks, Audio Asset Licensing and Distribution Attribution, Integrated CC0 Recorded Sources, Integrated recordings, Production Audio Provenance and Eligibility Gate, Release policy, Researched but not integrated (+8 more)

### Community 27 - "Practice Session Summaries"
Cohesion: 0.12
Nodes (17): deriveAchievements(), buildPracticeSessionSummary(), formatListeningEvidence(), PracticeSessionSummary, achievements, assert, duplicate, firstAppend (+9 more)

### Community 28 - "Metro Route Parsing"
Cohesion: 0.13
Nodes (13): config, { getDefaultConfig }, expo, ParsedRouteId, parseRouteId(), RouteParam, runtimeCapabilities, capabilityPolicy() (+5 more)

### Community 29 - "Progress Schema References"
Cohesion: 0.19
Nodes (17): DEFAULT_CALIBRATION, knownChordIds, knownExerciseIds, lessonExerciseIdByLessonId, achievementIds, deriveDailySummaries(), finiteInRange(), learningGoals (+9 more)

### Community 30 - "Timeline Performance Validation"
Cohesion: 0.17
Nodes (13): validateCatalog(), hasChronologicalEvents(), orderStrumNotes(), staggerStrumNotes(), StrokeDirection, assert, entries, externalBase (+5 more)

### Community 31 - "Onboarding State Model"
Cohesion: 0.16
Nodes (14): clampOnboardingStep(), completionPatch(), DAILY_GOAL_OPTIONS, ONBOARDING_LAST_STEP, ONBOARDING_STEP_COUNT, onboardingLearningGoals, skillLevelLabels, skipPatch() (+6 more)

### Community 32 - "Content Tooling Tests"
Cohesion: 0.20
Nodes (14): assert, exercises, invalid, invalidIssues, lesson, melody, metadata, rhythm (+6 more)

### Community 33 - "Phase 14 Hardening"
Cohesion: 0.15
Nodes (14): Phase 14 Security and End-to-End Stability Hardening, Phase 14 Stability QA, Safe Native Failure States, Backup Import Integrity Hardening, Expo Code-Signing Dependency Blocker, Malformed Deep-Link Availability Risk, Metro Glob Tooling Risk, Microphone Stop Failure Handling (+6 more)

### Community 34 - "Studio Practice Screen"
Cohesion: 0.21
Nodes (9): react, actions, standardTuningMidi, styles, ScreenProps, styles, useExpoMicrophoneInput(), idleState (+1 more)

### Community 35 - "Privacy Backup Lifecycle"
Cohesion: 0.17
Nodes (7): Idempotent Backup and Recovery, Clearing data, Microphone boundary, Offline Local Personalization Data, Persisted locally, Privacy and Local Data Inventory, User-Initiated Backup

### Community 36 - "Phase 8B Audio QA"
Cohesion: 0.18
Nodes (5): Automated evidence (2026-10-16), Limits and follow-up, Phase 8B Audio QA, Result, PlayerPool

### Community 37 - "Catalog Exercise Library"
Cohesion: 0.23
Nodes (11): arpeggio(), beat(), catalogExerciseById, filterCatalog(), gece, gunbatimi, legacyCatalogItems, normalize() (+3 more)

### Community 38 - "Content Authoring Contracts"
Cohesion: 0.22
Nodes (7): Offline Content Authoring Toolkit, Cross-Domain Content Validator, Five-Path Curriculum, Note Event Contract, Catalog PracticeTimeline Integration, PracticeTimeline, usePracticeAudio

### Community 39 - "Phase 12 UX QA"
Cohesion: 0.18
Nodes (9): Automated evidence, Implemented journey, Manual/device gates, Outcome, Phase 12 UX QA, Shared Control Feedback, UX and accessibility checks, Physical Android and iOS Acceptance Gate (+1 more)

### Community 40 - "Curriculum Content Model"
Cohesion: 0.18
Nodes (8): Offline Content Authoring, Content Validation, Curriculum Architecture, Player and timeline, Structure, Phase 14 Implementation, Production 33-Lesson 28-Catalog 63-Exercise Corpus, End-to-End Learning Integrity

### Community 41 - "Learning Integrity Semantics"
Cohesion: 0.18
Nodes (7): Lesson Prerequisite Graph, Deterministic personalization, Phase 9 Learning Intelligence, Practice accounting, Progress, review, and achievements, Validation boundary, Phase 9 Quality Assurance

### Community 42 - "Physical Listening QA"
Cohesion: 0.20
Nodes (9): Deterministic Listening Source Verification, Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Practice Listening Checklist, Studio Tuner Checklist (+1 more)

### Community 43 - "Onboarding Architecture"
Cohesion: 0.22
Nodes (8): Extension rules, Onboarding Architecture, Protected Onboarding Gate, Route and gate, Schema v7 Onboarding Migration, State authority, Resumable Six-Step Onboarding, Resumable Turkish Onboarding Journey

### Community 44 - "Phase 13 Curriculum"
Cohesion: 0.18
Nodes (8): Existing Runtime Integration, Musical/content validation, Pedagogical progression, Phase 13 Curriculum Expansion, Phase 13 Curriculum QA, Runtime integration, Scope and result, Validation boundary

### Community 45 - "Catalog Engine Tests"
Cohesion: 0.18
Nodes (9): catalogById, assert, migrated, pool, PlayerPoolEntry, PlayerPoolPolicy, PlayerSlot, RemovablePlayer (+1 more)

### Community 46 - "Dependency Security Audit"
Cohesion: 0.29
Nodes (7): Classification, Dependency Security Review, GHSA-vfj7-8cjw-p6xm Braces Advisory, GHSA-vcc3-ghjq-m6fr Decode-URI-Component Advisory, GHSA-86w9-cpqp-85rv Node-Forge Advisory, Phase 14 Security Triage, GHSA-w5hq-g745-h8pq UUID Advisory

### Community 47 - "Curriculum Construction"
Cohesion: 0.29
Nodes (8): lesson(), steps(), transitionExercise(), validateCurriculum(), LessonInteraction, OPEN_STRING_MIDI, validateExercise(), validateNoteEvent()

### Community 48 - "Release Readiness Gates"
Cohesion: 0.22
Nodes (4): Performance evidence, Phase 12 Source Readiness, Phase 14 Source Readiness, Release Readiness

### Community 49 - "TypeScript Configuration"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 50 - "Chord Architecture"
Cohesion: 0.25
Nodes (7): Audio and transitions, Authoritative Chord Contract, Centralized Chord Fretboard Mapping, Chord Engine, Shared Chord Representation for Diagram Audio and 3D, Phase 4 Chord Curriculum Progress and Timeline Findings, Phase 4 Relationship Query

### Community 51 - "Fretboard Coordinate Mapping"
Cohesion: 0.29
Nodes (7): Equal-Temperament Fret Mapping, mapFretboardPosition, Model-Space Calibration, Standard Guitar String Numbering, mapFretboardPosition, Musical Time, Time-Derived Note Animation Phases

### Community 52 - "Development Dependencies"
Cohesion: 0.29
Nodes (7): devDependencies, eslint, eslint-config-expo, @expo/ngrok, tsx, @types/react, typescript

### Community 53 - "Progress Persistence Model"
Cohesion: 0.33
Nodes (5): Versioned Progress Persistence, Eligible Active Practice Accounting, Active Elapsed Wall Time, Practice Session Completion Summary, Progress Interchange Format

### Community 54 - "Listening Calibration Flow"
Cohesion: 0.33
Nodes (6): Calibration Settings, ListeningPracticeMatcher, ListeningSessionController, MicrophoneInputAdapter, Phase 6 Listening Flow, Pitch and Onset Detection

### Community 55 - "App Fonts and Layout"
Cohesion: 0.33
Nodes (5): @expo-google-fonts/manrope, @expo-google-fonts/plus-jakarta-sans, expo-status-bar, react-native-safe-area-context, RootLayout()

### Community 56 - "ESLint Configuration"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 57 - "Phase 4 Graph Query"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 58 - "Phase 5 Graph Query"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 59 - "Phase 6 Graph Query"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?, Source Nodes

### Community 61 - "Guitar Asset Attribution"
Cohesion: 0.67
Nodes (4): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models

### Community 62 - "Phase 10 Audit"
Cohesion: 0.50
Nodes (4): Dependency audit — 2026-10-17, Implemented scope, Phase 10 QA, Validation boundary

### Community 63 - "Router Store Architecture"
Cohesion: 0.67
Nodes (3): FretFlow 3D Architecture Query, expo-router, useAppStore

## Knowledge Gaps
- **90 isolated node(s):** `expo-asset`, `expo-constants`, `expo-dev-client`, `expo-font`, `expo-gl` (+85 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 607 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PracticeTimeline` connect `Lesson Progress Storage` to `Pitch Detection Pipeline`, `3D Runtime Architecture`, `Project Handoff History`, `Curriculum Content Model`, `Content Validation Tests`, `Phase 13 Curriculum`, `Chord Engine Utilities`, `Chord Architecture`, `Offline Song Catalog`, `Audio Licensing Architecture`, `Practice Session Summaries`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 11 INFERRED edges - model-reasoned connections that need verification._
- **What connects `expo-asset`, `expo-constants`, `expo-dev-client` to the rest of the system?**
  _90 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Pitch Detection Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.053946053946053944 - nodes in this community are weakly interconnected._
- **Why does `Phase 11 Native Runtime QA` connect `Project Handoff History` to `3D Runtime Architecture`, `Native 3D Validation`, `Dependency Security Audit`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `3D Runtime Architecture` be split into smaller, more focused modules?**
  _Cohesion score 0.06716417910447761 - nodes in this community are weakly interconnected._
- **Why does `Runtime and lifecycle review` connect `3D Runtime Architecture` to `Lesson Progress Storage`, `Project Handoff History`, `Phase 8B Audio QA`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._