# Graph Report - FretFlow3D  (2026-10-16)

## Corpus Check
- 95 files · ~32,436 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 647 nodes · 1578 edges · 41 communities (34 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 51 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b58b4e03`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lesson.tsx
- fretboardMapping.ts
- practice.tsx
- package.json
- dependencies
- useListeningSession.ts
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
- Runtime GLB Guitar Models
- mapFretboardPosition
- Expo Audio
- GuitarScene
- PracticeTimeline
- Graphify
- Lesson Progress
- Android Device Testing
- index.ts
- Phase 5 QA Report
- Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships
- listeningEngine.test.ts
- listening/types.ts
- ListeningSessionController
- Data flow
- OnsetDetectionEngine
- ListeningSessionController.ts
- Listening Mode QA
- FakeAdapter
- devDependencies
- eslint.config.js
- Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?
- app/_layout.tsx
- metro.config.js

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 43 edges
2. `react-native` - 30 edges
3. `PracticeTimeline` - 28 edges
4. `colors` - 27 edges
5. `mapFretboardPosition()` - 23 edges
6. `NoteEvent` - 22 edges
7. `radii` - 21 edges
8. `spacing` - 20 edges
9. `LessonScreen()` - 19 edges
10. `PracticeSession()` - 19 edges

## Surprising Connections (you probably didn't know these)
- `Algorithm` --references--> `PitchDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/pitchDetection.ts
- `3D and diagrams` --references--> `ChordDiagram()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/components/ui/ChordDiagram.tsx
- `Authoritative contract` --references--> `validateChord()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/features/learning/chords.ts
- `Data flow` --references--> `OnsetDetectionEngine`  [INFERRED]
  docs/MICROPHONE_ARCHITECTURE.md → src/features/listening/onsetDetection.ts
- `Onset detection` --references--> `OnsetDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/onsetDetection.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 4 Learning Scope** — docs_development_plan_phase_4_interactive_guitar_learning, docs_development_plan_chord_library, docs_development_plan_structured_lessons, docs_development_plan_progress_persistence [EXTRACTED 1.00]
- **Shared Musical Timeline Consumers** — docs_practice_engine_practice_timeline, docs_codex_handoff_note_highway, docs_codex_handoff_tab_strip, docs_practice_engine_due_audio_events [EXTRACTED 1.00]
- **Real Guitar Rendering Pipeline** — src_features_guitar3d_modelregistry, docs_guitar_assets_runtime_glb_guitar_models, docs_3d_architecture_guitar_scene, docs_3d_architecture_react_three_fiber_native_renderer [INFERRED 0.85]

## Communities (41 total, 7 thin omitted)

### Community 0 - "lesson.tsx"
Cohesion: 0.07
Nodes (79): expo-linear-gradient, expo-router, lucide-react-native, react, react-native, react-native-safe-area-context, Family, styles (+71 more)

### Community 1 - "fretboardMapping.ts"
Cohesion: 0.08
Nodes (49): 3D and diagrams, Source audit results, @react-three/fiber, three, getCameraPreset(), ChordMarkers(), FingerDigit(), MutedMark() (+41 more)

### Community 2 - "practice.tsx"
Cohesion: 0.05
Nodes (54): Curriculum Architecture, Player and timeline, Structure, formatTime(), PracticeMode, PracticeSession(), speeds, styles (+46 more)

### Community 3 - "package.json"
Cohesion: 0.09
Nodes (21): main, name, private, version, expo-asset, expo-blur, expo-constants, expo-dev-client (+13 more)

### Community 4 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-font (+22 more)

### Community 5 - "useListeningSession.ts"
Cohesion: 0.32
Nodes (5): expo-audio, MicrophonePermissionState, useExpoMicrophoneInput(), idleState, useListeningSession()

### Community 6 - "expo"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 7 - "Phase 4 Interactive Guitar Learning"
Cohesion: 0.15
Nodes (13): Phase 4 Interactive Guitar Learning, Beginner Chord Library, Phase 4 Interactive Guitar Learning, Lesson and Chord Progress Persistence, Structured Lessons and Learning Paths, Verified Playing Accuracy, Equal-Temperament Fret Mapping, mapFretboardPosition (+5 more)

### Community 8 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, android, doctor, ios, lint, start, test:fretboard, test:learning (+10 more)

### Community 9 - "learningEngine.test.ts"
Cohesion: 0.08
Nodes (38): Audio and transitions, Authoritative contract, Chord Engine, ChordsScreen(), chords, getChord(), getChordMidi(), getChordPitchNames() (+30 more)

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

### Community 17 - "Runtime GLB Guitar Models"
Cohesion: 0.67
Nodes (4): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models

### Community 23 - "Lesson Progress"
Cohesion: 0.50
Nodes (3): Lesson Progress, Product semantics, Storage

### Community 24 - "Android Device Testing"
Cohesion: 0.10
Nodes (20): Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle, Bug report template, Chords, Connect the development build to Metro, Current project configuration (+12 more)

### Community 25 - "index.ts"
Cohesion: 0.12
Nodes (24): @react-native-async-storage/async-storage, zustand, songs, weekDays, weekPractice, DEFAULT_CALIBRATION, metronomeSources, noteAudioSources (+16 more)

### Community 26 - "Phase 5 QA Report"
Cohesion: 0.22
Nodes (8): Android readiness, Environment issue discovered, Fixed defects, Pending physical-device gates, Phase 5 QA Report, Scope and baseline, Validation performed, Visual and performance changes

### Community 27 - "Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 28 - "listeningEngine.test.ts"
Cohesion: 0.12
Nodes (13): assert, calibration, detector, harmonicHeavy, int16, matcher, migrated, noise (+5 more)

### Community 29 - "listening/types.ts"
Cohesion: 0.24
Nodes (10): Props, CalibrationSettings, ListeningSessionState, ListeningSessionStatus, ListeningUpdate, MatchContext, PcmEncoding, PitchObservation (+2 more)

### Community 31 - "Data flow"
Cohesion: 0.22
Nodes (7): Capability boundary, Data flow, Lifecycle and privacy, Microphone Architecture, Output-interference boundary, Session states, PcmNormalizer

### Community 32 - "OnsetDetectionEngine"
Cohesion: 0.20
Nodes (7): Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection, Practice matching, OnsetDetectionEngine

### Community 33 - "ListeningSessionController.ts"
Cohesion: 0.42
Nodes (3): initialState, calculateRms(), PitchDetectionEngine

### Community 34 - "Listening Mode QA"
Cohesion: 0.25
Nodes (7): Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Studio tuner checklist, Verification status

### Community 35 - "FakeAdapter"
Cohesion: 0.36
Nodes (3): controllerTests(), FakeAdapter, AudioInputBuffer

### Community 36 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, eslint, eslint-config-expo, tsx, @types/react, typescript

### Community 37 - "eslint.config.js"
Cohesion: 0.40
Nodes (4): { defineConfig }, expoConfig, eslint, eslint-config-expo

### Community 38 - "Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 39 - "app/_layout.tsx"
Cohesion: 0.40
Nodes (3): @expo-google-fonts/manrope, @expo-google-fonts/plus-jakarta-sans, expo-status-bar

### Community 40 - "metro.config.js"
Cohesion: 0.50
Nodes (3): config, { getDefaultConfig }, expo

## Knowledge Gaps
- **48 isolated node(s):** `@expo/metro-runtime`, `@types/three`, `expo-asset`, `expo-constants`, `expo-dev-client` (+43 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 305 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `lesson.tsx` to `fretboardMapping.ts`, `practice.tsx`, `package.json`, `useListeningSession.ts`, `index.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `PracticeTimeline` (e.g. with `Audio and transitions` and `Player and timeline`) actually correct?**
  _`PracticeTimeline` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@expo/metro-runtime`, `@types/three`, `expo-asset` to the rest of the system?**
  _48 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lesson.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07300224047796863 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `fretboardMapping.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0763888888888889 - nodes in this community are weakly interconnected._
- **Why does `react` connect `lesson.tsx` to `fretboardMapping.ts`, `practice.tsx`, `package.json`, `useListeningSession.ts`, `index.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._