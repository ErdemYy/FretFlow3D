# Expo Go Compatibility

## Supported runtime matrix

FretFlow 3D remains on Expo SDK 57 (`expo` 57.0.30), React Native 0.86.3, and React 19.2.3. The installed React Three Fiber package is exactly pinned to 9.7.0. Its bundled reconciler identifies itself as React 19.2.0; R3F 9.8.1 bundled the React 19.3 reconciler and was not compatible with this SDK 57 React line.

Expo Go supports only the current Expo SDK. As of this audit the current Expo documentation is SDK 58, so an up-to-date App Store Expo Go client is not a valid SDK 57 device-validation target. This is separate from the R3F version defect. The supported full-runtime target is an SDK 57 development build or production build.

References: [Expo SDK 57](https://docs.expo.dev/versions/v57.0.0/), [upgrade Expo SDK](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/), [development builds](https://docs.expo.dev/develop/development-builds/introduction/), and [React Three Fiber releases](https://github.com/pmndrs/react-three-fiber/releases).

## Crash diagnosis and fix

The iPhone tunnel crash occurred while evaluating `@react-three/fiber/native` at the top of `GuitarScene.tsx`. The project range had resolved R3F 9.8.1, whose bundled reconciler targets React 19.3, while Expo SDK 57 installs React 19.2.3. The import-time exception prevented Expo Router from evaluating every route that imported the viewport. The reported “missing default export” warnings for Chords, Lesson, Practice, and Studio were therefore cascade diagnostics; those files already had default exports.

Phase 11 applies two defenses:

- R3F is pinned to 9.7.0 and `validate:runtime` asserts the full Expo/React/RN/R3F matrix plus the embedded reconciler version.
- `GuitarViewport` loads `GuitarScene` lazily only in development/production builds. `isRunningInExpoGo()` selects a clear Turkish preview state and prevents the native R3F graph from initializing through the Expo Go path.

The real `Canvas`, GLB models, marker engine, and calibrated scene remain unchanged for development and production builds. The preview is not represented as working 3D.

## Capability table

| Capability | Expo Go preview path | SDK 57 development/production build |
| --- | --- | --- |
| Navigation, curriculum, catalog, progress | Available when the installed Expo Go runtime can load SDK 57 | Available |
| 3D guitar / Expo GL | Intentionally replaced by preview message | Full native implementation |
| Offline guitar samples and metronome | Package API is included in SDK 57 Expo Go; device behavior not validated here | Full implementation; device QA pending |
| `useAudioStream`, tuner, Listening Mode | SDK 57 documents the API as included in Expo Go, but the current Expo Go/SDK mismatch prevents a reliable claim | Native implementation present; physical-device PCM/latency QA pending |
| Document picker and sharing | SDK 57 APIs are included in Expo Go; device behavior not validated here | Native implementation present; device QA pending |

Expo GL must not be tested with legacy remote Chrome debugging because it depends on synchronous native calls. A JavaScript export proves module and asset bundling, not native GL, audio, or microphone behavior. References: [Expo GL 57](https://docs.expo.dev/versions/v57.0.0/sdk/gl-view/), [Expo Audio 57](https://docs.expo.dev/versions/v57.0.0/sdk/audio/), [Document Picker 57](https://docs.expo.dev/versions/v57.0.0/sdk/document-picker/), and [Sharing 57](https://docs.expo.dev/versions/v57.0.0/sdk/sharing/).
