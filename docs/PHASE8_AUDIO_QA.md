# Phase 8A Audio QA Report

## Scope and result

Phase 8A hardens the offline audio architecture and content validation without adding or inventing recorded samples. Source-level validation passes for manifest policy, pitch/velocity selection, synthesized fallback, voice and retrigger limits, strum/arpeggio order, eight-item catalog integrity, cleanup, lessons, persistence, and Phase 6 listening regressions.

## Automated evidence

- `npm run test:phase8a`: TypeScript, ESLint, fretboard/GLB assets, practice, learning, Expo Doctor, listening, catalog, and new audio-foundation tests.
- `npm run validate:assets`: production guitar GLB integrity.
- Android JavaScript export from a normal local filesystem: verifies Metro bundling and packaged routes/assets only.
- `git diff --check`: whitespace integrity.

The audio-foundation suite verifies 58 manifest entries, production eligibility rules, three velocity bands, ±2-semitone maximum zone shifting, recorded-source preference with safe synthesized fallback, gain conversion, lazy caching, a 12-voice runtime policy, 28 ms repeated-note guard, deterministic cleanup, down/up strokes, arpeggio chronology, and all eight catalog entries.

## Listening and lifecycle boundary

The playback bank remains separate from the foreground-only microphone pipeline. No PCM is persisted, uploaded, or placed in React/Zustand state. Guided-audio mute still gates note playback; the metronome, speed changes, A–B loops, pitch matching, and tuner retain their Phase 6 contracts. Backgrounding resets player activity, deactivates the audio session, and pauses the shared `PracticeTimeline` flow.

## Deferred physical-device checks

Physical Android/iOS testing is explicitly postponed. A successful export does not prove native decoding, perceived timbre, output latency, simultaneous-voice behavior, interruption recovery, microphone echo isolation, memory, thermal load, or GPU compatibility. Before release, test headphones and speakers, silent/interruption modes, route changes, fast chords, sustained playback, background/foreground transitions, tuner/listening coexistence, and low/mid/high-tier devices.

## Known limitations

The current bank is synthesized and its three logical velocity layers reuse the same pitch file with gain/envelope metadata. Expo Audio scheduling is timeline-coordinated but not sample-accurate. ADSR fields guide selection and voice occupancy; the baked WAV envelope remains authoritative. Real recorded banks require human license verification, loudness/tuning QA, device listening tests, and static Metro registration.
