# Phase 15 — Cinematic Interactive Practice

## Outcome

Phase 15 replaces the catalog-heavy Practice header with a focused player: back navigation and exercise identity lead directly into the guitar stage, synchronized TAB, timeline, transport, speed/loop controls, and a collapsed advanced panel. Song discovery remains in Songs.

## Camera and model framing

- `cameraPresets.ts` fits the transformed calibration bounding box with the live viewport aspect ratio and the camera's vertical/horizontal field of view.
- Full guitar is the default in Practice for acoustic and electric models. The model center, body, bridge, modeled frets, neck, and headstock share the same fit calculation; no model-specific camera distance constant is used.
- `fretboard` is an optional close view. “Tam gitar” restores the overhead full-instrument view.
- Camera interpolation remains frame-rate independent. Reduced motion switches it to an immediate transition.

## Native interaction

- One-finger drag and pinch-to-zoom remain native scene gestures while playback is not active. Playback/countdown disables camera gestures so an accidental touch cannot disturb the view.
- An invisible, calibrated fretboard interaction plane receives native R3F pointer hits. The hit is transformed back through the current model rotation and resolved to the nearest position by `mapFretboardPosition` through `findNearestFretboardPosition`.
- Tapping previews the resolved standard-tuning MIDI/frequency with the existing practice audio bank and displays the exact contact marker. Left-handed mapping uses the same authority.

## Timeline-driven visual effects

- `PracticeTimeline` remains the only musical clock. `NoteHighway` reads its allocation-free musical milliseconds directly.
- Every `NoteEvent` owns a stable pooled scene node. At onset it creates a cyan localized fret impact and a short vibration highlight on the mapped string. Release lifts the violet note marker and fades restrained gold particles.
- Simultaneous notes render independently, repeated IDs activate at their own start times, and seek/restart/loop discontinuities cannot leave stale imperative effects because all visibility is a pure function of the current musical time.
- Reduced motion preserves onset/readability while removing vibration displacement and travel.

## Runtime boundary

Expo Go does not import the native R3F renderer. It displays an explicit Turkish limitation explaining that GLB rendering, fret/string taps, and note animation require a development or production build. This preview is not evidence of native 3D behavior.

## Performance characteristics

- GLTF loading continues through the R3F loader cache.
- Model/material cloning happens once per loaded model and cloned materials are disposed on unmount.
- Camera calculations reuse vectors and interpolate without React state updates.
- Visual note nodes are mounted once per exercise and mutate existing refs in the frame loop; there is no scene rebuild at onset.
- Instrument-effect calculation is deterministic and allocation-light. No postprocessing or bloom pipeline was added.

## Validation boundary

Automated tests cover portrait/tablet camera-fit behavior, both guitar calibrations, full/focused camera ordering, right/left-handed hit resolution, exact frequency reuse, repeated notes, simultaneous notes, and reduced motion. JavaScript exports prove Metro/module/asset reachability only. Physical Android/iOS QA remains required for actual GL output, complete-guitar framing, touch feel, GPU frame pacing, audio latency, memory, and thermals.
