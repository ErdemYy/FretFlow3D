# Graph Report - FretFlow3D  (2026-10-15)

## Corpus Check
- 77 files · ~23,489 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 485 nodes · 1236 edges · 24 communities (18 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `af48d421`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lesson.tsx
- GuitarScene.tsx
- PracticeTimeline
- package.json
- dependencies
- practice.tsx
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

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 40 edges
2. `react-native` - 27 edges
3. `colors` - 26 edges
4. `PracticeTimeline` - 25 edges
5. `mapFretboardPosition()` - 22 edges
6. `radii` - 20 edges
7. `NoteEvent` - 19 edges
8. `spacing` - 19 edges
9. `LessonScreen()` - 18 edges
10. `usePracticeTimeline()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `Structure` --references--> `PracticeExercise`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/types.ts
- `3D and diagrams` --references--> `ChordMarkers()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/features/guitar3d/ChordMarkers.tsx
- `Authoritative contract` --references--> `validateChord()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/features/learning/chords.ts
- `Audio and transitions` --references--> `PracticeTimeline`  [INFERRED]
  docs/CHORD_ENGINE.md → src/features/practice/engine/PracticeTimeline.ts
- `Player and timeline` --references--> `PracticeTimeline`  [INFERRED]
  docs/CURRICULUM_ARCHITECTURE.md → src/features/practice/engine/PracticeTimeline.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 4 Learning Scope** — docs_development_plan_phase_4_interactive_guitar_learning, docs_development_plan_chord_library, docs_development_plan_structured_lessons, docs_development_plan_progress_persistence [EXTRACTED 1.00]
- **Shared Musical Timeline Consumers** — docs_practice_engine_practice_timeline, docs_codex_handoff_note_highway, docs_codex_handoff_tab_strip, docs_practice_engine_due_audio_events [EXTRACTED 1.00]
- **Real Guitar Rendering Pipeline** — src_features_guitar3d_modelregistry, docs_guitar_assets_runtime_glb_guitar_models, docs_3d_architecture_guitar_scene, docs_3d_architecture_react_three_fiber_native_renderer [INFERRED 0.85]

## Communities (24 total, 6 thin omitted)

### Community 0 - "lesson.tsx"
Cohesion: 0.08
Nodes (68): expo-linear-gradient, expo-router, lucide-react-native, react, react-native, Family, styles, HomeScreen() (+60 more)

### Community 1 - "GuitarScene.tsx"
Cohesion: 0.06
Nodes (57): @react-native-async-storage/async-storage, @react-three/fiber, three, zustand, getCameraPreset(), ChordMarkers(), FingerDigit(), MutedMark() (+49 more)

### Community 2 - "PracticeTimeline"
Cohesion: 0.07
Nodes (33): Curriculum Architecture, Player and timeline, Structure, Vector3Tuple, labels, styles, TabStripProps, getMetronomeBeatsCrossed() (+25 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (37): { defineConfig }, expoConfig, config, { getDefaultConfig }, devDependencies, eslint, eslint-config-expo, tsx (+29 more)

### Community 4 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-font, expo-gl (+21 more)

### Community 5 - "practice.tsx"
Cohesion: 0.17
Nodes (23): 3D and diagrams, expo-audio, ChordsScreen(), LessonScreen(), formatTime(), PracticeScreen(), PracticeSession(), speeds (+15 more)

### Community 6 - "expo"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 7 - "Phase 4 Interactive Guitar Learning"
Cohesion: 0.15
Nodes (13): Phase 4 Interactive Guitar Learning, Beginner Chord Library, Phase 4 Interactive Guitar Learning, Lesson and Chord Progress Persistence, Structured Lessons and Learning Paths, Verified Playing Accuracy, Equal-Temperament Fret Mapping, mapFretboardPosition (+5 more)

### Community 8 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, android, doctor, ios, lint, start, test:fretboard, test:learning (+7 more)

### Community 9 - "learningEngine.test.ts"
Cohesion: 0.07
Nodes (46): Audio and transitions, Authoritative contract, Chord Engine, songs, weekDays, weekPractice, chords, getChord() (+38 more)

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

## Knowledge Gaps
- **47 isolated node(s):** `@expo/metro-runtime`, `@types/three`, `expo-asset`, `expo-constants`, `expo-font` (+42 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 217 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `PracticeTimeline` (e.g. with `Audio and transitions` and `Player and timeline`) actually correct?**
  _`PracticeTimeline` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@expo/metro-runtime`, `@types/three`, `expo-asset` to the rest of the system?**
  _47 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `lesson.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08278388278388278 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `lesson.tsx` to `GuitarScene.tsx`, `PracticeTimeline`, `package.json`, `practice.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Should `GuitarScene.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0645045045045045 - nodes in this community are weakly interconnected._
- **Why does `react` connect `lesson.tsx` to `GuitarScene.tsx`, `PracticeTimeline`, `package.json`, `practice.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._