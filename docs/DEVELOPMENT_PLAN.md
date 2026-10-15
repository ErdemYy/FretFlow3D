# Development Plan

## Phase 1 — complete

The approved navigation, screen layouts, cards, color system, settings, and responsive mobile shell remain intact.

## Phase 2 — implemented

- Plus Jakarta Sans heading hierarchy and Manrope body/UI typography
- native Expo GL + React Three Fiber scene without WebView
- real acoustic/electric GLB registration and integrity validation
- model-specific bounds and fretboard calibration
- Explore/Practice camera presets with smooth interpolation
- touch rotation, pinch zoom, reset, and model switching
- six-string standard-tuning mapping, non-uniform fret spacing, MIDI/frequency output, and left-handed mirroring
- selectable string/fret note target with cyan/purple glow
- loading/error states, material cleanup, and configurable quality
- automated type, lint, geometry, asset, Expo Doctor, and Android bundle checks

Physical-device Android and iOS rendering remains a release validation gate and is reported separately from automated bundling.

## Phase 3 — implemented

- monotonic shared musical timeline with countdown, transport, speed, seek, completion, and A–B loop
- calibrated approach/target/release note highway with stable scene objects
- Expo Audio integration and an original offline acoustic/electric synthesized WAV bank
- timeline-coordinated metronome and duplicate-trigger protection
- responsive real-3D Practice screen with functional playback controls
- six-string TAB playhead with simultaneous-note support
- two original validated exercises
- focused timeline, animation, synchronization, and regression tests

Physical Android/iOS validation remains required for audio latency, gesture feel, GPU performance, thermal behavior, and orientation transitions.

## Phase 4 — not started

Phase 4 is **Interactive Guitar Learning, Chord Library, and Structured Lessons**. Its approved scope is:

- a beginner chord library with validated chord definitions and standard string numbering;
- accurate finger placement mapped through the existing shared fretboard coordinate system;
- chord visualization on the existing real acoustic and electric 3D guitars;
- interactive lessons and structured learning paths;
- guided chord-transition exercises driven by `PracticeTimeline`;
- persisted lesson, chord, and learning-path progress;
- improved TAB integration for lesson steps, chord changes, and guided transitions.

Phase 4 completion state represents completion of guided lesson steps and scheduled practice, not verified playing accuracy. Microphone pitch detection, automatic real-performance scoring, and latency-calibrated input analysis are explicitly out of scope. Advanced notation, analytics, and production guitar sample licensing also remain deferred unless separately approved.
