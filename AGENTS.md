This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

## 3D guitar conventions

- Runtime guitar models belong under `assets/models/acoustic/` and `assets/models/electric/`; reference PNGs remain under `assets/images/` and must never be presented as 3D assets.
- Keep asset registration in `src/features/guitar3d/modelRegistry.ts` and model-specific geometry calibration in `modelCalibration.ts`.
- Preserve the source model attribution in `docs/GUITAR_ASSETS.md` whenever an asset is replaced or optimized.
- Run `npm run test:fretboard` and `npm run validate:assets` after changing calibration or GLB files.
- A successful Metro/Android export proves bundling, not native GPU rendering. Validate Expo GL scenes on a physical Android/iOS device before making performance or compatibility claims.

## Practice engine conventions

- `PracticeTimeline` is the only musical clock. 3D markers, TAB, note audio, and metronome must derive from its musical milliseconds; do not add frame-count or component-local playback clocks.
- Validate every exercise with `validateExercise` and preserve standard string numbering (1 = high E, 6 = low E).
- Note targets must reuse `mapFretboardPosition`; never duplicate fret coordinate math in the practice feature.
- Local audio belongs under `assets/audio/practice/`. Preserve licensing documentation and never add unlicensed commercial samples.
- Run `npm run test:phase3` after timeline, note animation, audio registration, TAB, or calibration changes.

## Learning engine conventions

- `src/features/learning/chords.ts` is the only chord-data authority. A chord stores strings in standard order `1..6`; `null` means muted, `0` means open, and fretted strings require finger `1..4`.
- Curriculum content lives in `src/features/learning/curriculum.ts`. Every lesson needs a validated `PracticeExercise` and at least one meaningful `practice` interaction.
- Guided completion is self-reported and must never be described as measured playing accuracy.
- Persisted learning state uses the versioned migration in `src/store/progressSchema.ts`; preserve existing guitar/audio/settings preferences when changing its schema.
- Run `npm run test:phase4` after chord, curriculum, lesson, progress, transition, tempo, or advanced TAB changes.

## Listening engine conventions

- Live listening is optional, foreground-only, off by default, and experimental until validated on physical Android/iOS hardware.
- Raw PCM must remain local and ephemeral; never record, persist, upload, or place it in React/Zustand state.
- `PracticeTimeline` remains the only musical clock. Apply measured/manual capture latency to its musical milliseconds and reset matching after every timeline discontinuity.
- Reject low-confidence or low-energy observations rather than scoring them. Never treat recognition as polyphonic chord detection or overwrite self-reported lesson completion.
- Run `npm run test:phase6` after microphone, pitch, onset, tuner, calibration, listening feedback, or matching changes.

## Graphify

- Before broad architecture searches or large changes, check that `graphify-out/graph.json` is current, then use `graphify query`, `graphify explain`, or `graphify path` to locate the relevant source.
- Treat Graphify as a navigation aid; source files are always the final source of truth.
- After changing indexed code or documentation, run `graphify update .` and update the relevant project docs.
- Run lint, typecheck, and task-specific tests; practice/timeline/audio/TAB/calibration changes require `npm run test:phase3`.
