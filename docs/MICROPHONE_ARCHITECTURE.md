# Microphone Architecture

## Capability boundary

Phase 6 uses the `expo-audio` `useAudioStream` API shipped with Expo SDK 57 (`expo-audio` 57.0.5). This is microphone PCM capture, not `useAudioSampleListener`, which samples an app audio player. The installed Android implementation uses `AudioRecord`; iOS uses `AVAudioEngine`. Both send actual sample rate, channel count, an `ArrayBuffer`, and a stream-relative timestamp. The web implementation is a non-capturing stub and is reported as unavailable.

This source-level confirmation does not prove that a specific Android or iOS device can start or sustain the stream. A development build and physical-device QA remain mandatory.

## Data flow

1. `useExpoMicrophoneInput` owns the SDK 57 stream hook and implements `MicrophoneInputAdapter`.
2. A user press calls `ListeningSessionController.start`; only then is permission checked and, if still askable, requested.
3. The adapter requests mono, 48 kHz, float32 PCM. Hardware may return a different rate, which is read from every buffer.
4. `PcmNormalizer` converts supported float32/int16, interleaved mono/stereo input into a reused mono workspace.
5. `PitchDetectionEngine` and `OnsetDetectionEngine` consume one bounded native buffer at a time. A processing guard drops overlapping buffers instead of building an unbounded queue.
6. React receives only compact observations, onset events, input level, error state, and a dropped-buffer count. Raw PCM never enters application state.

## Lifecycle and privacy

- Listening is off by default and never starts on navigation or application launch.
- PCM is processed locally and discarded; no file recorder, upload, analytics payload, or raw-audio persistence exists.
- The visible **Durdur** action, screen unmount, and application backgrounding stop the stream and release native resources.
- Background recording and background playback remain disabled in the Expo config plugin.
- Android receives only `RECORD_AUDIO` plus the module's normal audio-settings permission. No microphone foreground service is configured.
- iOS receives a Turkish `NSMicrophoneUsageDescription` through the config plugin.

## Session states

The controller exposes `idle`, `requesting-permission`, `listening`, `denied`, `unavailable`, and `error`. Denial never starts capture. Revocation or native start failure produces a friendly error and performs cleanup. The controller and adapter interfaces are independently testable with a fake native backend.

The installed iOS stream implementation selects an `AVAudioSession` recording category internally. Coexistence with guided playback must therefore be verified on hardware; muting guided guitar audio is the safest current option. No duplex-routing guarantee is made.

## Output-interference boundary

Phone-speaker note samples and metronome clicks can be captured by the microphone. Listening Mode therefore recommends headphones and provides separate controls for guided guitar audio and metronome. This is mitigation, not a claim of acoustic echo cancellation.

Official SDK reference: <https://docs.expo.dev/versions/v57.0.0/sdk/audio/>
