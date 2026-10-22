# FretFlow 3D — Codex Handoff

## Phase 16 product completion (2026-10-22)

The catalog now fails closed on composition, arrangement, recording, territory, and publication rights. Beethoven's `ode-to-joy-beginner` is the sole new recognizable public item: a complete original 62-note guitar arrangement sourced against a public-domain Mutopia score, with no recording, lyrics, scan, or artwork bundled. Songs has featured/recent/beginner/fingerstyle sections, filters, sorting, favorites, progress, offline disclosure, and recoverable empty states. Startup no longer returns a blank view; Studio cards are functional and its inert fret toggle was removed; Profile now shows favorite catalog items. Run `npm run test:phase16:all`. See the four `PHASE16_*` documents. Do not publish pending songs or candidate guitar GLBs, and do not begin Phase 17 automatically.

## Project Identity

FretFlow 3D is a premium Android/iOS guitar learning application built with Expo, React Native, and TypeScript.

## Product Vision

The product combines realistic acoustic and electric 3D guitars, hybrid Explore/Practice cameras, cinematic animated notes, guided musical practice, and a premium Turkish mobile interface.

## Completed Phases

### Phase 1 — complete

Professional React Native frontend and screens, including the tabbed mobile shell, reusable UI components, theme tokens, settings, and responsive layouts.

### Phase 2 — implemented

Premium typography, real acoustic/electric GLB integration, native 3D guitar rendering, hybrid Explore/Practice camera behavior, model calibration, and shared fretboard coordinate mapping.

### Phase 3 — implemented

A shared musical timeline, cinematic animated note highway, original offline audio bank, metronome, playback controls, synchronized six-string TAB, and two validated demo exercises.

### Phase 4 — implemented

A validated 10-chord library, mapped 3D chord layer, five learning paths with 17 interactive lessons, four chord-transition exercises, synchronized advanced TAB modes, progressive tempo tiers, and versioned local progress persistence. Home and Profile now derive learning statistics from stored data and use honest zero states for new learners.

### Phase 5 — source-level readiness implemented; Android device validation pending

SDK 57 development-build configuration, mobile-friendly model-aware lighting/tone mapping, corrected lesson/left-handed/loop timing behavior, guarded audio cleanup, reduced frame allocations, regression coverage, Android QA guidance, and an evidence-based QA report are present. No native APK was produced or installed on the Phase 5 workstation.

### Phase 6 — source implementation complete; microphone device validation pending

Foreground-only live microphone listening, SDK 57 PCM streaming adapter, YIN monophonic pitch detection, onset detection, Studio tuner, experimental timeline-aware Practice matching, calibration persistence, privacy/lifecycle safeguards, and deterministic listening tests are implemented. No real-device microphone, accuracy, latency, or feedback-loop claim has been validated.

### Phase 7 — source implementation complete; device audio validation pending

A typed offline catalog, search/filters/favorites/recents, content details, practice deep links, original strum/arpeggio/scale content, chromatic acoustic/electric synthesized fallback banks, velocity-layer metadata, pooled cleanup, and regression tests are implemented. There are no real recorded guitar samples; native audio quality and performance remain unverified.

### Phase 8A — source implementation complete; recorded-bank and device gates pending

A 58-entry licensing manifest, production eligibility gate, future recorded-zone contract, root-note and ±2-semitone selection, velocity layers, gain/envelope metadata, lazy cached players, 12-voice limit, 28 ms retrigger guard, natural directed strums, full eight-item catalog audit, deterministic cleanup, and cross-phase regressions are implemented. The packaged bank remains synthesized; no third-party or recorded guitar audio was added.

### Phase 8B — recorded bank integrated; device listening gate pending

Meta Open Sound CC0 steel-string acoustic and Karoryfer CC0 hollowbody electric sources were inspected and integrated as 42 processed WAVs: seven root notes and three recorded dynamic layers per guitar. The existing Phase 8A selector prefers the verified recordings within ±2 semitones and retains the 56 exact-pitch synthesized guitar notes as fallback. A non-destructive WAV intake/processing tool reports metadata, pitch/layer zones, peak/RMS, trim/gain recommendations, and SHA-256 provenance. The same-note retrigger guard now spans velocity layers. Native playback, microphone coexistence, and perceived quality remain untested on devices.

### Phase 9 — personalized learning and progress implemented

The existing curriculum now has explicit prerequisites and deterministic Turkish recommendation reasons based on real completion, goals, chord/exercise history, review choices, and recent activity. `PracticeTimeline` separately accounts eligible active wall time without tempo inflation or paused/background time. Schema v5 persists bounded sessions, daily summaries, goals, review choices, and one-time achievements while preserving older preferences and calibration. Practice completion shows a real-data summary; Profile adds daily/weekly progress, consistency, history, milestones, meaningful empty states, and transparent review signals. Listening aggregates remain experimental and never become an accuracy percentage.

### Phase 10 — content tooling, accessibility, and product hardening implemented

Developer-only helpers now author the existing content contracts, and a cross-domain validator checks musical, catalog, curriculum, asset, prerequisite, guitar, TAB, and timing consistency. Settings provides explicit versioned progress JSON export/import using Expo SDK 57 file APIs, with validation, preview, confirmation, dedupe, unknown-ID handling, and single-step state replacement. Schema v6 adds reduced-motion preference while preserving prior data. Shared controls, compact layouts, live states, and the 3D viewport gained targeted accessibility semantics and alternatives. No physical-device functionality claim was made.

### Phase 11 — native runtime stabilization and device readiness implemented

The iPhone tunnel crash was traced to R3F 9.8.1 embedding a React 19.3 reconciler while Expo SDK 57 installs React 19.2.3. R3F is pinned to 9.7.0 with a runtime-matrix validator. Expo Go receives an honest 3D preview state without importing the native renderer; development and production builds retain the real GLB/Expo GL scene. External route IDs are validated, the EAS project is linked, and native QA boundaries are documented in `PHASE11_NATIVE_QA.md`.

### Phase 12 — onboarding, privacy, and release polish implemented

New installs now enter a resumable Turkish onboarding route protected by hydrated schema v7 state; existing persisted users migrate as already onboarded. The flow reuses guitar, learning-goal, and daily-goal authorities, adds skill level, never requests microphone permission, and can be revisited from Settings without deleting progress. Settings exposes privacy/data boundaries and confirmed learning-data clearing, uses granular Zustand selectors, and disables backup controls while busy. Shared buttons, chips, and settings rows provide pressed/disabled feedback. See `ONBOARDING_ARCHITECTURE.md`, `PRIVACY_DATA_INVENTORY.md`, `PHASE12_UX_QA.md`, and `RELEASE_READINESS.md`.

### Phase 13 — comprehensive curriculum expansion implemented

The same five learning paths now contain 33 lessons, up from 17. Twenty new searchable catalog entries and sixteen lesson exercises bring the validated total from 27 to 63 exercises. All new content is original, uses existing authoring/contracts, follows a cycle-free prerequisite graph, and integrates automatically with Home, Lessons, recommendations, review, Songs, Practice, progress, and backups. Historical IDs and user progress are preserved. See `PHASE13_CURRICULUM_QA.md`.

### Phase 14 — security and end-to-end stability hardening implemented

Lesson prerequisites now hold at both route and store boundaries, and Lesson/Practice consistently honor the persisted guitar selection. Progress backups have a pre-parse size cap, deep nested validation, known-content filtering, duplicate protection, and idempotent duration merge. Audio/sample and microphone cleanup failures become safe Turkish states, while player disposal continues after individual native failures. The production 33-lesson/28-catalog/63-exercise corpus is covered by new cross-feature stability tests. See `SECURITY_TRIAGE.md`, `RELEASE_BLOCKERS.md`, and `PHASE14_STABILITY_QA.md`.

### Phase 15 — cinematic interactive Practice implemented; physical visual QA pending

Practice now opens as a focused player instead of rendering the full catalog above the instrument. Both guitars use aspect-aware transformed-bound camera fitting for a default overhead full-instrument view and an optional fretboard focus. Native builds support playback-safe rotate/zoom and calibrated fret/string note preview. A Phase 15 hotfix replaces fragile render-window sampling with retained, cycle-aware visual occurrences, corrects repeated-ID de-duplication, derives visible fretboard surface vectors from calibration, and strengthens cyan impact/string vibration/violet rise/gold release readability. The critical follow-up separates the DOM/WebGL Canvas from the Expo GL/native Canvas; web T1/P2 impact, strike, rise, and release are visually accepted with live diagnostics. Expo Go remains an explicit non-interactive preview, and physical native visual acceptance is still pending. See `PHASE15_CINEMATIC_PRACTICE.md` and `PHASE15_VISUAL_QA.md`.

## Current Architecture

- Routing: Expo Router screens live in `src/app/`; `src/app/_layout.tsx` is the root layout and `src/app/(tabs)/_layout.tsx` defines the tab shell. `src/components/navigation/BottomNav.tsx` renders the custom bottom navigation.
- UI and design system: reusable controls live in `src/components/ui/`; typography, colors, spacing, radii, gradients, and shadows are centralized in `src/theme/tokens.ts`.
- Application state: `src/store/useAppStore.ts` exposes the Zustand store for onboarding, preferences, and versioned, bounded progress events; `progressSchema.ts` owns schema v7 sanitization and migration. `features/progress/backup.ts` owns the separate versioned interchange format and safe merge.
- Learning domain: `src/features/learning/` owns chord contracts, transitions, exercise creation, curriculum, and prerequisite graph. `src/features/progress/` owns deterministic recommendations, review signals, statistics, summaries, and achievement derivation.
- 3D layer: `src/features/guitar3d/GuitarViewport.tsx` owns playback-safe native gestures and loading/error UI. `src/features/guitar3d/GuitarScene.tsx` owns the shared React Three Fiber scene, GLTF scene, calibrated hit plane, lights, aspect-aware camera interpolation, model lifecycle, and note target. `ThreeCanvas.web.tsx` selects DOM/WebGL and `ThreeCanvas.tsx` preserves Expo GL/native rendering. `modelRegistry.ts`, `modelCalibration.ts`, `cameraPresets.ts`, and `types.ts` hold model metadata and scene configuration.
- Runtime and navigation boundaries: `src/features/runtime/` uses `isRunningInExpoGo()` to isolate preview mode; `scripts/validate-runtime-compatibility.mjs` locks the reconciler matrix. `src/features/navigation/routeParams.ts`, `InvalidRouteState.tsx`, and `+not-found.tsx` reject unsafe external identifiers and unknown routes.
- Fretboard mapping: `src/features/guitar3d/fretboardMapping.ts` is the shared authority for string/fret positions, standard-tuning MIDI, frequency, model transforms, handedness, and fretboard anchors. Both Studio and Practice consumers must reuse `mapFretboardPosition`.
- Practice model: `src/features/practice/types.ts` defines `NoteEvent`, `PracticeExercise`, timeline status, and snapshots; `src/features/practice/exercises.ts` contains the validated demo exercises.
- Timeline and event engine: `src/features/practice/engine/PracticeTimeline.ts` is the sole musical clock and the authoritative eligible wall-time counter. `usePracticeTimeline.ts` bridges crossed onsets into bounded `NoteVisualOccurrence` delivery and clears them on discontinuities, while `validation.ts`, `noteAnimation.ts`, `metronome.ts`, and `tabModel.ts` provide deterministic validation and time-derived views.
- Practice presentation: `src/app/(tabs)/practice.tsx` composes the catalog-free active player. `src/features/practice/three/NoteHighway.tsx` renders stable 3D notes, fret impacts, and localized string vibration from pure musical-time state in `instrumentEffects.ts`; `TabStrip.tsx` renders synchronized TAB.
- Audio: `audioAssetManifest.ts` owns provenance/eligibility, `sampleBankModel.ts` owns platform-neutral zone selection, `audioAssets.ts` and `recordedAudioAssets.ts` statically register packaged WAVs, `sampleBank.ts` merges recorded zones with synthesized fallback, and `usePracticeAudio.ts` manages Expo Audio rate/gain, bounded overlap, lifecycle, and metronome playback. `scripts/audit-audio-samples.mjs` and `scripts/render-recorded-samples.mjs` handle non-destructive source intake.
- Catalog: `src/features/catalog/` owns original offline content, validation, indexes, filters, optional chord/strum metadata, and Phase 7 tests. `docs/SONG_CATALOG.md` records schema and storage decisions.
- Content tooling: `src/features/content/authoring.ts` produces existing contracts; `validation.ts` performs cross-domain checks; `scripts/validate-content.ts` validates the actual offline corpus.
- Listening: `src/features/listening/` owns the microphone adapter contract, Expo PCM adapter, normalizer, YIN detector, onset detector, session controller, practice matcher, shared listening UI, and deterministic tests. It does not own a musical clock and reads Practice timing from `PracticeTimeline`.
- Key runtime dependencies: Expo SDK 57, React Native 0.86, React 19, Expo Router, `@react-three/fiber/native`, Three.js, `expo-gl`, `expo-asset`, `expo-audio`, and Zustand.

## Verified Functionality

The repository includes automated checks for strict TypeScript compilation, Expo ESLint rules, fretboard/calibration math, practice timeline and synchronization behavior, skipped-frame occurrence delivery, restart/seek/loop/speed behavior, GLB asset integrity, aspect-aware Phase 15 camera fitting, calibrated visible-surface placement, repeated/chord effects, and reduced-motion behavior. Expo Doctor validates the installed Expo dependency set. A successful bundle or export proves JavaScript/asset integration only, not native GPU or audio behavior.

## Pending Device Testing

Physical Android and iOS rendering and audio validation are not yet complete. Before a release claim, validate GL rendering, real-device audio latency and routing, touch gestures, frame pacing, memory use, thermal behavior, and portrait/landscape transitions on representative devices. Follow `docs/ANDROID_DEVICE_TESTING.md` from a non-OneDrive checkout.

## Known Technical Risks

- Native GPU compatibility
- Audio latency
- 3D performance
- Memory and thermal behavior
- Gesture responsiveness
- App orientation transitions

## Current validation boundary

Phase 15 redesigns Practice while preserving the 33 lessons, 28 catalog items, 63 exercises, progress schema, timeline, and audio pipeline. The complete Phase 2–15 chain, Expo Doctor, dependency compatibility, audits, and clean Android/iOS JavaScript exports are the required source gates. Expo Go intentionally does not start the 3D engine. Native compilation and Android/iOS full-guitar framing, taps, gestures, layout, lifecycle timing, GL, audio, microphone, memory, and thermal behavior remain open physical-device gates.

## Development Rules

- Preserve the approved premium frontend design and Turkish product language.
- Keep the real acoustic/electric GLB guitars and their attribution; do not replace them with static images.
- Keep `PracticeTimeline` as the only musical clock. Audio, 3D notes, metronome, and TAB must derive from its musical milliseconds.
- Reuse `mapFretboardPosition`; do not duplicate fret-coordinate calculations.
- Keep Graphify development-only. Do not add it to `package.json` or the React Native runtime.
- Update architecture documentation and tests whenever their corresponding behavior changes.

## How to Continue

### Visual redesign discovery prototype

Replacement integration (2026-10-21) is available in `/performance-lab`: RedGreg acoustic and rarerex Explorer with 1K PBR textures, old/new switching, HDRI/PMREM lighting, separate candidate calibration, musical-time string oscillation, and frozen onset/rise review. See `docs/NEW_GUITAR_ASSET_EVALUATION.md` and `docs/new-guitar-assets/` for hashes, source licenses, validation and desktop/phone/tablet WebGL captures. Candidate binaries remain ignored and use a fixed-file Metro development endpoint; a release export retained only the original two GLBs and 100 WAVs. Originals and existing @expo/ngrok edits are preserved. No production model promotion or commit was made. Commercial redistribution safeguards, physical-device validation and user visual approval remain open.

The development-only route `/performance-lab` now demonstrates the proposed next visual direction without changing production Practice behavior. It uses the real GLBs, six calibrated dynamic string ribbons, fret-to-bridge/open-string vibration, restrained fret contact, a rising musical-note glyph, chord testing, adaptive full/close cameras, intensity controls, and timeline-based slow motion. See `docs/VISUAL_REDESIGN_PROTOTYPE.md` and `docs/visual-prototype/` for the asset audit, architecture recommendation, replacement requirements, and actual WebGL captures. The acoustic model is an interim prototype asset; the electric model needs replacement for a premium result. Physical Android/iOS validation is still pending.

1. Open the repository root and read `AGENTS.md`, this handoff, and `git status --short` before changing files. Preserve all existing user changes.
2. Confirm Graphify is available with `graphify --version`. The project integration is in `.codex/skills/graphify/`, and generated navigation data is in `graphify-out/`.
3. Check for a pending semantic refresh with `graphify check-update .`. For a codebase question, start with `graphify query "<question>"`; use `graphify explain "<symbol>"` for a focused view and `graphify path "<A>" "<B>"` for a relationship. Verify conclusions in the actual source files.
4. If indexed source or docs change, run `graphify update .`. Rebuild/export only when the report or interactive visualization needs regeneration.
5. Before handoff, run `npm run test:phase14:all`, `npm run doctor`, both npm audits, and Android/iOS JavaScript exports from a non-OneDrive copy. Verify that exports list both production GLBs and 100 practice WAVs; a bundle containing only Expo Router assets is invalid. JavaScript export is not native validation.
6. Treat physical-device Android/iOS validation as a separate release gate. Do not claim native rendering, performance, gesture, thermal, or audio-latency success from bundling alone.
7. This checkout is under OneDrive and Metro omitted route/assets when files were reparse-point placeholders. Use a normal local clone/copy with `npm ci` for Android work.
8. Follow `docs/PHASE15_VISUAL_QA.md`, `docs/RELEASE_BLOCKERS.md`, `docs/PHASE11_NATIVE_QA.md`, and the platform guides for native gates, `docs/LISTENING_MODE_QA.md` for microphone validation, and the Phase 8B provenance docs for samples. Do not begin Phase 16 without an explicit request.
