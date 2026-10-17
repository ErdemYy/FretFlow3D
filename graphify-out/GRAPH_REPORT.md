# Graph Report - FretFlow3D  (2026-10-17)

## Corpus Check
- 119 files · ~54,999 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1013 nodes · 2381 edges · 46 communities (38 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 76 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- App Screens and Navigation
- Practice Timeline Engine
- 3D Fretboard Rendering
- Progress and Personalization
- Project Tooling Config
- Android Rendering QA
- Progress Backup Workflow
- Audio Processing Tools
- Product Architecture Docs
- Expo Dependencies
- Development Commands
- Expo App Configuration
- Content Authoring Tools
- Curriculum Content
- Audio Asset Registry
- Listening Architecture
- Chord Learning Engine
- Practice Catalog
- Audio Licensing and Banks
- Listening Practice Matching
- Content Validation
- Catalog and Audio Tests
- Audio Player Pool
- Listening React Hooks
- Listening Signal Tests
- Audio Sample Resolution
- Pitch Detection Pipeline
- Listening Session Flow
- Listening Device QA
- Practice Audio Types
- Chord Architecture Docs
- Learning Intelligence
- TypeScript Configuration
- Audio Adapter Tests
- Fretboard Coordinate Mapping
- Phase 4 Graph Memory
- Phase 5 Graph Memory
- Phase 6 Graph Memory
- Guitar Asset Attribution
- Physical Device Gate
- Dependency Audit
- Phase 9 QA
- 3D Component Docs
- Guided Chord Transitions

## God Nodes (most connected - your core abstractions)
1. `PracticeTimeline` - 33 edges
2. `react-native` - 32 edges
3. `scripts` - 29 edges
4. `GuitarType` - 29 edges
5. `colors` - 28 edges
6. `NoteEvent` - 27 edges
7. `AppText()` - 24 edges
8. `useAppStore` - 24 edges
9. `radii` - 22 edges
10. `spacing` - 21 edges

## Surprising Connections (you probably didn't know these)
- `Algorithm` --references--> `PitchDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/pitchDetection.ts
- `Runtime` --references--> `PracticeTimeline`  [INFERRED]
  docs/AUDIO_SAMPLE_BANKS.md → src/features/practice/engine/PracticeTimeline.ts
- `3D and diagrams` --references--> `mapFretboardPosition()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/features/guitar3d/fretboardMapping.ts
- `3D and diagrams` --references--> `ChordDiagram()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/components/ui/ChordDiagram.tsx
- `3D and diagrams` --references--> `ChordMarkers()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/features/guitar3d/ChordMarkers.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 6 Local Listening Pipeline** — docs_microphone_architecture_expo_pcm_capture_adapter, docs_microphone_architecture_bounded_pcm_processing_pipeline, docs_pitch_detection_yin_pitch_detection_engine, docs_pitch_detection_onset_detection_engine, docs_pitch_detection_timeline_aware_practice_matcher [INFERRED 0.95]
- **Shared PracticeTimeline Consumers** — graphify_out_memory_query_20261015_123656_29243a4f_verify_fretflow_3d_architectural_relationships_for_practice_timeline, docs_audio_architecture_expo_audio, docs_curriculum_architecture_curriculum, docs_song_catalog_practice_timeline_integration, graphify_out_memory_query_20261016_104530_cac9ab43_how_does_phase_6_connect_microphone_capture__pitch_listening_practice_matcher [EXTRACTED 1.00]
- **Phase 10 Hardening Components** — docs_content_authoring_offline_content_toolkit, docs_content_validation_cross_domain_validator, docs_progress_backup_progress_interchange_format, docs_phase10_qa_phase_10_quality_assurance [INFERRED 0.95]
- **Recorded Audio Provenance Runtime and QA** — docs_audio_asset_licensing_production_provenance_gate, docs_audio_sample_banks_processing_and_metadata_audit, docs_audio_sample_banks_runtime_sample_bank, docs_phase8b_audio_qa_recorded_bank_result [INFERRED 0.95]

## Communities (46 total, 8 thin omitted)

### Community 0 - "App Screens and Navigation"
Cohesion: 0.05
Nodes (101): FretFlow 3D Architecture Query, expo-router, useAppStore, expo-linear-gradient, lucide-react-native, react, react-native, react-native-safe-area-context (+93 more)

### Community 1 - "Practice Timeline Engine"
Cohesion: 0.05
Nodes (49): Curriculum Architecture, Player and timeline, Structure, Lesson Progress, Product semantics, Storage, Automated evidence, Deferred physical-device checks (+41 more)

### Community 2 - "3D Fretboard Rendering"
Cohesion: 0.07
Nodes (50): Source audit results, @react-three/fiber, three, describeGuitarViewport(), useReduceMotion(), getCameraPreset(), ChordMarkers(), FingerDigit() (+42 more)

### Community 3 - "Progress and Personalization"
Cohesion: 0.07
Nodes (54): CalibrationSettings, ProgressBackup, appendPracticeSession(), deriveAchievements(), goalPaths, MAX_DAILY_SUMMARIES, MAX_PRACTICE_SESSIONS, MIN_ABANDONED_SESSION_SECONDS (+46 more)

### Community 4 - "Project Tooling Config"
Cohesion: 0.05
Nodes (41): { defineConfig }, expoConfig, config, { getDefaultConfig }, devDependencies, eslint, eslint-config-expo, @expo/ngrok (+33 more)

### Community 5 - "Android Rendering QA"
Cohesion: 0.05
Nodes (38): GLTF Clone and Cache Lifecycle, FretFlow 3D Rendering Architecture, GuitarViewport and GuitarScene Ownership, Native Expo GL Rendering, Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle (+30 more)

### Community 6 - "Progress Backup Workflow"
Cohesion: 0.07
Nodes (37): expo-document-picker, expo-file-system, expo-sharing, SettingsScreen(), SettingsSection(), styles, SettingRow(), createProgressBackup() (+29 more)

### Community 7 - "Audio Processing Tools"
Cohesion: 0.11
Nodes (19): args, jsonIndex, requestedFiles, sourceRootIndex, output, assets, clamp(), inferRootMidiFromSourcePath() (+11 more)

### Community 8 - "Product Architecture Docs"
Cohesion: 0.07
Nodes (26): Current Application Architecture, Phase 10 Product Hardening, Phase 6 Live Listening, Offline Content Authoring Toolkit, Phase 10 Cross-Domain Content Validator, Five-Path Curriculum, Phase 10 Development Plan, Versioned Progress Persistence (+18 more)

### Community 9 - "Expo Dependencies"
Cohesion: 0.06
Nodes (33): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-document-picker (+25 more)

### Community 10 - "Development Commands"
Cohesion: 0.07
Nodes (29): scripts, android, doctor, ios, lint, start, test:audio-foundation, test:catalog (+21 more)

### Community 11 - "Expo App Configuration"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 12 - "Content Authoring Tools"
Cohesion: 0.12
Nodes (20): originalCatalogItem, originalLesson, originalMelody, originalRhythm, originalScale, createCatalogMetadata(), createExerciseFromPositions(), createRhythmExercise() (+12 more)

### Community 13 - "Curriculum Content"
Cohesion: 0.14
Nodes (17): exercises, learningPaths, lesson(), lessonPrerequisites, lessons, steps(), transitionExercise(), validateCurriculum() (+9 more)

### Community 14 - "Audio Asset Registry"
Cohesion: 0.14
Nodes (16): AudioAssetKind, audioAssetManifest, audioAssetManifestById, AudioAssetOrigin, guitarAssets, isProductionAudioAsset(), LicenseVerificationStatus, originalMetadata (+8 more)

### Community 15 - "Listening Architecture"
Cohesion: 0.10
Nodes (14): Learning Data Authorities, Listening Privacy and Lifecycle Boundary, PracticeTimeline Musical Clock Authority, FretFlow 3D Project Instructions, Bounded PCM Processing Pipeline, Capability boundary, Expo PCM Capture Adapter, Lifecycle and privacy (+6 more)

### Community 16 - "Chord Learning Engine"
Cohesion: 0.20
Nodes (16): ChordsScreen(), chords, getChord(), getChordMidi(), getChordPitchNames(), getSoundingStrings(), STANDARD_TUNING_MIDI, validateChord() (+8 more)

### Community 17 - "Practice Catalog"
Cohesion: 0.17
Nodes (17): arpeggio(), beat(), catalogExerciseById, filterCatalog(), gece, gunbatimi, normalize(), scale() (+9 more)

### Community 18 - "Audio Licensing and Banks"
Cohesion: 0.11
Nodes (16): Expo Audio Architecture, Recorded and Fallback Sound Banks, Audio Asset Licensing and Distribution Attribution, Integrated CC0 Recorded Sources, Integrated recordings, Production Audio Provenance and Eligibility Gate, Release policy, Researched but not integrated (+8 more)

### Community 19 - "Listening Practice Matching"
Cohesion: 0.13
Nodes (12): Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection, Practice matching, Props, OnsetDetectionEngine (+4 more)

### Community 20 - "Content Validation"
Cohesion: 0.20
Nodes (17): add(), assertValidContent(), collectExerciseIssues(), ContentBundle, ContentValidationCode, ContentValidationIssue, findDependencyCycles(), STANDARD_TUNING (+9 more)

### Community 21 - "Catalog and Audio Tests"
Cohesion: 0.12
Nodes (15): catalogItems, validateCatalog(), assert, migrated, pool, hasChronologicalEvents(), validateAudioAssetManifest(), assert (+7 more)

### Community 22 - "Audio Player Pool"
Cohesion: 0.12
Nodes (9): Automated evidence (2026-10-16), Limits and follow-up, Phase 8B Audio QA, Result, PlayerPool, PlayerPoolEntry, PlayerPoolPolicy, PlayerSlot (+1 more)

### Community 23 - "Listening React Hooks"
Cohesion: 0.17
Nodes (11): expo-audio, DEFAULT_CALIBRATION, ListeningSessionState, ListeningSessionStatus, ListeningUpdate, MicrophonePermissionState, PcmEncoding, PracticeFeedbackKind (+3 more)

### Community 24 - "Listening Signal Tests"
Cohesion: 0.12
Nodes (13): assert, calibration, detector, harmonicHeavy, int16, matcher, migrated, noise (+5 more)

### Community 25 - "Audio Sample Resolution"
Cohesion: 0.24
Nodes (14): GuitarSampleZone, ResolvedGuitarSample, layerDistance(), MAX_PITCH_SHIFT_SEMITONES, ResolvedSampleDescriptor, resolveSampleDescriptor(), resolveSampleZone(), SampleSourceKind (+6 more)

### Community 26 - "Pitch Detection Pipeline"
Cohesion: 0.28
Nodes (5): Data flow, initialState, calculateRms(), PcmNormalizer, PitchDetectionEngine

### Community 28 - "Listening Device QA"
Cohesion: 0.20
Nodes (9): Deterministic Listening Source Verification, Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Practice Listening Checklist, Studio Tuner Checklist (+1 more)

### Community 29 - "Practice Audio Types"
Cohesion: 0.29
Nodes (8): AudioAssetManifestEntry, metronomeSources, noteAudioSources, resolveGuitarSample(), sampleBank, gainDbToLinear(), usePracticeAudio(), GuitarType

### Community 30 - "Chord Architecture Docs"
Cohesion: 0.20
Nodes (9): 3D and diagrams, Audio and transitions, Authoritative Chord Contract, Authoritative contract, Centralized Chord Fretboard Mapping, Chord Engine, Shared Chord Representation for Diagram Audio and 3D, Phase 4 Chord Curriculum Progress and Timeline Findings (+1 more)

### Community 31 - "Learning Intelligence"
Cohesion: 0.22
Nodes (8): Phase 9 Personalized Learning and Progress, Lesson Prerequisite Graph, Deterministic personalization, Phase 9 Learning Intelligence, Practice accounting, Progress, review, and achievements, Validation boundary, Phase 9 Quality Assurance

### Community 32 - "TypeScript Configuration"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 33 - "Audio Adapter Tests"
Cohesion: 0.36
Nodes (3): controllerTests(), FakeAdapter, AudioInputBuffer

### Community 34 - "Fretboard Coordinate Mapping"
Cohesion: 0.29
Nodes (7): Equal-Temperament Fret Mapping, mapFretboardPosition, Model-Space Calibration, Standard Guitar String Numbering, mapFretboardPosition, Musical Time, Time-Derived Note Animation Phases

### Community 35 - "Phase 4 Graph Memory"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 36 - "Phase 5 Graph Memory"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 37 - "Phase 6 Graph Memory"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?, Source Nodes

### Community 38 - "Guitar Asset Attribution"
Cohesion: 0.67
Nodes (4): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models

## Knowledge Gaps
- **56 isolated node(s):** `expo/tsconfig.base`, `useAppStore`, `GuitarScene`, `GuitarViewport`, `usePracticeAudio` (+51 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 474 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Source audit results` connect `3D Fretboard Rendering` to `Practice Timeline Engine`, `Android Rendering QA`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `expo/tsconfig.base`, `useAppStore`, `GuitarScene` to the rest of the system?**
  _56 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App Screens and Navigation` be split into smaller, more focused modules?**
  _Cohesion score 0.05297334244702666 - nodes in this community are weakly interconnected._
- **Why does `PracticeTimeline` connect `Practice Timeline Engine` to `3D Fretboard Rendering`, `Progress and Personalization`, `Product Architecture Docs`, `Curriculum Content`, `Audio Licensing and Banks`, `Listening Practice Matching`, `Chord Architecture Docs`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `Practice Timeline Engine` be split into smaller, more focused modules?**
  _Cohesion score 0.050580997949419004 - nodes in this community are weakly interconnected._
- **Why does `Phase 5 QA Report` connect `Android Rendering QA` to `3D Fretboard Rendering`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._