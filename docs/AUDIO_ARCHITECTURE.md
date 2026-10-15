# Audio Architecture

## Expo Audio

Phase 3 uses `expo-audio` rather than deprecated `expo-av`. Players are created for the selected acoustic/electric profile and removed on unmount or profile replacement. A two-player pool per MIDI pitch allows overlapping retriggers. Metronome accents use separate high/low players. Phase 5 adds a pool-generation guard so an asynchronous seek cannot start a player after its owning pool was disposed.

The session plays in silent mode, does not continue in the background, and mixes with other audio. App backgrounding deactivates Expo Audio and pauses the musical timeline. The config plugin explicitly disables microphone permissions, recording services, and background playback because Phase 3 is playback-only.

## Original offline sound bank

No commercial or downloaded samples are included. `scripts/generate-practice-audio.mjs` deterministically produces original mono PCM WAV files at 22.05 kHz:

- acoustic profile: short plucked additive synthesis;
- electric profile: gently saturated harmonic synthesis;
- high/low synthesized metronome clicks.

Files live under `assets/audio/practice/` and are statically registered, so playback works offline. Phase 4 expands the deterministic acoustic/electric bank to MIDI 40, 43, 45, 47, 48, 50, 52, 55–57, 59–62, and 64–67, covering every chord and authored lesson pitch. This is intentionally a temporary synthesized sound solution, not a claim of sampled-guitar realism.

## Scheduling limitations

The monotonic timeline decides when a note becomes due. Expo Audio then seeks a prepared local player to zero and calls play. Native decoding, bridge/event dispatch, output buffering, and device routing add platform-dependent latency. This implementation is timeline-coordinated but not sample-accurate. Physical Android/iOS measurements are required before defining latency compensation.

Volume is stored globally from 0–100% and affects notes and metronome. Velocity additionally scales note volume.
