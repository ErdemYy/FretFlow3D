# iOS Device Testing

## Current readiness

- Expo SDK 57; iOS bundle identifier `com.fretflow.mobile`.
- Continuous Native Generation: no hand-maintained `ios/` directory.
- `expo-audio` provides the Turkish microphone purpose string. Background playback and background recording are disabled.
- Expo GL, Expo Asset, Expo Audio, Document Picker, Sharing, both registered GLBs, and the packaged WAV banks are part of the native configuration.
- `PracticeTimeline`, audio, and listening sessions stop or reset across background/unmount paths in source. This is not a device result.

Windows can validate Expo config, dependency compatibility, TypeScript, tests, and the iOS JavaScript bundle. Windows cannot run Xcode, an iOS simulator, Instruments, or a locally compiled iOS app.

## Account and signing boundary

The user currently has no paid Apple Developer membership. Do not request or store Apple credentials. A physical-device EAS iOS development build needs Apple signing assets and registered-device provisioning; App Store/TestFlight distribution also requires the relevant paid Apple program access. An iOS Simulator build does not run on the user's iPhone and requires a Mac to use.

When membership and signing are available, use the linked EAS project from a non-OneDrive checkout:

```powershell
npm ci
npx expo-doctor
npx eas-cli@latest build --platform ios --profile development
```

Follow [EAS iOS development builds](https://docs.expo.dev/develop/development-builds/create-a-build/) and [iOS device registration](https://docs.expo.dev/build/internal-distribution/).

## Physical iPhone matrix

Record model, iOS version, build ID, graphics quality, orientation, route, and output device for every result.

- Cold launch and every tab; malformed `fretflow://` routes; foreground/background and force-quit restore.
- Acoustic/electric GLB load, switch, gestures, clipping, context loss, rotation, and 15-minute soak.
- Recorded/fallback guitar notes, chords, metronome, overlap, volume, speaker, wired/USB, and Bluetooth routing.
- Just-in-time microphone denial/grant/revocation; tuner; Listening Mode start/stop; PCM cessation on background/unmount; echo and measured latency.
- Lessons, chord practice, catalog launch, progress persistence, JSON backup picker/import confirmation/share.
- VoiceOver, Dynamic Type, Reduce Motion, contrast, touch targets, safe areas, portrait and landscape.
- Memory, thermal behavior, and frame pacing using Instruments on a Mac. Do not infer these from Metro or an export.
