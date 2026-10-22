# Graph Report - FretFlow3D  (2026-10-22)

## Corpus Check
- 209 files · ~88,402 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 1508 nodes · 3478 edges · 96 communities (87 shown, 9 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 123 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d1746428`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- catalog/types.ts
- practice/types.ts
- PracticeTimeline
- FretFlow 3D Codex Handoff
- cameraPresets.ts
- Android Device Testing
- scripts
- phase14Stability.test.ts
- dependencies
- intake-guitar-assets.py
- expo
- engine/validation.ts
- AppText
- package.json
- fretboardMapping.ts
- useAppStore.ts
- GuitarViewport.tsx
- audioAssetManifest.ts
- GuitarType
- curriculum.ts
- backup.ts
- phase16Product.test.ts
- progressEngine.test.ts
- content/validation.ts
- Microphone Architecture
- GuitarScene.tsx
- Recorded and Fallback Sound Banks
- practice.tsx
- runtimeCompatibility.test.ts
- progressSchema.ts
- audioFoundation.test.ts
- model.ts
- Curriculum Architecture
- Phase 14 Release Blockers
- PracticeExercise
- Privacy and Local Data Inventory
- PlayerPool
- catalog.ts
- Offline Practice Catalog
- Phase 12 UX QA
- mapFretboardPosition
- progressBackup.test.ts
- Listening Mode QA
- Onboarding Architecture
- Phase 13 Curriculum QA
- Visual Redesign Prototype
- Phase 14 Security Triage
- Phase 15 — Cinematic Interactive Practice
- modelRegistry.ts
- compilerOptions
- Chord Engine
- mapFretboardPosition
- practiceEngine.test.ts
- devDependencies
- profile.tsx
- Phase 8A Audio QA Report
- listeningEngine.test.ts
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
- app/_layout.tsx
- wav-analysis.mjs
- phase15Hotfix.test.ts
- eslint.config.js
- tokens.ts
- songs.tsx
- chords.ts
- Phase 15 Visual QA
- Phase 9 Learning Intelligence
- New guitar asset evaluation — 2026-10-21
- ChordMarkers.tsx
- Lesson Progress
- Phase 16 — Product Completion
- Q: Build and visually assess a premium development-only guitar performance prototype
- metro.config.js
- validate-runtime-compatibility.mjs
- ref_node_fs
- verify-prototype-export.mjs
- Q: Phase 16 catalog rights recognizable songs routes practice timeline
- audit-audio-samples.mjs
- authoring.ts
- Candidate integration validation — 2026-10-21
- validate-recorded-bank.mjs
- render-recorded-samples.mjs
- Phase 16 — Screen and Interaction Coverage
- validate-phase12.mjs
- PHASE16_VISUAL_QA.md

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 58 edges
2. `PracticeTimeline` - 43 edges
3. `scripts` - 42 edges
4. `mapFretboardPosition()` - 39 edges
5. `react-native` - 37 edges
6. `useAppStore` - 34 edges
7. `NoteEvent` - 31 edges
8. `colors` - 31 edges
9. `GuitarType` - 31 edges
10. `Android Device Testing` - 25 edges

## Surprising Connections (you probably didn't know these)
- `Camera and calibration` --references--> `mapFretboardPosition()`  [INFERRED]
  docs/NEW_GUITAR_ASSET_EVALUATION.md → src/features/guitar3d/fretboardMapping.ts
- `Authoritative contract` --references--> `validateChord()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/features/learning/chords.ts
- `Runtime` --references--> `PracticeTimeline`  [INFERRED]
  docs/AUDIO_SAMPLE_BANKS.md → src/features/practice/engine/PracticeTimeline.ts
- `Player and timeline` --references--> `PracticeTimeline`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/engine/PracticeTimeline.ts
- `Current readiness` --references--> `PracticeTimeline`  [INFERRED]
  docs/IOS_DEVICE_TESTING.md → src/features/practice/engine/PracticeTimeline.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Local Progress Data Lifecycle** — docs_onboarding_architecture_legacy_user_safe_migration, docs_privacy_data_inventory_local_only_data_boundary, docs_privacy_data_inventory_user_initiated_backup, docs_phase14_stability_qa_idempotent_backup_recovery [INFERRED 0.85]
- **Phase 12 Onboarding State Flow** — docs_phase12_ux_qa_resumable_six_step_onboarding, docs_onboarding_architecture_protected_onboarding_gate, docs_onboarding_architecture_schema_v7_onboarding_migration, docs_onboarding_architecture_reuse_persisted_preference_authorities [INFERRED 0.95]
- **Phase 14 Learning Integrity System** — docs_curriculum_architecture_lesson_prerequisites, docs_content_validation_cross_domain_validator, docs_phase13_curriculum_qa_production_content_corpus, docs_phase14_stability_qa_end_to_end_learning_integrity [INFERRED 0.95]
- **Phase 14 Release Evidence Boundary** — docs_codex_handoff_native_validation_boundary, docs_phase14_stability_qa_phase_14_stability_qa, docs_release_blockers_physical_device_acceptance, docs_release_readiness_automated_release_gate [INFERRED 0.95]
- **Phase 6 Local Listening Pipeline** — docs_microphone_architecture_expo_pcm_capture_adapter, docs_microphone_architecture_bounded_pcm_processing_pipeline, docs_pitch_detection_yin_pitch_detection_engine, docs_pitch_detection_onset_detection_engine, docs_pitch_detection_timeline_aware_practice_matcher [INFERRED 0.95]
- **Recorded Audio Provenance Runtime and QA** — docs_audio_asset_licensing_production_provenance_gate, docs_audio_sample_banks_processing_and_metadata_audit, docs_audio_sample_banks_runtime_sample_bank, docs_phase8b_audio_qa_recorded_bank_result [INFERRED 0.95]

## Communities (96 total, 9 thin omitted)

### Community 0 - "catalog/types.ts"
Cohesion: 0.13
Nodes (20): Delivered scope, Modern-song infrastructure, Pending candidates — not published, Phase 16 — Song Rights Register, Published recognizable work: Beethoven — Neşeye Övgü (Ode to Joy), cleared(), getPublicationIssues(), isPlayableCatalogItem() (+12 more)

### Community 1 - "practice/types.ts"
Cohesion: 0.30
Nodes (9): TabStripProps, getMetronomeBeatsCrossed(), getMetronomeBeatsForTimelineStep(), COUNTDOWN_MS, Options, NoteEvent, PlaybackSpeed, TimelineSnapshot (+1 more)

### Community 2 - "PracticeTimeline"
Cohesion: 0.27
Nodes (3): Timeline-driven visual effects, PracticeTimeline, usePracticeTimeline()

### Community 3 - "FretFlow 3D Codex Handoff"
Cohesion: 0.05
Nodes (45): FretFlow 3D Codex Handoff, Completed Phases, Current Architecture, Current validation boundary, Development Rules, How to Continue, Known Technical Risks, Pending Device Testing (+37 more)

### Community 4 - "cameraPresets.ts"
Cohesion: 0.22
Nodes (14): degreesToRadians(), getCameraPreset(), getPerspectiveFitDistance(), createModelTransform(), getFretboardAnchors(), CameraRig(), FretboardInteractionPlane(), GuitarModel() (+6 more)

### Community 5 - "Android Device Testing"
Cohesion: 0.06
Nodes (38): GLTF Clone and Cache Lifecycle, FretFlow 3D Rendering Architecture, GuitarViewport and GuitarScene Ownership, Native Expo GL Rendering, Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle (+30 more)

### Community 6 - "scripts"
Cohesion: 0.05
Nodes (42): scripts, android, doctor, ios, lint, start, test:audio-foundation, test:catalog (+34 more)

### Community 7 - "phase14Stability.test.ts"
Cohesion: 0.14
Nodes (14): addCompletedLesson(), getLessonAccess(), getTabState(), assert, completed, completedAgain, exercises, firstAchievements (+6 more)

### Community 8 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-document-picker (+25 more)

### Community 9 - "intake-guitar-assets.py"
Cohesion: 0.07
Nodes (10): image(), material(), texture(), download_evidence(), extract_files(), main(), metadata(), sha256() (+2 more)

### Community 10 - "expo"
Cohesion: 0.06
Nodes (30): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, permissions, predictiveBackGestureEnabled (+22 more)

### Community 11 - "engine/validation.ts"
Cohesion: 0.24
Nodes (7): openMidi, prototypeExercise, prototypeTests, validateCurriculum(), OPEN_STRING_MIDI, validateExercise(), validateNoteEvent()

### Community 12 - "AppText"
Cohesion: 0.14
Nodes (33): NotFoundScreen(), ChoiceChips(), ChoiceStep(), Intro(), MicrophoneIntro(), OnboardingScreen(), styles, ControlButton() (+25 more)

### Community 13 - "package.json"
Cohesion: 0.07
Nodes (26): main, name, private, version, expo-asset, expo-blur, expo-dev-client, expo-document-picker (+18 more)

### Community 14 - "fretboardMapping.ts"
Cohesion: 0.13
Nodes (16): FretboardSceneFrame, fretTargetRatio(), fretWireRatio(), midiToFrequency(), ModelTransform, NOTE_NAMES_TR, STANDARD_TUNING_MIDI, assert (+8 more)

### Community 15 - "useAppStore.ts"
Cohesion: 0.15
Nodes (26): ProgressBackup, appendPracticeSession(), deriveAchievements(), goalPaths, legacyPathCompletions, MAX_DAILY_SUMMARIES, MAX_PRACTICE_SESSIONS, MIN_ABANDONED_SESSION_SECONDS (+18 more)

### Community 16 - "GuitarViewport.tsx"
Cohesion: 0.15
Nodes (18): react, react-native-safe-area-context, Family, styles, actions, standardTuningMidi, styles, ScreenProps (+10 more)

### Community 17 - "audioAssetManifest.ts"
Cohesion: 0.13
Nodes (18): AudioAssetKind, audioAssetManifest, audioAssetManifestById, AudioAssetManifestEntry, AudioAssetOrigin, guitarAssets, isProductionAudioAsset(), LicenseVerificationStatus (+10 more)

### Community 18 - "GuitarType"
Cohesion: 0.18
Nodes (20): metronomeSources, noteAudioSources, GuitarSampleZone, ResolvedGuitarSample, resolveGuitarSample(), sampleBank, availableMidiRange(), gainDbToLinear() (+12 more)

### Community 19 - "curriculum.ts"
Cohesion: 0.13
Nodes (21): exercises, assert, exercises, invalid, invalidIssues, lesson, melody, metadata (+13 more)

### Community 20 - "backup.ts"
Cohesion: 0.16
Nodes (18): achievementIds, finiteNumber(), isRecord(), isStringArray(), learningGoals, MAX_PROGRESS_BACKUP_JSON_CHARS, parseProgressBackup(), PROGRESS_BACKUP_SOURCE (+10 more)

### Community 21 - "phase16Product.test.ts"
Cohesion: 0.16
Nodes (8): assert(), equal(), ode, pendingComposition, productionRoutes, unclearedRecording, RouteAuditEntry, routeInventory

### Community 22 - "progressEngine.test.ts"
Cohesion: 0.17
Nodes (12): achievements, assert, duplicate, firstAppend, locked, migrated, ranked, reviews (+4 more)

### Community 23 - "content/validation.ts"
Cohesion: 0.36
Nodes (11): add(), assertValidContent(), collectExerciseIssues(), ContentValidationCode, ContentValidationIssue, findDependencyCycles(), STANDARD_TUNING, validateChordStrums() (+3 more)

### Community 24 - "Microphone Architecture"
Cohesion: 0.10
Nodes (14): Learning Data Authorities, Listening Privacy and Lifecycle Boundary, PracticeTimeline Musical Clock Authority, FretFlow 3D Project Instructions, Bounded PCM Processing Pipeline, Capability boundary, Expo PCM Capture Adapter, Lifecycle and privacy (+6 more)

### Community 25 - "GuitarScene.tsx"
Cohesion: 0.22
Nodes (17): @react-three/fiber, BoundaryProps, BoundaryState, GuitarSceneProps, GuitarViewportProps, PerformancePrototypeSceneProps, CameraView, GraphicsQuality (+9 more)

### Community 26 - "Recorded and Fallback Sound Banks"
Cohesion: 0.11
Nodes (16): Expo Audio Architecture, Recorded and Fallback Sound Banks, Audio Asset Licensing and Distribution Attribution, Integrated CC0 Recorded Sources, Integrated recordings, Production Audio Provenance and Eligibility Gate, Release policy, Researched but not integrated (+8 more)

### Community 27 - "practice.tsx"
Cohesion: 0.11
Nodes (32): LessonContent(), lessonIds, LessonScreen(), styles, tiers, ViewMode, allPracticeExercises, formatTime() (+24 more)

### Community 28 - "runtimeCompatibility.test.ts"
Cohesion: 0.16
Nodes (11): ParsedRouteId, parseRouteId(), RouteParam, runtimeCapabilities, capabilityPolicy(), RuntimeCapabilities, assert, expoGo (+3 more)

### Community 29 - "progressSchema.ts"
Cohesion: 0.17
Nodes (20): mergeProgressBackup(), knownCatalogIds, knownChordIds, knownExerciseIds, knownFavoriteIds, knownLessonIds, lessonExerciseIdByLessonId, achievementIds (+12 more)

### Community 30 - "audioFoundation.test.ts"
Cohesion: 0.17
Nodes (13): validateCatalog(), hasChronologicalEvents(), orderStrumNotes(), staggerStrumNotes(), StrokeDirection, assert, entries, externalBase (+5 more)

### Community 31 - "model.ts"
Cohesion: 0.17
Nodes (13): clampOnboardingStep(), completionPatch(), DAILY_GOAL_OPTIONS, ONBOARDING_LAST_STEP, ONBOARDING_STEP_COUNT, onboardingLearningGoals, skipPatch(), assert (+5 more)

### Community 32 - "Curriculum Architecture"
Cohesion: 0.18
Nodes (8): Offline Content Authoring, Content Validation, Curriculum Architecture, Player and timeline, Structure, Phase 14 Implementation, Production 33-Lesson 28-Catalog 63-Exercise Corpus, End-to-End Learning Integrity

### Community 33 - "Phase 14 Release Blockers"
Cohesion: 0.15
Nodes (14): Phase 14 Security and End-to-End Stability Hardening, Phase 14 Stability QA, Safe Native Failure States, Backup Import Integrity Hardening, Expo Code-Signing Dependency Blocker, Malformed Deep-Link Availability Risk, Metro Glob Tooling Risk, Microphone Stop Failure Handling (+6 more)

### Community 34 - "PracticeExercise"
Cohesion: 0.33
Nodes (8): CatalogItem, ContentBundle, LearningPath, Lesson, LessonInteraction, LessonStep, PracticeExercise, Recommendation

### Community 35 - "Privacy and Local Data Inventory"
Cohesion: 0.17
Nodes (7): Idempotent Backup and Recovery, Clearing data, Microphone boundary, Offline Local Personalization Data, Persisted locally, Privacy and Local Data Inventory, User-Initiated Backup

### Community 36 - "PlayerPool"
Cohesion: 0.12
Nodes (10): Runtime and lifecycle review, Automated evidence (2026-10-16), Limits and follow-up, Phase 8B Audio QA, Result, PlayerPool, PlayerPoolEntry, PlayerPoolPolicy (+2 more)

### Community 37 - "catalog.ts"
Cohesion: 0.14
Nodes (17): arpeggio(), beat(), catalogExerciseById, catalogItems, filterCatalog(), gece, gunbatimi, legacyCatalogItems (+9 more)

### Community 38 - "Offline Practice Catalog"
Cohesion: 0.08
Nodes (21): Offline Content Authoring Toolkit, Cross-Domain Content Validator, Five-Path Curriculum, Versioned Progress Persistence, Eligible Active Practice Accounting, Active Elapsed Wall Time, Note Event Contract, Practice Session Completion Summary (+13 more)

### Community 39 - "Phase 12 UX QA"
Cohesion: 0.10
Nodes (14): Automated evidence, Implemented journey, Manual/device gates, Outcome, Phase 12 UX QA, Resumable Turkish Onboarding Journey, Shared Control Feedback, UX and accessibility checks (+6 more)

### Community 40 - "mapFretboardPosition"
Cohesion: 0.22
Nodes (14): getFretboardSceneFrame(), mapFretboardPosition(), AssetBoundary, createRibbonGeometry(), DynamicString(), FretContact(), getActiveOccurrence(), MusicalNoteGlyph() (+6 more)

### Community 41 - "progressBackup.test.ts"
Cohesion: 0.11
Nodes (17): assert, backup, before, json, merged, mergedOnce, mergedTwice, migrationFixtures (+9 more)

### Community 42 - "Listening Mode QA"
Cohesion: 0.20
Nodes (9): Deterministic Listening Source Verification, Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Practice Listening Checklist, Studio Tuner Checklist (+1 more)

### Community 43 - "Onboarding Architecture"
Cohesion: 0.24
Nodes (7): Extension rules, Onboarding Architecture, Protected Onboarding Gate, Route and gate, Schema v7 Onboarding Migration, State authority, Resumable Six-Step Onboarding

### Community 44 - "Phase 13 Curriculum QA"
Cohesion: 0.18
Nodes (8): Existing Runtime Integration, Musical/content validation, Pedagogical progression, Phase 13 Curriculum Expansion, Phase 13 Curriculum QA, Runtime integration, Scope and result, Validation boundary

### Community 45 - "Visual Redesign Prototype"
Cohesion: 0.14
Nodes (13): Acoustic alternate GLB, Acoustic production GLB, Animation architecture recommendation, Approval decisions, Camera composition, Comparison with current Practice rendering, Electric production GLB, Honest asset assessment (+5 more)

### Community 46 - "Phase 14 Security Triage"
Cohesion: 0.29
Nodes (7): Classification, Dependency Security Review, GHSA-vfj7-8cjw-p6xm Braces Advisory, GHSA-vcc3-ghjq-m6fr Decode-URI-Component Advisory, GHSA-86w9-cpqp-85rv Node-Forge Advisory, Phase 14 Security Triage, GHSA-w5hq-g745-h8pq UUID Advisory

### Community 47 - "Phase 15 — Cinematic Interactive Practice"
Cohesion: 0.11
Nodes (13): Camera and model framing, Critical web viewport correction, Native interaction, Outcome, Performance characteristics, Phase 15 — Cinematic Interactive Practice, Phase 15 visual-response hotfix, Runtime boundary (+5 more)

### Community 48 - "modelRegistry.ts"
Cohesion: 0.27
Nodes (9): expo-constants, three, prototypeGuitarCalibrations, getPrototypeAssetUrl(), getPrototypeEnvironmentAsset(), getPrototypeGuitarCalibration(), guitarModels, PrototypeEnvironment() (+1 more)

### Community 49 - "compilerOptions"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 50 - "Chord Engine"
Cohesion: 0.20
Nodes (9): 3D and diagrams, Audio and transitions, Authoritative Chord Contract, Authoritative contract, Centralized Chord Fretboard Mapping, Chord Engine, Shared Chord Representation for Diagram Audio and 3D, Phase 4 Chord Curriculum Progress and Timeline Findings (+1 more)

### Community 51 - "mapFretboardPosition"
Cohesion: 0.29
Nodes (7): Equal-Temperament Fret Mapping, mapFretboardPosition, Model-Space Calibration, Standard Guitar String Numbering, mapFretboardPosition, Musical Time, Time-Derived Note Animation Phases

### Community 52 - "practiceEngine.test.ts"
Cohesion: 0.12
Nodes (19): clamp01(), DEFAULT_PREVIEW_MS, easeOutCubic(), getNoteAnimation(), getNotePhase(), NotePhase, RELEASE_MS, TARGET_WINDOW_MS (+11 more)

### Community 53 - "devDependencies"
Cohesion: 0.29
Nodes (7): devDependencies, eslint, eslint-config-expo, @expo/ngrok, tsx, @types/react, typescript

### Community 54 - "profile.tsx"
Cohesion: 0.21
Nodes (15): HomeScreen(), shortcuts, styles, formatDuration(), goals, ProfileScreen(), styles, GuitarHero() (+7 more)

### Community 55 - "Phase 8A Audio QA Report"
Cohesion: 0.29
Nodes (6): Automated evidence, Deferred physical-device checks, Known limitations, Listening and lifecycle boundary, Phase 8A Audio QA Report, Scope and result

### Community 56 - "listeningEngine.test.ts"
Cohesion: 0.05
Nodes (46): Data flow, Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection, Practice matching, expo-audio (+38 more)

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

### Community 69 - "app/_layout.tsx"
Cohesion: 0.33
Nodes (5): @expo-google-fonts/manrope, @expo-google-fonts/plus-jakarta-sans, expo-status-bar, RootLayout(), styles

### Community 70 - "wav-analysis.mjs"
Cohesion: 0.36
Nodes (7): clamp(), inferRootMidiFromSourcePath(), inspectWav(), readChunk(), renderPackagedWav(), toDb(), validateSampleIntake()

### Community 71 - "phase15Hotfix.test.ts"
Cohesion: 0.20
Nodes (10): clamp01(), getInstrumentEffectState(), IMPACT_MS, InstrumentEffectState, VIBRATION_MS, VISUAL_RELEASE_MS, assert, notes (+2 more)

### Community 72 - "eslint.config.js"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 73 - "tokens.ts"
Cohesion: 0.13
Nodes (28): expo-linear-gradient, lucide-react-native, react-native, intensities, styles, BottomNavProps, styles, tabs (+20 more)

### Community 74 - "songs.tsx"
Cohesion: 0.10
Nodes (17): expo-router, TabsLayout(), catalogIds, styles, categories, CategoryFilter, DifficultyFilter, difficultyRank (+9 more)

### Community 75 - "chords.ts"
Cohesion: 0.14
Nodes (22): createRhythmExercise(), getChord(), getChordMidi(), getChordPitchNames(), getSoundingStrings(), STANDARD_TUNING_MIDI, validateChord(), transitionExercise() (+14 more)

### Community 76 - "Phase 15 Visual QA"
Cohesion: 0.40
Nodes (4): Automated/source evidence, Evidence limits, Phase 15 Visual QA, Physical-device matrix — pending

### Community 77 - "Phase 9 Learning Intelligence"
Cohesion: 0.18
Nodes (7): Lesson Prerequisite Graph, Deterministic personalization, Phase 9 Learning Intelligence, Practice accounting, Progress, review, and achievements, Validation boundary, Phase 9 Quality Assurance

### Community 78 - "New guitar asset evaluation — 2026-10-21"
Cohesion: 0.18
Nodes (10): Camera and calibration, Conversion, Development isolation and URL, Intake and provenance, Licensing, New guitar asset evaluation — 2026-10-21, Quality and measured metrics, Real WebGL evidence (+2 more)

### Community 79 - "ChordMarkers.tsx"
Cohesion: 0.47
Nodes (5): ChordMarkers(), FingerDigit(), MutedMark(), segments, segmentTransforms

### Community 80 - "Lesson Progress"
Cohesion: 0.50
Nodes (3): Lesson Progress, Product semantics, Storage

### Community 81 - "Phase 16 — Product Completion"
Cohesion: 0.29
Nodes (6): Audit and remediation summary, Guitar presentation, Honest limits, Phase 16 — Product Completion, Product flow, Validation evidence — 2026-10-22

### Community 82 - "Q: Build and visually assess a premium development-only guitar performance prototype"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Build and visually assess a premium development-only guitar performance prototype, Source Nodes

### Community 83 - "metro.config.js"
Cohesion: 0.29
Nodes (6): config, { createReadStream, existsSync }, { getDefaultConfig }, { join }, prototypeFiles, expo

### Community 84 - "validate-runtime-compatibility.mjs"
Cohesion: 0.29
Nodes (5): actual, dist, eventFiles, expected, root

### Community 85 - "ref_node_fs"
Cohesion: 0.18
Nodes (5): output, assets, bin, results, validator

### Community 86 - "verify-prototype-export.mjs"
Cohesion: 0.33
Nodes (3): files, forbidden, walk()

### Community 87 - "Q: Phase 16 catalog rights recognizable songs routes practice timeline"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Phase 16 catalog rights recognizable songs routes practice timeline, Source Nodes

### Community 88 - "audit-audio-samples.mjs"
Cohesion: 0.40
Nodes (4): args, jsonIndex, requestedFiles, sourceRootIndex

### Community 90 - "authoring.ts"
Cohesion: 0.11
Nodes (23): originalCatalogItem, originalLesson, originalMelody, originalRhythm, originalScale, events, odeToJoyExercise, positions (+15 more)

### Community 92 - "Candidate integration validation — 2026-10-21"
Cohesion: 0.50
Nodes (3): Candidate integration validation — 2026-10-21, Graphify, Visual and device boundary

### Community 93 - "validate-recorded-bank.mjs"
Cohesion: 0.40
Nodes (4): paths, provenance, registry, { samples }

### Community 96 - "validate-phase12.mjs"
Cohesion: 0.50
Nodes (3): practiceSource, settingsSource, source

## Knowledge Gaps
- **89 isolated node(s):** `@expo/metro-runtime`, `@types/three`, `expo-asset`, `expo-dev-client`, `expo-font` (+84 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 725 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Work-memory lessons

**Preferred sources** — corroborated by past sessions; start here.
- `GuitarScene.tsx` (2× useful, score=1.82335632)
- `GuitarViewport.tsx` (2× useful, score=1.82335632)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PracticeTimeline` connect `PracticeTimeline` to `practice/types.ts`, `FretFlow 3D Codex Handoff`, `phase14Stability.test.ts`, `progressEngine.test.ts`, `Recorded and Fallback Sound Banks`, `Curriculum Architecture`, `PlayerPool`, `Offline Practice Catalog`, `Phase 13 Curriculum QA`, `Visual Redesign Prototype`, `Phase 15 — Cinematic Interactive Practice`, `Chord Engine`, `practiceEngine.test.ts`, `Phase 8A Audio QA Report`, `listeningEngine.test.ts`, `phase15Hotfix.test.ts`, `chords.ts`, `New guitar asset evaluation — 2026-10-21`, `Lesson Progress`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 16 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@expo/metro-runtime`, `@types/three`, `expo-asset` to the rest of the system?**
  _89 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `catalog/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13043478260869565 - nodes in this community are weakly interconnected._
- **Why does `Phase 11 Native Runtime QA` connect `FretFlow 3D Codex Handoff` to `PlayerPool`, `Android Device Testing`, `Phase 14 Security Triage`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Are the 5 inferred relationships involving `mapFretboardPosition()` (e.g. with `3D and diagrams` and `Camera and calibration`) actually correct?**
  _`mapFretboardPosition()` has 5 INFERRED edges - model-reasoned connections that need verification._
- **Should `FretFlow 3D Codex Handoff` be split into smaller, more focused modules?**
  _Cohesion score 0.047872340425531915 - nodes in this community are weakly interconnected._