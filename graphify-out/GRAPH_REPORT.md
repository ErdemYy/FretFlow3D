# Graph Report - FretFlow3D  (2026-10-16)

## Corpus Check
- 129 files · ~49,636 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 874 nodes · 2131 edges · 52 communities (42 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 63 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `94dbd38a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- practice.tsx
- fretboardMapping.ts
- PracticeTimeline
- package.json
- dependencies
- listening/types.ts
- expo
- Phase 4 Interactive Guitar Learning
- scripts
- Phase 8A Audio QA Report
- compilerOptions
- wav-analysis.mjs
- PracticeTimeline
- PracticeTimeline
- GuitarScene
- Expo React Native Application
- FretFlow 3D Architecture Query
- sampleBankModel.ts
- mapFretboardPosition
- Expo Audio
- GuitarScene
- PracticeTimeline
- Graphify
- Lesson Progress
- Android Device Testing
- learningIntelligence.ts
- Runtime GLB Guitar Models
- Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships
- listeningEngine.test.ts
- Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?
- ListeningSessionController
- audioAssetManifest.ts
- sampleBank.ts
- ListeningSessionController.ts
- Listening Mode QA
- catalog.ts
- PlayerPool
- audioFoundation.test.ts
- Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?
- practiceEngine.test.ts
- Data flow
- FakeAdapter
- practiceMatching.ts
- practice/types.ts
- Audio Asset Licensing and Distribution Attribution
- noteAnimation.ts
- Phase 5 QA Report
- Audio Sample Banks
- Phase 9 Learning Intelligence
- Curriculum Architecture
- PHASE9_QA.md

## God Nodes (most connected - your core abstractions)
1. `AppText()` - 47 edges
2. `PracticeTimeline` - 33 edges
3. `react-native` - 31 edges
4. `colors` - 28 edges
5. `scripts` - 26 edges
6. `GuitarType` - 26 edges
7. `NoteEvent` - 25 edges
8. `PracticeSession()` - 24 edges
9. `mapFretboardPosition()` - 23 edges
10. `useAppStore` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Authoritative contract` --references--> `validateChord()`  [INFERRED]
  docs/CHORD_ENGINE.md → src/features/learning/chords.ts
- `Onset detection` --references--> `OnsetDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/onsetDetection.ts
- `Algorithm` --references--> `PitchDetectionEngine`  [INFERRED]
  docs/PITCH_DETECTION.md → src/features/listening/pitchDetection.ts
- `Release policy` --references--> `isProductionAudioAsset()`  [INFERRED]
  docs/AUDIO_ASSET_LICENSING.md → src/features/practice/audio/audioAssetManifest.ts
- `Runtime` --references--> `PracticeTimeline`  [INFERRED]
  docs/AUDIO_SAMPLE_BANKS.md → src/features/practice/engine/PracticeTimeline.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Phase 4 Learning Scope** — docs_development_plan_phase_4_interactive_guitar_learning, docs_development_plan_chord_library, docs_development_plan_structured_lessons, docs_development_plan_progress_persistence [EXTRACTED 1.00]
- **Shared Musical Timeline Consumers** — docs_practice_engine_practice_timeline, docs_codex_handoff_note_highway, docs_codex_handoff_tab_strip, docs_practice_engine_due_audio_events [EXTRACTED 1.00]
- **Real Guitar Rendering Pipeline** — src_features_guitar3d_modelregistry, docs_guitar_assets_runtime_glb_guitar_models, docs_3d_architecture_guitar_scene, docs_3d_architecture_react_three_fiber_native_renderer [INFERRED 0.85]

## Communities (52 total, 10 thin omitted)

### Community 0 - "practice.tsx"
Cohesion: 0.06
Nodes (105): expo-linear-gradient, expo-router, lucide-react-native, react, react-native, ChordsScreen(), Family, styles (+97 more)

### Community 1 - "fretboardMapping.ts"
Cohesion: 0.08
Nodes (40): 3D and diagrams, Authoritative contract, Chord Engine, Source audit results, @react-three/fiber, three, getCameraPreset(), ChordMarkers() (+32 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (42): { defineConfig }, expoConfig, config, { getDefaultConfig }, devDependencies, eslint, eslint-config-expo, @expo/ngrok (+34 more)

### Community 4 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, expo, expo-asset, expo-audio, expo-blur, expo-constants, expo-dev-client, expo-font (+22 more)

### Community 5 - "listening/types.ts"
Cohesion: 0.18
Nodes (12): expo-audio, Props, AudioInputBuffer, ListeningSessionState, ListeningSessionStatus, ListeningUpdate, MicrophonePermissionState, PcmEncoding (+4 more)

### Community 6 - "expo"
Cohesion: 0.08
Nodes (24): backgroundColor, backgroundImage, foregroundImage, monochromeImage, adaptiveIcon, package, predictiveBackGestureEnabled, typedRoutes (+16 more)

### Community 7 - "Phase 4 Interactive Guitar Learning"
Cohesion: 0.15
Nodes (13): Phase 4 Interactive Guitar Learning, Beginner Chord Library, Phase 4 Interactive Guitar Learning, Lesson and Chord Progress Persistence, Structured Lessons and Learning Paths, Verified Playing Accuracy, Equal-Temperament Fret Mapping, mapFretboardPosition (+5 more)

### Community 8 - "scripts"
Cohesion: 0.08
Nodes (26): scripts, android, doctor, ios, lint, start, test:audio-foundation, test:catalog (+18 more)

### Community 9 - "Phase 8A Audio QA Report"
Cohesion: 0.29
Nodes (6): Automated evidence, Deferred physical-device checks, Known limitations, Listening and lifecycle boundary, Phase 8A Audio QA Report, Scope and result

### Community 10 - "compilerOptions"
Cohesion: 0.22
Nodes (8): expo/tsconfig.base, compilerOptions, baseUrl, ignoreDeprecations, paths, strict, extends, include

### Community 11 - "wav-analysis.mjs"
Cohesion: 0.11
Nodes (19): args, jsonIndex, requestedFiles, sourceRootIndex, output, assets, clamp(), inferRootMidiFromSourcePath() (+11 more)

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

### Community 17 - "sampleBankModel.ts"
Cohesion: 0.16
Nodes (15): catalogById, catalogItems, assert, migrated, pool, availableMidiRange(), layerDistance(), MAX_PITCH_SHIFT_SEMITONES (+7 more)

### Community 23 - "Lesson Progress"
Cohesion: 0.50
Nodes (3): Lesson Progress, Product semantics, Storage

### Community 24 - "Android Device Testing"
Cohesion: 0.10
Nodes (20): Alternative: local development build, Android Device Testing, App shell and screens, Audio and lifecycle, Bug report template, Chords, Connect the development build to Metro, Current project configuration (+12 more)

### Community 25 - "learningIntelligence.ts"
Cohesion: 0.07
Nodes (57): GraphicsQuality, lessonPrerequisites, CalibrationSettings, DEFAULT_CALIBRATION, appendPracticeSession(), deriveAchievements(), getProgressStats(), getReviewRecommendations() (+49 more)

### Community 26 - "Runtime GLB Guitar Models"
Cohesion: 0.67
Nodes (4): Acoustic Guitar Realistic Details, CC BY 4.0 Attribution, Electric Guitar, Runtime GLB Guitar Models

### Community 27 - "Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Verify Phase 4 chord, 3D marker, curriculum, progress, audio, TAB, tempo, and timeline relationships, Source Nodes

### Community 28 - "listeningEngine.test.ts"
Cohesion: 0.11
Nodes (15): assert, calibration, detector, harmonicHeavy, int16, matcher, migrated, noise (+7 more)

### Community 29 - "Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: How does Phase 6 connect microphone capture, pitch and onset detection, tuner UI, calibration persistence, and PracticeTimeline matching?, Source Nodes

### Community 31 - "audioAssetManifest.ts"
Cohesion: 0.12
Nodes (19): AudioAssetKind, audioAssetManifest, audioAssetManifestById, AudioAssetManifestEntry, AudioAssetOrigin, guitarAssets, isProductionAudioAsset(), LicenseVerificationStatus (+11 more)

### Community 32 - "sampleBank.ts"
Cohesion: 0.29
Nodes (10): metronomeSources, noteAudioSources, GuitarSampleZone, ResolvedGuitarSample, resolveGuitarSample(), sampleBank, gainDbToLinear(), ResolvedSampleDescriptor (+2 more)

### Community 33 - "ListeningSessionController.ts"
Cohesion: 0.42
Nodes (3): initialState, calculateRms(), PitchDetectionEngine

### Community 34 - "Listening Mode QA"
Cohesion: 0.25
Nodes (7): Evidence template, Listening Mode QA, Pending on a physical device, Performed, Practice checklist, Studio tuner checklist, Verification status

### Community 35 - "catalog.ts"
Cohesion: 0.06
Nodes (66): Audio and transitions, Offline Practice Catalog, Offline storage decision, arpeggio(), beat(), catalogExerciseById, filterCatalog(), gece (+58 more)

### Community 36 - "PlayerPool"
Cohesion: 0.12
Nodes (9): Automated evidence (2026-10-16), Limits and follow-up, Phase 8B Audio QA, Result, PlayerPool, PlayerPoolEntry, PlayerPoolPolicy, PlayerSlot (+1 more)

### Community 37 - "audioFoundation.test.ts"
Cohesion: 0.22
Nodes (7): assert, entries, externalBase, layerPool, manifestIds, notes, pool

### Community 38 - "Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: Which project areas implement Phase 5 Android readiness, 3D rendering quality, timeline audio reliability, and device QA?, Source Nodes

### Community 39 - "practiceEngine.test.ts"
Cohesion: 0.13
Nodes (14): approaching, assert, leftApproaching, loopDue, loopSnapshot, loopTimeline, released, simultaneous (+6 more)

### Community 40 - "Data flow"
Cohesion: 0.22
Nodes (7): Capability boundary, Data flow, Lifecycle and privacy, Microphone Architecture, Output-interference boundary, Session states, PcmNormalizer

### Community 42 - "practiceMatching.ts"
Cohesion: 0.18
Nodes (9): Algorithm, Deterministic coverage, Limitations, Onset detection, Pitch Detection, Practice matching, ListeningPracticeMatcher, MatchContext (+1 more)

### Community 43 - "practice/types.ts"
Cohesion: 0.27
Nodes (10): TabStripProps, getMetronomeBeatsCrossed(), getMetronomeBeatsForTimelineStep(), COUNTDOWN_MS, Options, NoteHighwayProps, NoteEvent, PlaybackSpeed (+2 more)

### Community 44 - "Audio Asset Licensing and Distribution Attribution"
Cohesion: 0.40
Nodes (4): Audio Asset Licensing and Distribution Attribution, Integrated recordings, Release policy, Researched but not integrated

### Community 46 - "noteAnimation.ts"
Cohesion: 0.25
Nodes (10): Vector3Tuple, clamp01(), DEFAULT_PREVIEW_MS, easeOutCubic(), getNoteAnimation(), getNotePhase(), NoteAnimationState, NotePhase (+2 more)

### Community 47 - "Phase 5 QA Report"
Cohesion: 0.22
Nodes (8): Android readiness, Environment issue discovered, Fixed defects, Pending physical-device gates, Phase 5 QA Report, Scope and baseline, Validation performed, Visual and performance changes

### Community 48 - "Audio Sample Banks"
Cohesion: 0.33
Nodes (5): Audio Sample Banks, Phase 8B distribution, Processing and metadata audit, Runtime, Sources and rights

### Community 49 - "Phase 9 Learning Intelligence"
Cohesion: 0.33
Nodes (5): Deterministic personalization, Phase 9 Learning Intelligence, Practice accounting, Progress, review, and achievements, Validation boundary

### Community 50 - "Curriculum Architecture"
Cohesion: 0.50
Nodes (3): Curriculum Architecture, Player and timeline, Structure

## Knowledge Gaps
- **49 isolated node(s):** `@expo/metro-runtime`, `@types/three`, `expo-asset`, `expo-constants`, `expo-dev-client` (+44 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 411 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-native` connect `practice.tsx` to `sampleBank.ts`, `practice/types.ts`, `package.json`, `listening/types.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `PracticeTimeline` (e.g. with `Runtime` and `Audio and transitions`) actually correct?**
  _`PracticeTimeline` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@expo/metro-runtime`, `@types/three`, `expo-asset` to the rest of the system?**
  _49 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `practice.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05765673175745118 - nodes in this community are weakly interconnected._
- **Why does `PracticeTimeline` connect `PracticeTimeline` to `fretboardMapping.ts`, `catalog.ts`, `practiceEngine.test.ts`, `Phase 8A Audio QA Report`, `practiceMatching.ts`, `practice/types.ts`, `Audio Sample Banks`, `Curriculum Architecture`, `Lesson Progress`, `learningIntelligence.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `fretboardMapping.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0784313725490196 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._