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

## Phase 4 — implemented

- one validated source of truth for 10 beginner chords, including pitches, six-string states, finger numbers, Turkish teaching copy, mistakes, tips, and original local previews;
- chord markers, open/muted indicators, and finger digits mapped onto both production guitars through `mapFretboardPosition` with left-handed mirroring;
- five learning paths and 17 original interactive lessons with real exercises;
- four guided chord transitions (Em→Am, Am→C, C→G, G→D) with computed—not guessed—stationary fingers;
- lesson player with 3D, TAB, and split modes, previous/next steps, seeking, looping, playback, chord inspection, and self-reported completion;
- timeline-synchronized six-string TAB with chords, simultaneous notes, upcoming states, horizontal scrolling, and tap-to-seek;
- 50/60/75/90/100% tempo ladder with persisted selected and completed tiers;
- versioned Zustand/AsyncStorage progress, safe migration, empty-state UX, and real-data Home/Profile integrations.

Physical Android/iOS validation remains required for 3D marker legibility, audio latency, gesture feel, GPU performance, memory, thermal behavior, and orientation changes. Completion records guided/self-reported activity only; microphone scoring and automatic playing-accuracy claims remain out of scope.
