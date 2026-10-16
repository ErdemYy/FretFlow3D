# Audio Architecture

## Expo Audio

Phase 3 uses `expo-audio` rather than deprecated `expo-av`. Phase 8A formalizes the selected acoustic/electric profile as a licensed sample-zone bank with soft/medium/hard velocity selection, root-note mapping, limited pitch rate, envelope and gain metadata, lazy cache ownership, bounded overlap, retrigger protection, and idempotent cleanup. Metronome accents use separate high/low players. A generation guard prevents an asynchronous seek from starting a player after its owning pool was disposed.

The session plays in silent mode, does not continue in the background, and mixes with other audio. App backgrounding deactivates Expo Audio and pauses the musical timeline. Phase 6 enables foreground microphone permission for the explicitly activated live-listening feature while keeping background recording, recording services, and background playback disabled. See `MICROPHONE_ARCHITECTURE.md` for the separate PCM input path; microphone samples are never routed through the playback pool.

## Original offline sound bank

No commercial or downloaded samples are included. `scripts/generate-practice-audio.mjs` deterministically produces original mono PCM WAV files at 22.05 kHz:

- acoustic profile: short plucked additive synthesis;
- electric profile: gently saturated harmonic synthesis;
- high/low synthesized metronome clicks.

Files live under `assets/audio/practice/` and are statically registered, so playback works offline. Phase 7 fills the chromatic MIDI 40–67 range for both profiles: 56 guitar files plus two clicks, all mono 16-bit PCM at 22.05 kHz. This is intentionally a synthesized fallback, not a claim of sampled-guitar realism. See `AUDIO_SAMPLE_BANKS.md` for provenance and the real-sample extension contract.

## Scheduling limitations

The monotonic timeline decides when a note becomes due. Expo Audio then seeks a prepared local player to zero and calls play. Native decoding, bridge/event dispatch, output buffering, and device routing add platform-dependent latency. This implementation is timeline-coordinated but not sample-accurate. Physical Android/iOS measurements are required before defining latency compensation.

Volume is stored globally from 0–100% and affects notes and metronome. Velocity and per-sample normalization gain additionally scale note volume. Playback rate follows the selected zone with pitch correction disabled; the current exact-pitch synthesized fallback always resolves at rate 1.0.
