# Phase 5 QA Report

## Scope and baseline

Phase 5 started from clean commit `66974b980f2c089013bc3b5e18a77c3e52c63c6d`. Production acoustic/electric GLBs, their calibration, attribution, the approved UI, and the Phase 4 learning model were preserved. Microphone analysis and commercial features remain out of scope.

## Source audit results

- All 3D teaching surfaces use `GuitarViewport`/`GuitarScene` and the production models in `modelRegistry.ts`.
- Hero PNGs remain UI/reference artwork only and are not substituted for runtime 3D.
- Fretboard targets, chord markers, and highway targets still derive from `mapFretboardPosition`.
- `PracticeTimeline` remains the sole musical clock.
- Screen routes, safe-area wrapper, scrolling shell, loading/error UI, and persisted progress paths were inspected.

## Fixed defects

1. Lesson 3D focus selected the first historical note instead of the latest event at the current timeline position. Both Practice and Lessons now use one allocation-free selector.
2. Note approach-lane offsets did not mirror in left-handed mode. The trajectory now mirrors with the calibrated target.
3. Metronome crossings were lost when an A–B loop wrapped because the musical time moved backward. Loop-aware crossing now evaluates both sides of the wrap.
4. A loop anchor near exercise end could create an invalid range beyond duration. Loop creation is now clamped.
5. Loop-end notes/clicks could collide with loop-start events. The end boundary is now exclusive and the start boundary inclusive.
6. Lesson/highway frames allocated full timeline snapshots for every animated note. The render path now reads the scalar musical position directly.
7. An async audio seek could resolve after its player pool was disposed. A generation guard prevents stale playback and reports native promise failures.
8. Guitar model switches could retain the previous ready state. Readiness and errors are keyed to the active model type.

## Visual and performance changes

- Added acoustic/electric-aware key, rim, and fill colors while preserving the dark studio composition.
- Replaced high ambient illumination with a hemisphere studio fill and restrained direct lights.
- Enabled sRGB output and ACES filmic tone mapping for controlled highlights.
- Reduced target/highway emissive intensity and removed the per-target point light.
- Reduced Medium/High pixel ratios to `1.35`/`1.75`; Low remains `1.0`.
- High quality retains shadows with an explicit 1024² map; lower tiers avoid shadow rendering.
- GLTF source geometry/textures remain loader-cached; per-instance cloned materials are disposed on unmount.

These are source-level quality/cost improvements, not measured visual or FPS claims. Real-device verification is still required.

## Android readiness

- Added SDK-compatible `expo-dev-client`.
- Added an EAS `development` profile that produces an internal-distribution APK.
- Confirmed application ID `com.fretflow.mobile`, orientation `default`, no microphone/recording/background-audio permission, and resolved `MODIFY_AUDIO_SETTINGS`.
- Metro recognizes `glb`, `gltf`, and `bin`; WAV is in Expo's default asset extensions.
- A non-OneDrive Android export included both production GLBs and all 38 offline WAVs.

No native APK was built or installed. The workstation had no Java, Android SDK, or ADB, and `npx eas-cli@latest whoami` returned `Not logged in`.

## Environment issue discovered

The repository is under OneDrive and its source plus `node_modules` are reparse-point placeholders. Metro produced an apparently successful 1,145-module bundle with an empty Expo Router context and no app GLB/WAV assets. A fresh copy under `%LOCALAPPDATA%\Temp` installed with `npm ci` produced the correct 3,751-module/90-asset export.

Device work must use a normal local checkout or a OneDrive configuration that removes Files On-Demand reparse placeholders. A successful small bundle from the current OneDrive path is not accepted as validation.

## Validation performed

- `npm run test:phase4`: passed (TypeScript, ESLint, fretboard, practice, GLB, learning tests).
- Added regressions: current note selection, left-handed approach mirroring, loop-boundary metronome, bounded loop creation, inclusive-start/exclusive-end event behavior.
- `npm run doctor`: 21/21 passed after `npx expo install --fix` aligned Expo and Expo Router SDK 57 patches.
- `npx expo export --platform android`: passed in a non-OneDrive diagnostic copy with application routes and required assets.
- `npm audit --omit=dev`: 29 findings (10 moderate, 19 high), mostly SDK/Metro/React Native transitive advisories. Suggested automatic fixes require incompatible major changes, so no forced audit fix was applied.

## Pending physical-device gates

- APK generation and installation
- Expo GL context creation and both model renders
- embedded texture/material fidelity
- camera clipping, marker alignment, gestures, and orientation changes
- native audio routing, overlap, timing, and latency
- frame pacing, GPU time, memory retention, thermals, and a 15-minute soak
- all screen navigation, touch, typography, persistence, and empty-state checks

See `docs/ANDROID_DEVICE_TESTING.md` for exact commands and acceptance steps.
