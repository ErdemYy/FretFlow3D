# Development Plan

## Phase 16 — implemented, release gates pending (2026-10-22)

Phase 16 adds a rights-gated playable catalog, the first verified recognizable public-domain work, complete Songs discovery/recovery states, startup loading UI, repaired Studio actions, favorite-song profile integration, route interaction inventory, and Phase 16 validation. See `PHASE16_PRODUCT_COMPLETION.md`, `PHASE16_SCREEN_COVERAGE.md`, `PHASE16_SONG_RIGHTS.md`, and `PHASE16_VISUAL_QA.md`. Candidate replacement guitars remain development-only. Physical Android/iOS QA and final legal/release review remain blockers; Phase 17 has not started.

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

## Phase 5 — source-level readiness implemented; device gate pending

- SDK 57 development client and internal APK EAS profile
- Android package, permission, orientation, audio-plugin, Metro GLB, and embedded-asset audit
- model-aware mobile studio lighting, sRGB/ACES output, restrained marker glow, and balanced DPR tiers
- fixed lesson current-note focus, left-handed note trajectory, loop-boundary notes/metronome, bounded loop creation, model loading state, and stale async audio playback
- allocation-free musical-time reads for frame-driven 3D notes
- Android device setup, installation, Metro, logcat, profiling, soak, and functional-screen checklist
- Phase 5 QA report with performed versus pending evidence

A native Android build was not produced on the Phase 5 workstation: Java, Android SDK, and ADB were absent, and EAS CLI was not authenticated. The project must be tested from a non-OneDrive checkout because Files On-Demand reparse placeholders caused Metro to omit application routes and runtime assets. Physical-device rendering, audio, gestures, frame pacing, memory, and thermal behavior remain release gates.

## Phase 6 — source implementation complete; microphone device gate pending

- optional **Canlı Gitar Dinleme**, off by default with just-in-time microphone permission;
- SDK 57 `useAudioStream` adapter, local-only PCM normalization, bounded processing, and lifecycle cleanup;
- YIN monophonic guitar pitch detection with confidence/RMS rejection and Turkish note output;
- energy/stability/retrigger-based onset detection;
- standard EADGBE tuner integrated into Studio;
- experimental Practice listening mode synchronized only to `PracticeTimeline`, including latency/speed/tolerance handling and discontinuity resets;
- separate guided-audio and metronome controls plus headphone guidance;
- versioned, non-sensitive local calibration settings;
- deterministic harmonic PCM, onset, matcher, permission, cleanup, and conversion tests.

Physical-device microphone delivery, pitch accuracy, cents accuracy, latency, echo behavior, CPU cost, and Android/iOS compatibility remain unverified. Recognition does not replace or modify self-reported learning completion.

## Phase 7 — source implementation complete; audio/device quality gate pending

- typed, validated offline catalog with eight original Turkish exercises across songs, melodies, rhythm, scales, and structured practice;
- search plus difficulty, guitar, category, favorite, and recent-item flows;
- catalog detail route with local guitar illustration, metadata, chord/strum summary, TAB preview, suggested speed, and direct practice launch;
- directed down/up strums, simultaneous chord voices, arpeggios, and metronome-compatible `NoteEvent`s on the shared timeline;
- complete E2–G4 chromatic synthesized fallback banks for acoustic/electric profiles;
- velocity-layer/sample provenance contract, two-voice caching, and deterministic resource cleanup tests;
- progress schema v4 for recent catalog IDs while preserving Phase 6 calibration and all earlier preferences;
- explicit licensing and SQLite/offline-storage decisions.

No real recorded sample library was added. Physical-device timbre, latency, polyphony, interruption, memory, and performance validation remains required.

## Phase 8A — source implementation complete; recording/device gates pending

- source-of-truth provenance manifest and production license eligibility gate for all 58 packaged WAV assets;
- recorded-sample-ready root notes, pitch zones, three velocity layers, ±2-semitone limit, envelope metadata, and gain normalization;
- safe exact-pitch synthesized fallback with no invented recordings or distant-note substitution;
- lazy resource caching, 12-active-voice ceiling, 28 ms repeated-note guard, background activity reset, and idempotent disposal;
- natural 18 ms down/up strum ordering and chronological arpeggio validation on the shared `PracticeTimeline`;
- expanded validation of all eight original catalog entries and Phase 6 listening/lesson/persistence regression coverage;
- licensing/attribution policy and a source-level Phase 8A QA report.

No recorded or third-party assets were added in Phase 8A. Physical Android/iOS audio quality, timing, routing, memory, microphone coexistence, and performance remain explicit release gates.

## Phase 8B — recorded-source integration implemented; device listening gate pending

- 42 processed CC0 guitar recordings from Meta Open Sound steel-string acoustic and Karoryfer hollowbody electric libraries, with 7 root pitches and 3 true dynamic layers per profile;
- documented original source URLs, commercial redistribution evidence, archive SHA-256, per-file source/output SHA-256, and non-destructive processing history;
- WAV intake tools for RIFF/PCM metadata, sample rate, root MIDI/source-label validation, ±2 pitch zones, peak/RMS, gain/trim recommendations, loop/release metadata, and velocity assignment;
- static Metro registration through the Phase 8A bank, recorded-first zone choice, exact-pitch synthesized fallback, and same-note retrigger protection across dynamic layers;
- automated recording metadata, licensing, zone, fallback, and cross-phase regression checks.

The recorded derivatives are source-verified and packaged, but no human listening or physical-device audio test was performed. Pitch purity, perceived timbre, sample-rate playback, polyphony, output latency, memory, thermal behavior, and microphone coexistence require a later device QA phase.

## Phase 9 — personalized learning and progress implemented

- explicit prerequisite graph across all 17 lessons;
- deterministic, explainable Turkish next-lesson ranking from completion, goals, practiced chords, repeated exercises, explicit review choices, and recent activity;
- `PracticeTimeline` active wall-clock accounting that excludes countdown, pause, background, idle, and completion while remaining independent of playback speed;
- bounded persisted practice history, 90-day summaries, daily goals, learning goals, and real-event statistics;
- completed-session summary with exercise, actual active duration, speed, covered strings, optional confident experimental listening aggregate, and next lesson;
- transparent review signals for prerequisites, repeated incomplete sessions, long gaps, explicit repetition, and sufficiently confident experimental listening observations;
- one-time achievements for real lesson/session/day/path events;
- schema v5 migration preserving guitar/audio/settings/favorites/catalog/calibration and all earlier progress;
- upgraded Home/Profile experiences with premium dark styling and honest loading/error/empty semantics;
- deterministic Phase 9 tests plus the complete Phase 2–8B regression chain.

Physical-device lifecycle timing, layout, accessibility, performance, and native persistence remain postponed with the existing iOS/Android device gates.

## Phase 10 — content tooling, accessibility, and product hardening implemented

- developer-only typed authoring helpers for original exercises, melodies, chord/rhythm work, scales, structured lessons, and catalog metadata without a duplicate runtime model;
- cross-domain validation for IDs, timing, MIDI/tuning, string/fret/TAB, overlaps, chord events, handed mapping, prerequisites/cycles, assets, and guitar compatibility;
- user-initiated versioned progress export/import with schema checks, preview, confirmation, duplicate-session prevention, unknown-ID reporting, and one-step validated merge;
- schema v6 reduced-motion persistence plus OS preference support, spoken 3D alternatives, semantic controls/status, larger touch targets, safe-area-aware scrolling, and compact wrapping;
- deterministic Phase 10 tests, complete Phase 2–9 regression, dependency review, Expo Doctor, asset/audio validation, and non-OneDrive platform exports.

Physical Android/iOS validation remains required for picker/sharing, accessibility services, large text, notches, landscape, GL/audio behavior, lifecycle cleanup, and performance. The deferred Expo Go crash was not investigated or changed.

## Phase 11 — native runtime stabilization and device readiness implemented

- traced the iPhone import failure to R3F 9.8.1's React 19.3 reconciler running against Expo SDK 57's React 19.2.3;
- pinned R3F 9.7.0 and added an installed-bundle compatibility validator;
- preserved the full native GLB renderer while lazy-loading it behind an official Expo Go distinction and honest Turkish preview state;
- validated SDK 57 Expo Audio, PCM, picker, sharing, Expo GL, Metro, identifiers, microphone permissions, and CNG configuration;
- added scalar slug and known-ID boundaries for lesson, practice, and catalog deep links plus a safe unknown-route screen;
- linked the EAS project and exercised the Android development APK workflow from a non-OneDrive build copy;
- reviewed 31 audit findings without incompatible Expo/RN/R3F downgrades or force fixes;
- added platform, Expo Go, dependency-security, native, lifecycle, accessibility, and soak QA guidance.

JavaScript bundles and cloud compilation remain distinct from physical-device validation. Real Android/iPhone testing is still required for GL, audio/microphone behavior, latency, routing, gestures, accessibility services, frame pacing, memory, thermal behavior, picker/sharing, and soak stability.

## Phase 12 — premium UX polish and release readiness implemented

- resumable six-step Turkish onboarding with guitar, skill, learning-goal, daily-goal, and optional microphone education;
- protected first-launch routing, legacy-user-safe schema v7 migration, Skip/completion behavior, and Settings re-entry;
- Settings controls for onboarding preferences plus explicit privacy copy and confirmed preference-preserving learning-data clearing;
- shared pressed/disabled feedback and targeted semantic/accessibility improvements;
- granular Settings store subscriptions and documented performance evidence without unmeasured device claims;
- Phase 12 regression tests, privacy/data inventory, onboarding architecture, UX QA, and release-readiness gates.

Physical Android/iOS layout, accessibility-service, persistence, GL/audio/microphone, performance, memory, thermal, and soak validation remain mandatory before release. Store submission and compliance declarations remain out of scope.

## Phase 13 — comprehensive curriculum and original practice content implemented

- expanded the existing five learning paths from 17 to 33 lessons with coherent beginner and early-intermediate prerequisites;
- added 36 fully typed original exercises: 16 lesson practices and 20 searchable catalog entries;
- covered posture, fretting pressure, finger independence, additional open chords/transitions, rhythmic subdivisions, coordination, scales, alternate picking, arpeggios, and combined performance;
- preserved every historical lesson/catalog/exercise ID and the existing progress, recommendation, PracticeTimeline, TAB, 3D, listening, backup, and recorded-audio architecture;
- added exact scope, musical correctness, prerequisite-cycle, catalog association, and migration compatibility tests.

Physical-device teaching UX, audio quality, timing feel, accessibility, rendering, memory, and thermal behavior remain unverified. Completion is still guided self-reporting rather than measured playing accuracy.

## Phase 14 — security and end-to-end stability hardening implemented

- enforced lesson prerequisites at route and state boundaries without invalidating historical completions;
- preserved the user's acoustic/electric preference consistently across Lesson, Practice, audio, calibration, and 3D;
- deeply validated bounded backups, filtered unknown content, deduplicated sessions, and prevented repeated-import duration inflation;
- made missing audio, player cleanup, and listening shutdown failures safe and user-visible;
- added production-corpus learning integrity, recommendation, TAB/mapping, timeline, idempotency, migration, backup, audio, and listening tests;
- performed advisory reachability triage without incompatible SDK downgrades or forced fixes;
- documented the remaining signing, deep-link, native integration, and physical-device release blockers.

Physical Android/iOS GL, audio, microphone, latency, accessibility-service, picker/share, memory, thermal, and soak testing remain mandatory. Native compilation and store submission are not claimed by this source phase.

## Phase 15 — cinematic interactive Practice source implementation complete; device gate pending

- replaced the active player's full exercise catalog with compact exercise identity and moved player options into a collapsed advanced panel;
- made the immersive guitar stage the dominant Practice surface, followed by synchronized TAB, progress, transport, speed, and loop controls;
- changed the default Practice camera to a true overhead full-model fit derived from transformed GLB bounds, viewport aspect ratio, and field of view;
- added an optional fretboard focus and one-action return to full guitar;
- added playback-safe rotate/zoom gestures plus calibrated native string/fret hit preview with standard tuning, frequency, and left-handed support;
- added timeline-derived cyan fret impacts, localized string vibration, violet rising notes, and restrained gold release particles for single notes, repeated notes, arpeggios, and chords;
- preserved the Expo Go/native renderer boundary and clarified the Turkish limitation state;
- added deterministic Phase 15 camera, hit mapping, repeated-note, chord, and reduced-motion tests without changing progress schema, exercise data, audio scheduling, or the `PracticeTimeline` authority.

Physical Android/iOS GL framing, tap accuracy, gesture feel, audio/visual latency, frame pacing, memory, thermal behavior, and final portrait/tablet layout remain required. JavaScript exports are not native visual verification.
