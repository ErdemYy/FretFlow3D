# Audio Sample Banks

## Phase 8B distribution

The app packages 42 recorded guitar WAVs: 21 steel-string acoustic notes derived from Meta Open Sound and 21 hollowbody electric notes derived from Karoryfer Black And Green Guitars. Each profile has seven roots (MIDI 40, 44, 48, 52, 56, 60, 65) and three separately recorded velocity layers. Adjacent roots cover E2–G4 (MIDI 40–67) with at most ±2 semitones of rate shift. The 56 original synthesized note files and two metronome clicks remain as an exact-pitch fallback. No recording is represented as project-original.

The 42 packaged derivatives occupy 15,300,768 bytes. They are PCM 16-bit at the original sample rate and channel count: Meta 48 kHz stereo; Karoryfer 44.1 kHz mono. Archive and per-file source/output SHA-256 values, pitch/layer assignments, original format, and processing gain are in `PHASE8B_AUDIO_PROVENANCE.json`. `scripts/phase8b-recorded-intake.json` is the reproducible import map.

## Sources and rights

- [Meta Open Sound steel guitar](https://github.com/facebookincubator/Meta-open-sound/releases/tag/meta-steel-guitar-v1.0.0): its [repository](https://github.com/facebookincubator/Meta-open-sound) states that CC0 permits commercial redistribution. The release calls the WAV source 24-bit/48 kHz. The published SHA-256 for `meta-open-sound-meta-steel-guitar-wav.zip` matched the downloaded archive: `caaa8a9c07217f4a82d1dfd9f5657c286155464b66bf4dd27797811c2558a909`. [CC0 license](https://github.com/facebookincubator/Meta-open-sound/blob/main/LICENSE).
- [Karoryfer Black And Green Guitars](https://shop.karoryfer.com/pages/free-black-and-green-guitars): its [free-library policy](https://shop.karoryfer.com/pages/free-samples) identifies its free libraries as CC0 and allows reuse in other libraries. The [v1.000 archive](https://github.com/sfzinstruments/karoryfer.black-and-green-guitars/releases/tag/v1.000) includes a CC0 1.0 `LICENSE`; locally measured archive SHA-256: `ba95221d32fb6386c5d0a0799b93904fd55520aca017c5f121da290075c140c0`. Only the green guitar's ordinary twang, first round robin, p/mf/f recordings are used. [CC0 license](https://github.com/sfzinstruments/karoryfer.black-and-green-guitars/blob/main/LICENSE).

CC0 does not require public attribution; these credits remain for traceability. Other candidates are in `AUDIO_ASSET_LICENSING.md`.

## Processing and metadata audit

`node scripts/audit-audio-samples.mjs --intake scripts/phase8b-recorded-intake.json --source-root <source-root>` reads WAVs without changing them and reports PCM format, rate, duration, peak/RMS, leading/trailing silence, suggested trim and gain, root MIDI, pitch zone, velocity layer, embedded WAV `smpl` loops, and sidecar loop/release metadata. `node scripts/render-recorded-samples.mjs scripts/phase8b-recorded-intake.json <source-root> .` creates derivatives from the selected files. Originals are not overwritten. The renderer retains sample rate/channels, converts to PCM 16-bit, trims leading silence with a 3 ms attack margin, caps at 2.6 seconds, fades the final 180 ms, and targets the lesser of -6 dBFS peak and -24 dBFS RMS. There is no tuning, denoising, resampling, or looping. Stage source files outside the repository under intake paths; source archives are not committed.

Meta filename labels use scientific pitch notation. Karoryfer labels are one octave above its SFZ MIDI mapping (`twang_e3` maps to MIDI 40); the intake audit checks this mapping. This is a metadata check, not a spectral tuning measurement. Human listening quality has not been assessed.

## Runtime

`recordedAudioAssets.ts` statically registers the 42 files. `recordedSampleBank.ts` binds each to a verified manifest entry and pitch/layer descriptor. `sampleBank.ts` merges recordings with the Phase 8A synth fallback, preferring eligible recordings and using exact-pitch synthesis if a compatible recording is absent. `usePracticeAudio.ts` remains the only playback engine. Its 28 ms same-note retrigger guard now follows guitar/pitch across velocity layers. Directed strums and arpeggios still come from `PracticeTimeline`.

The WAV's baked attack/fade is authoritative; Expo Audio does not apply zone ADSR. Rate shift changes duration and timbre. Native pitch, loudness, polyphony, latency, routing, and perceived quality require later physical-device listening tests. The synthetic fallback covers MIDI 40–67 for both guitars.
