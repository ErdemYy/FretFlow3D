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
- `usePracticeTimeline` converts every due timeline event into a uniquely identified `NoteVisualOccurrence`. Occurrences retain their real trigger time, so skipped render frames cannot erase an onset and identical source IDs can repeat safely.
- At onset each occurrence creates a bright cyan localized fret pulse, an energy ring, and a short displaced string segment. Release lifts a violet marker/trail and fades restrained gold particles.
- Simultaneous notes render independently. Pause/resume retains musical-time state, while seek/restart/loop/exercise discontinuities clear stale occurrences before a new cycle begins.
- Reduced motion preserves onset/readability while removing vibration displacement and travel.

## Phase 15 visual-response hotfix

The first Phase 15 implementation computed visibility from narrow time windows on the exercise note list. A delayed frame could step across an entire window, and timeline de-duplication by `event.id` could suppress a later musical occurrence. In addition, the impact torus was oriented edge-on to the overhead camera and the original scale/opacity was too subtle in the full-guitar fit.

The hotfix makes delivery edge-triggered and rendering duration-based:

- `PracticeTimeline.collectDue` detects every crossed onset and de-duplicates by source index, ID, and start time.
- The React bridge retains a bounded occurrence queue with cycle-aware reset semantics.
- `getFretboardSceneFrame` derives neck, lateral, and visible surface-normal vectors from the production calibration transform; no screen-space or duplicate fret math is used.
- Effects are lifted above the visible fretboard face, use camera-facing ring orientation, depth-independent basic materials, explicit render order, and a larger full-camera scale.
- Development builds expose **3D Tel Efektini Test Et** plus platform/renderer identity, musical time, last note, string/fret, trigger timestamp, received/active counts, and real mount/error diagnostics. These controls are excluded from production.

### Critical web viewport correction

The second visual-acceptance pass proved that the event pipeline was complete: `PracticeTimeline`, the retained occurrence queue, `GuitarViewport`, `GuitarScene`, and `NoteHighway` all reported the same active event. The geometry was alive, opaque, and inside the camera frustum, but the web pixels were displaced because `GuitarScene` mounted the native R3F Canvas entry on web. Earlier hotfixes improved event retention and effect readability, but could not correct that platform Canvas/viewport mismatch.

`ThreeCanvas.web.tsx` now selects the DOM/WebGL `@react-three/fiber` Canvas, while `ThreeCanvas.tsx` preserves the existing `@react-three/fiber/native` Expo GL path for Android and iOS. The shared scene, GLB models, timeline, mapping, and effects remain unchanged. On `http://localhost:8081/practice`, the real R3F/WebGL scene was visually verified before, during, and after the developer test at T1/P2: cyan impact, white string strike, violet rising note, and gold particles changed rendered pixels at the calibrated low-fret target.

The development-only control is now labeled **3D Tel Efektini Test Et**. Its diagnostic panel reports platform, runtime and renderer implementation, scene mount/error state, timeline status and musical time, latest NoteEvent/string/fret, occurrence and renderer-received counts, and active/expected effect counts. The slowed developer replay still uses `PracticeTimeline` musical milliseconds; production playback timing is unchanged.

## Runtime boundary

Expo Go does not import the native R3F renderer. It displays an explicit Turkish limitation explaining that GLB rendering, fret/string taps, and note animation require a development or production build. This preview is not evidence of native 3D behavior.

The web development route uses the genuine DOM/WebGL R3F renderer. Native development and production builds use the Expo GL/native R3F renderer. Web visual acceptance does not substitute for physical Android/iOS validation.

## Performance characteristics

- GLTF loading continues through the R3F loader cache.
- Model/material cloning happens once per loaded model and cloned materials are disposed on unmount.
- Camera calculations reuse vectors and interpolate without React state updates.
- A bounded occurrence queue mounts only delivered effects; animation then mutates existing refs in the frame loop without React state updates per frame.
- Instrument-effect calculation is deterministic and allocation-light. No postprocessing or bloom pipeline was added.

## Validation boundary

Automated tests cover skipped frames, exactly-once occurrence delivery, pause/resume, restart, seek, speed, A–B loops, chords, repeated IDs, portrait/tablet camera-fit behavior, both guitar calibrations, open/first/12th/highest frets, right/left-handed mapping, visible-surface offsets, and reduced motion. JavaScript exports prove Metro/module/asset reachability only. Physical Android/iOS QA remains required for actual GL output, complete-guitar framing, effect visibility, touch feel, GPU frame pacing, audio latency, memory, and thermals.
