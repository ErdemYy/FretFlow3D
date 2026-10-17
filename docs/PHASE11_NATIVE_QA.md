# Phase 11 Native Runtime QA

## Outcome

Phase 11 fixes the import-time React/R3F incompatibility, isolates Expo Go preview from the native renderer, validates external route identifiers, links the project to EAS, and documents Android/iOS release gates without weakening the production 3D/audio implementation.

## Evidence levels

| Level | Meaning | Phase 11 result |
| --- | --- | --- |
| Static | source, config, dependency and deterministic tests | Passed |
| JavaScript bundle | Metro can resolve and package platform JS/assets | Passed: Android 3,850 modules/152 assets; iOS 3,767 modules/148 assets |
| Native compilation | Gradle/Xcode toolchain compiles a native app | Android EAS development APK passed; iOS not attempted without signing |
| Physical device | GPU, microphone, audio, lifecycle and UX observed on hardware | Not performed |

## Crash evidence

Installed R3F 9.8.1 embedded reconciler version 19.3.0 while Expo 57 installed React 19.2.3. The error happened while evaluating the native R3F import, before route modules completed. R3F is now exactly 9.7.0, whose bundle embeds reconciler 19.2.0. `scripts/validate-runtime-compatibility.mjs` prevents the dependency from drifting back.

## Runtime and lifecycle review

- `GuitarScene` is lazy and protected by an error boundary; Expo Go does not initialize it.
- Production/development builds still load the calibrated real GLBs and full native Canvas.
- `PlayerPool` has bounded voices, retrigger protection, player removal, and idempotent disposal; practice audio clears scheduling on background and unmount.
- Listening PCM remains local/ephemeral, stops on AppState background and unmount, and is never stored in React/Zustand state.
- The shared `PracticeTimeline` remains the only musical clock and pauses across background transitions.
- Unknown pathnames use `+not-found`; lesson, exercise, and catalog IDs must be scalar lowercase slugs, no more than 80 characters, and present in their source authority.
- Backup import remains button-initiated through the native document picker, schema-validated, previewed, and confirmed; there is no URL-fed backup import route.

## Native configuration

Resolved Expo config includes `com.fretflow.mobile` for iOS and Android, `RECORD_AUDIO` and `MODIFY_AUDIO_SETTINGS` on Android, a Turkish iOS microphone purpose string, no background audio/recording, the development client, and internal APK EAS profile. EAS project: `@erdem0w/fretflow-3d`.

## Device QA matrix

Run the following on at least one representative Android and one iPhone development build, in portrait and landscape where supported:

| Area | Required observations |
| --- | --- |
| 3D | both GLBs, switching, gestures, quality levels, clipping, context loss, frame pacing, memory, thermal soak |
| Audio | acoustic/electric recorded zones and fallback, chords, metronome, overlap, speaker/headset/Bluetooth, interruptions |
| Microphone | permission deny/grant/revoke, tuner, Listening Mode, background/unmount stop, latency, echo, confidence rejection |
| Learning | chord markers, timeline/TAB/3D sync, lessons, completion persistence, honest self-report language |
| Content | catalog search/filter/detail, valid and invalid deep links, offline launch |
| Backup | picker, malformed/unknown data, preview/cancel/confirm, share target |
| Accessibility | screen reader, large text, Reduce Motion, focus order, live regions, touch targets, contrast |
| Long session | repeated route/model changes and a 15-minute mixed-use soak with before/after memory and thermal notes |

No FPS, latency, CPU, memory, rendering, or microphone accuracy claim is made until those measurements exist.

## Build record

The source was copied to `C:\Temp\FretFlow3D-phase11-20261017`, dependencies were installed with `npm ci`, and EAS project/signing setup succeeded. The Android SDK 57 internal development APK completed successfully on EAS (build `fd3dab44-f16b-4e17-8880-9a19e72b3b3b`): https://expo.dev/accounts/erdem0w/projects/fretflow-3d/builds/fd3dab44-f16b-4e17-8880-9a19e72b3b3b. It was not installed because no authorized Android device/ADB connection was available.

Both exports completed from that non-OneDrive copy. Each included the acoustic/electric production GLBs and all 100 practice WAVs. Android emitted an 8.1 MB Hermes bundle; iOS emitted 7.9 MB. These results validate JavaScript and asset packaging only.

## Automated gate

- `npm run test:phase11:all`: passed, including TypeScript, ESLint, Phases 2–10, content, assets, recorded-bank, and Phase 11 tests.
- `npx expo-doctor`: 21/21 checks passed.
- `npx expo install --check`: dependencies up to date.
- `git diff --check`: passed; line-ending conversion notices are not whitespace errors.
- Full audit: 12 moderate, 19 high, 0 critical. Production graph: 11 moderate, 19 high, 0 critical. See `DEPENDENCY_SECURITY.md`.

## Graphify status

The incremental code index and changed-document structure were refreshed, then re-clustered: 1,104 nodes, 2,606 edges, and 58 communities. Multigraph diagnostics found no missing/dangling endpoints, duplicate edges, or endpoint-collapse groups. One AST self-loop remains: `normalize` → `normalize` at `src/features/catalog/catalog.ts:53`; source inspection shows this is the string method call `.normalize('NFKD')`, not recursion, so it is reported as an extractor false positive rather than changing correct application code.
