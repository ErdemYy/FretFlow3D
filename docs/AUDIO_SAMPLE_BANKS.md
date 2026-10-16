# Audio Sample Banks

## Current bank and licensing

FretFlow currently ships **no recorded guitar samples**. All 58 WAV files under `assets/audio/practice/` are original, deterministic waveforms produced by `scripts/generate-practice-audio.mjs`; they are part of this project and require no third-party attribution. Do not market them as studio recordings or realistic multi-samples.

The offline bank contains 28 acoustic-profile and 28 electric-profile mono PCM files covering every chromatic MIDI pitch from E2 (40) through G4 (67), plus two metronome clicks. Every file is 16-bit, 22.05 kHz, mono. The inspected total is 2,034,680 bytes.

## Runtime architecture

- `audioAssets.ts` is the static Expo/Metro asset registry.
- `sampleBankModel.ts` describes pitch range, velocity layers, envelopes, provenance, and safe fallback behavior without importing native assets.
- `sampleBank.ts` binds those descriptors to packaged sources. The present soft/medium/hard layers intentionally point at the same synthesized source; velocity still scales playback volume. Future recorded banks may provide distinct assets per layer without changing `NoteEvent`.
- `PlayerPool.ts` owns overlapping voices and idempotent cleanup. The selected guitar bank is cached for the session and disposed on profile change/unmount.
- A missing pitch is silent rather than being substituted with a wrong neighboring note.

Attack and release values are metadata for bank selection and voice occupancy; Expo Audio still plays the baked WAV envelope. Timing is coordinated by `PracticeTimeline`, but native playback is not sample-accurate.

## Adding real samples later

Only add assets with documented redistribution and commercial-use rights. Record the source, author, license text/link, modification history, pitch, velocity layer, tuning, sample rate, and recording date in this document. Normalize filenames and statically register them; never fetch samples at runtime. Retain the generated bank as an offline fallback.

Before release, test simultaneous chords, fast retriggers, cleanup, route changes, silent mode, interruptions, and audible latency on physical Android and iOS devices.
