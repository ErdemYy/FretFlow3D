# Graph Report - FretFlow3D  (2026-10-15)

## Corpus Check
- Corpus is ~17,771 words - fits in a single context window. You may not need a graph.

## Summary
- 409 nodes · 990 edges · 23 communities (16 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.86)
- Token cost: 12,745 input · 7,781 output

## Community Hubs (Navigation)
- Premium UI Screens
- 3D Practice Experience
- Practice Timeline Tests
- Project Tooling and Layout
- Expo Runtime Dependencies
- State Models and Assets
- Expo App Configuration
- Phase 4 Learning Scope
- Project Scripts
- Note Animation Engine
- TypeScript Configuration
- Asset Generation Validation
- Practice Engine Concepts
- Product Architecture
- 3D Rendering Architecture
- Expo Project Guidance
- Architecture Query Memory
- Tab Navigation Shell
- Shared Musical Mapping
- Audio Architecture
- 3D Component Flow
- Timeline Audio Flow
- Graphify Integration

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 40 edges
2. `react-native` - 27 edges
3. `colors` - 26 edges
4. `PracticeTimeline` - 22 edges
5. `radii` - 20 edges
6. `spacing` - 19 edges
7. `lucide-react-native` - 17 edges
8. `Screen()` - 17 edges
9. `NoteEvent` - 17 edges
10. `GuitarType` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Phase 4 Interactive Guitar Learning` --semantically_similar_to--> `Phase 4 Interactive Guitar Learning`  [INFERRED] [semantically similar]
  docs/CODEX_HANDOFF.md → docs/DEVELOPMENT_PLAN.md
- `mapFretboardPosition` --semantically_similar_to--> `mapFretboardPosition`  [INFERRED] [semantically similar]
  docs/NOTE_ANIMATIONS.md → docs/FRETBOARD_MAPPING.md
- `PracticeSession()` --calls--> `Chip()`  [EXTRACTED]
  src/app/(tabs)/practice.tsx → src/components/ui/Chip.tsx
- `PracticeSession()` --calls--> `AppText()`  [EXTRACTED]
  src/app/(tabs)/practice.tsx → src/components/ui/Typography.tsx
- `PracticeSession()` --calls--> `usePracticeTimeline()`  [EXTRACTED]
  src/app/(tabs)/practice.tsx → src/features/practice/engine/usePracticeTimeline.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared Musical Timeline Consumers** — docs_practice_engine_practice_timeline, docs_codex_handoff_note_highway, docs_codex_handoff_tab_strip, docs_practice_engine_due_audio_events [EXTRACTED 1.00]
- **Phase 4 Learning Scope** — docs_development_plan_phase_4_interactive_guitar_learning, docs_development_plan_chord_library, docs_development_plan_structured_lessons, docs_development_plan_progress_persistence [EXTRACTED 1.00]
- **Real Guitar Rendering Pipeline** — src_features_guitar3d_modelregistry, docs_guitar_assets_runtime_glb_guitar_models, docs_3d_architecture_guitar_scene, docs_3d_architecture_react_three_fiber_native_renderer [INFERRED 0.85]

## Communities (23 total, 7 thin omitted)

### Community 0 - "Premium UI Screens"
Cohesion: 0.09
Nodes (67): expo-linear-gradient, expo-router, lucide-react-native, react-native, ChordsScreen(), Family, styles, HomeScreen() (+59 more)

### Community 1 - "3D Practice Experience"
Cohesion: 0.08
Nodes (49): react, @react-three/fiber, three, formatTime(), PracticeScreen(), PracticeSession(), speeds, styles (+41 more)

### Community 2 - "Practice Timeline Tests"
Cohesion: 0.09
Nodes (25): labels, styles, TabStripProps, getMetronomeBeatsCrossed(), approaching, assert, released, simultaneous (+17 more)

### Community 3 - "Project Tooling and Layout"
Cohesion: 0.05
Nodes (37): { defineConfig }, expoConfig, config, { getDefaultConfig }, devDependencies, eslint, eslint-config-expo, tsx (+29 more)

### Community 4 - "Expo Runtime Dependencies"
Cohesion: 0.07
Nodes (28): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-font, expo-gl (+20 more)

### Community 5 - "State Models and Assets"
Cohesion: 0.11
Nodes (20): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models, expo-audio, zustand, chords, songs (+12 more)

### Community 6 - "Expo App Configuration"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 7 - "Phase 4 Learning Scope"
Cohesion: 0.15
Nodes (13): Phase 4 Interactive Guitar Learning, Beginner Chord Library, Phase 4 Interactive Guitar Learning, Lesson and Chord Progress Persistence, Structured Lessons and Learning Paths, Verified Playing Accuracy, Equal-Temperament Fret Mapping, mapFretboardPosition (+5 more)

### Community 8 - "Project Scripts"
Cohesion: 0.15
Nodes (13): scripts, android, doctor, ios, lint, start, test:fretboard, test:phase2 (+5 more)

### Community 9 - "Note Animation Engine"
Cohesion: 0.25
Nodes (10): Vector3Tuple, clamp01(), DEFAULT_PREVIEW_MS, easeOutCubic(), getNoteAnimation(), getNotePhase(), NoteAnimationState, NotePhase (+2 more)

### Community 10 - "TypeScript Configuration"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 12 - "Practice Engine Concepts"
Cohesion: 0.40
Nodes (5): Timeline-Coordinated Audio, Due Audio Events, NoteEvent, PracticeTimeline, TAB Timeline Snapshots

### Community 13 - "Product Architecture"
Cohesion: 0.40
Nodes (5): FretFlow 3D, 3D Note Highway, PracticeTimeline, Synchronized TAB Strip, Zustand useAppStore

### Community 14 - "3D Rendering Architecture"
Cohesion: 0.50
Nodes (4): GuitarScene, GuitarViewport, Hybrid Explore Practice Camera, React Three Fiber Native Renderer

### Community 15 - "Expo Project Guidance"
Cohesion: 0.67
Nodes (3): Continuous Native Generation, Expo React Native Application, Expo Router

### Community 16 - "Architecture Query Memory"
Cohesion: 0.67
Nodes (3): FretFlow 3D Architecture Query, expo-router, useAppStore

## Knowledge Gaps
- **47 isolated node(s):** `@expo/metro-runtime`, `@types/three`, `expo-asset`, `expo-constants`, `expo-font` (+42 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 193 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `Expo Runtime Dependencies` to `Project Tooling and Layout`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **What connects `@expo/metro-runtime`, `@types/three`, `expo-asset` to the rest of the system?**
  _47 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Premium UI Screens` be split into smaller, more focused modules?**
  _Cohesion score 0.08937691521961184 - nodes in this community are weakly interconnected._
- **Why does `react-native` connect `Premium UI Screens` to `3D Practice Experience`, `Practice Timeline Tests`, `Project Tooling and Layout`, `State Models and Assets`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `3D Practice Experience` be split into smaller, more focused modules?**
  _Cohesion score 0.07773664727657324 - nodes in this community are weakly interconnected._
- **Why does `react` connect `3D Practice Experience` to `Premium UI Screens`, `Practice Timeline Tests`, `Project Tooling and Layout`, `State Models and Assets`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `Practice Timeline Tests` be split into smaller, more focused modules?**
  _Cohesion score 0.09306122448979592 - nodes in this community are weakly interconnected._