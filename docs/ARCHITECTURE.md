# Architecture

FretFlow 3D is an Expo Router application organized by product capability. Route modules compose feature APIs; domain rules and reusable components remain outside `src/app/`.

## Runtime flow

1. Expo Router selects a screen from `src/app/` and the tab layout.
2. Screens read persisted preferences and progress through the Zustand store.
3. Catalog, curriculum, chord, and exercise validators protect domain inputs before playback or completion updates.
4. `PracticeTimeline` produces musical milliseconds for TAB, 3D targets, note audio, metronome, looping, and listening alignment.
5. The guitar registry selects an acoustic/electric GLB and its model-specific calibration.
6. Optional listening applies capture latency to timeline time, rejects weak observations, and emits ephemeral feedback.

## Major boundaries

### Navigation

Expo Router owns navigation. Every file in `src/app/` is a route; `_layout.tsx` files define the root and tab navigators. Invalid route parameters resolve to explicit recovery states rather than unsafe mutations.

### Guitar rendering

`src/features/guitar3d/modelRegistry.ts` registers runtime models. `modelCalibration.ts` contains model-specific anchors and orientation. `mapFretboardPosition` is the shared coordinate authority used by practice and chord visualization.

### Practice and audio

The practice engine is deterministic and timeline-driven. Audio pools, metronome playback, TAB state, 3D animation, and listening matches must never create competing clocks. Local audio is statically registered so Metro can bundle it.

### Learning and catalog

Chord definitions and curriculum are centralized, validated data. Catalog publication is a separate rights-aware gate: attribution alone does not grant composition, arrangement, TAB, or recording rights.

### Persistence

Zustand owns application state and AsyncStorage persistence. Schema migrations preserve compatible guitar, audio, settings, learning, and history preferences. Backup imports are validated before mutation.

### Privacy

Listening is opt-in and foreground-only. Raw PCM is local and ephemeral. The feature does not upload recordings, claim polyphonic recognition, or replace self-reported learning completion.

## Validation boundary

Unit/domain suites, Expo linting, TypeScript checking, asset inspection, content validation, and web captures provide source-level evidence. Native GPU rendering, audio routing, microphone behavior, device latency, memory, thermals, and accessibility require physical Android/iOS testing.
