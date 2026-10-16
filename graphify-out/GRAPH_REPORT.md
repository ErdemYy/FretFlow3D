# Graph Report - FretFlow3D  (2026-10-16)

## Corpus Check
- 105 files · ~35,882 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 713 nodes · 1758 edges · 45 communities (38 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 58 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ec14977a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- practice.tsx
- fretboardMapping.ts
- practiceEngine.test.ts
- package.json
- dependencies
- listening/types.ts
- expo
- Phase 4 Interactive Guitar Learning
- scripts
- learningEngine.test.ts
- compilerOptions
- generate-practice-audio.mjs
- PracticeTimeline
- PracticeTimeline
- GuitarScene
- Expo React Native Application
- FretFlow 3D Architecture Query
- usePracticeAudio.ts
- mapFretboardPosition
- Expo Audio
- GuitarScene
- PracticeTimeline
- Graphify
- Lesson Progress
- Android Device Testing
- useAppStore.ts
- Phase 5 QA Report
- Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships
- listeningEngine.test.ts
- Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?
- ListeningSessionController
- Data flow
- practiceMatching.ts
- ListeningSessionController.ts
- Listening Mode QA
- curriculum.ts
- catalog.ts
- chords.ts
- Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?
- OnsetDetectionEngine
- catalog/types.ts
- FakeAdapter
- validateChord
- Curriculum Architecture
- Runtime GLB Guitar Models

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 47 edges
2. `react-native` - 31 edges
3. `PracticeTimeline` - 30 edges
4. `colors` - 28 edges
5. `GuitarType` - 25 edges
6. `NoteEvent` - 24 edges
7. `mapFretboardPosition()` - 23 edges
8. `radii` - 22 edges
9. `spacing` - 21 edges
10. `scripts` - 20 edges

## Surprising Connections (you probably didn't know these)
- `Algorithm` --references--> `PitchDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/pitchDetection.ts
- `Player and timeline` --references--> `PracticeTimeline`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/engine/PracticeTimeline.ts
- `Structure` --references--> `PracticeExercise`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/types.ts
- `3D and diagrams` --references--> `ChordDiagram()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/components/ui/ChordDiagram.tsx
- `Source audit results` --references--> `GuitarViewport()`  [INFERRED]
  docs/PHASE5_QA_REPORT.md → src/features/guitar3d/GuitarViewport.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 4 Learning Scope** — docs_development_plan_phase_4_interactive_guitar_learning, docs_development_plan_chord_library, docs_development_plan_structured_lessons, docs_development_plan_progress_persistence [EXTRACTED 1.00]
- **Shared Musical Timeline Consumers** — docs_practice_engine_practice_timeline, docs_codex_handoff_note_highway, docs_codex_handoff_tab_strip, docs_practice_engine_due_audio_events [EXTRACTED 1.00]
- **Real Guitar Rendering Pipeline** — src_features_guitar3d_modelregistry, docs_guitar_assets_runtime_glb_guitar_models, docs_3d_architecture_guitar_scene, docs_3d_architecture_react_three_fiber_native_renderer [INFERRED 0.85]

## Communities (45 total, 7 thin omitted)

### Community 0 - "practice.tsx"
Cohesion: 0.06
Nodes (101): expo-linear-gradient, expo-router, lucide-react-native, react-native, ChordsScreen(), Family, styles, HomeScreen() (+93 more)

### Community 1 - "fretboardMapping.ts"
Cohesion: 0.06
Nodes (62): 3D and diagrams, Source audit results, react, @react-three/fiber, three, getCameraPreset(), ChordMarkers(), FingerDigit() (+54 more)

### Community 2 - "practiceEngine.test.ts"
Cohesion: 0.08
Nodes (26): Adding real samples later, Audio Sample Banks, Current bank and licensing, Runtime architecture, getMetronomeBeatsCrossed(), getMetronomeBeatsForTimelineStep(), approaching, assert (+18 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (40): { defineConfig }, expoConfig, config, { getDefaultConfig }, devDependencies, eslint, eslint-config-expo, tsx (+32 more)

### Community 4 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-font (+22 more)

### Community 5 - "listening/types.ts"
Cohesion: 0.19
Nodes (9): expo-audio, CalibrationSettings, ListeningSessionState, ListeningSessionStatus, ListeningUpdate, MicrophonePermissionState, PcmEncoding, PracticeFeedbackKind (+1 more)

### Community 6 - "expo"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 7 - "Phase 4 Interactive Guitar Learning"
Cohesion: 0.15
Nodes (13): Phase 4 Interactive Guitar Learning, Beginner Chord Library, Phase 4 Interactive Guitar Learning, Lesson and Chord Progress Persistence, Structured Lessons and Learning Paths, Verified Playing Accuracy, Equal-Temperament Fret Mapping, mapFretboardPosition (+5 more)

### Community 8 - "scripts"
Cohesion: 0.10
Nodes (20): scripts, android, doctor, ios, lint, start, test:catalog, test:fretboard (+12 more)

### Community 9 - "learningEngine.test.ts"
Cohesion: 0.18
Nodes (12): lessons, assert, migrated, simultaneous, syncedTab, tab, tick, timeline (+4 more)

### Community 10 - "compilerOptions"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 12 - "PracticeTimeline"
Cohesion: 0.40
Nodes (5): Timeline-Coordinated Audio, Due Audio Events, NoteEvent, PracticeTimeline, TAB Timeline Snapshots

### Community 13 - "PracticeTimeline"
Cohesion: 0.40
Nodes (5): FretFlow 3D, 3D Note Highway, PracticeTimeline, Synchronized TAB Strip, Zustand useAppStore

### Community 14 - "GuitarScene"
Cohesion: 0.50
Nodes (4): GuitarScene, GuitarViewport, Hybrid Explore Practice Camera, React Three Fiber Native Renderer

### Community 15 - "Expo React Native Application"
Cohesion: 0.67
Nodes (3): Continuous Native Generation, Expo React Native Application, Expo Router

### Community 16 - "FretFlow 3D Architecture Query"
Cohesion: 0.67
Nodes (3): FretFlow 3D Architecture Query, expo-router, useAppStore

### Community 17 - "usePracticeAudio.ts"
Cohesion: 0.13
Nodes (17): metronomeSources, noteAudioSources, PlayerPool, PlayerSlot, RemovablePlayer, GuitarSample, resolveGuitarSample(), sampleBank (+9 more)

### Community 23 - "Lesson Progress"
Cohesion: 0.50
Nodes (3): Lesson Progress, Product semantics, Storage

### Community 24 - "Android Device Testing"
Cohesion: 0.10
Nodes (20): Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle, Bug report template, Chords, Connect the development build to Metro, Current project configuration (+12 more)

### Community 25 - "useAppStore.ts"
Cohesion: 0.29
Nodes (11): DEFAULT_CALIBRATION, finiteInRange(), GuidedPracticeRecord, migrateAppState(), migrateCalibration(), STORAGE_VERSION, TempoTier, tempoTiers (+3 more)

### Community 26 - "Phase 5 QA Report"
Cohesion: 0.22
Nodes (8): Android readiness, Environment issue discovered, Fixed defects, Pending physical-device gates, Phase 5 QA Report, Scope and baseline, Validation performed, Visual and performance changes

### Community 27 - "Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 28 - "listeningEngine.test.ts"
Cohesion: 0.12
Nodes (13): assert, calibration, detector, harmonicHeavy, int16, matcher, migrated, noise (+5 more)

### Community 29 - "Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?, Source Nodes

### Community 31 - "Data flow"
Cohesion: 0.20
Nodes (8): Capability boundary, Data flow, Lifecycle and privacy, Microphone Architecture, Output-interference boundary, Session states, PcmNormalizer, useExpoMicrophoneInput()

### Community 32 - "practiceMatching.ts"
Cohesion: 0.32
Nodes (5): Practice matching, Props, ListeningPracticeMatcher, MatchContext, PracticeFeedback

### Community 33 - "ListeningSessionController.ts"
Cohesion: 0.42
Nodes (3): initialState, calculateRms(), PitchDetectionEngine

### Community 34 - "Listening Mode QA"
Cohesion: 0.25
Nodes (7): Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Studio tuner checklist, Verification status

### Community 35 - "curriculum.ts"
Cohesion: 0.17
Nodes (15): validateCatalog(), learningPaths, lesson(), steps(), transitionExercise(), validateCurriculum(), LearningPath, Lesson (+7 more)

### Community 36 - "catalog.ts"
Cohesion: 0.17
Nodes (15): arpeggio(), beat(), catalogById, catalogExerciseById, catalogItems, filterCatalog(), gece, gunbatimi (+7 more)

### Community 37 - "chords.ts"
Cohesion: 0.32
Nodes (9): chords, getChord(), getChordMidi(), getSoundingStrings(), STANDARD_TUNING_MIDI, chordEvents(), createChordExercise(), createTransitionExercise() (+1 more)

### Community 38 - "Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 39 - "OnsetDetectionEngine"
Cohesion: 0.20
Nodes (7): Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection, OnsetDetectionEngine, PitchObservation

### Community 40 - "catalog/types.ts"
Cohesion: 0.27
Nodes (8): Offline Practice Catalog, Offline storage decision, CatalogCategory, CatalogFilters, CatalogItem, StrokeDirection, StrumEvent, Difficulty

### Community 41 - "FakeAdapter"
Cohesion: 0.36
Nodes (3): controllerTests(), FakeAdapter, AudioInputBuffer

### Community 42 - "validateChord"
Cohesion: 0.40
Nodes (4): Audio and transitions, Authoritative contract, Chord Engine, validateChord()

### Community 43 - "Curriculum Architecture"
Cohesion: 0.50
Nodes (3): Curriculum Architecture, Player and timeline, Structure

### Community 44 - "Runtime GLB Guitar Models"
Cohesion: 0.67
Nodes (4): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models

## Knowledge Gaps
- **48 isolated node(s):** `@expo/metro-runtime`, `@types/three`, `expo-asset`, `expo-constants`, `expo-dev-client` (+43 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 335 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `practice.tsx` to `fretboardMapping.ts`, `practiceEngine.test.ts`, `package.json`, `listening/types.ts`, `usePracticeAudio.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime architecture` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 6 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@expo/metro-runtime`, `@types/three`, `expo-asset` to the rest of the system?**
  _48 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `practice.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05892758430071863 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `fretboardMapping.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06296656929568321 - nodes in this community are weakly interconnected._
- **Why does `react` connect `fretboardMapping.ts` to `practice.tsx`, `practiceEngine.test.ts`, `package.json`, `listening/types.ts`, `usePracticeAudio.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._