# Phase 8B Audio QA

## Result

The app now packages 42 verified CC0 recorded WAV derivatives (21 acoustic, 21 electric) through the existing Phase 8A audio bank. Three distinct velocity recordings and seven root zones per profile cover MIDI 40–67 with no more than ±2 semitones of shift. The original 56 synthesized guitar notes and two metronome clicks remain as fallback. No physical-device or human listening test was performed.

## Automated evidence (2026-10-16)

- `npm run test:phase8b`: passed. This includes TypeScript, ESLint, Phase 2 fretboard/GLB, Phase 3 practice, Phase 4 learning, Expo Doctor, Phase 6 listening, Phase 7 catalog, Phase 8A audio foundation, and Phase 8B recorded-bank tests.
- Expo Doctor: 21/21 checks passed.
- `scripts/validate-recorded-bank.mjs`: 42 files passed static Metro registry, source/output provenance SHA-256, PCM metadata, rate, peak, layer, and full pitch-zone coverage checks.
- `node --test scripts/wav-analysis.test.mjs`: 5 tests passed for metadata (including WAV `smpl` loops), recommendations, intake validation, source pitch labels, and non-destructive rendering.
- Android JavaScript export from `C:\Dev\FretFlow3D-phase8b-20261016` after `npm ci`: passed; 3,832 modules, 152 listed assets, including 100 practice WAVs and both production GLBs. This proves bundling only.
- `graphify update .`: graph refreshed to 812 nodes, 1,950 edges, 45 communities; query located `recordedSampleBank`, manifest, `sampleBank`, selector, `PlayerPool`, and related tests.
- `git diff --check`: passed (CRLF conversion notices only).

## Limits and follow-up

The source archive license and Meta's published archive hash were checked; Karoryfer's bundled CC0 license and a local archive hash were checked. Root MIDI validation uses source filename/SFZ mapping, not measured fundamental frequency. Peak and RMS normalization are measured; perceived loudness is not. The 2.6-second derivatives and 180 ms tail fade need listening review for audible cutoff or buildup in rapid chords. Expo Audio is timeline-coordinated but not sample-accurate. Physical Android/iOS tests remain necessary for decoding, pitch-rate behavior, strum feel, latency, interruptions, routing, memory, microphone coexistence, and perceived timbre. The pre-existing dependency install reported npm audit findings; no dependency upgrades were made in this phase.
