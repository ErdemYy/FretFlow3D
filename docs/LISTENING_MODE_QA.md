# Listening Mode QA

## Verification status

### Performed

- SDK 57 and installed `expo-audio` API/source inspection
- Android `AudioRecord` and iOS `AVAudioEngine` implementation inspection
- TypeScript and Expo ESLint checks
- deterministic pitch, onset, matching, format-conversion, permission, and cleanup tests
- existing Phase 1–5 regression suites
- Expo Doctor
- Android JavaScript/asset export

The Phase 6 Android export passed from a non-OneDrive copy with 3,760 modules and 90 assets, including both production GLBs and all 38 practice WAV files. This proves bundling only, not native microphone behavior.

### Pending on a physical device

- permission prompt wording and denied/revoked recovery
- actual PCM callback delivery, sample rate, channels, timestamp monotonicity, and cleanup
- E2 and all six open strings on acoustic and electric guitars
- cents accuracy against a calibrated reference tuner
- latency-offset calibration and timing tolerance at every supported playback speed
- repeated same-note attacks, long decay, palm muting, harmonics, bends, and vibrato
- room noise, phone-speaker feedback, wired/Bluetooth headphone routing, interruptions, and calls
- foreground/background transitions, navigation unmount, rotation, memory, CPU, battery, and thermal behavior
- dropped-buffer count and UI responsiveness during simultaneous 3D rendering

No native accuracy, latency, Android compatibility, or real-guitar success claim may be made until these checks are recorded.

## Studio tuner checklist

1. Open **Stüdyo** and select each string from 1 through 6.
2. Confirm listening remains off until **Dinlemeyi başlat** is pressed.
3. Accept permission and verify the red listening indicator and visible **Durdur** button.
4. Tune E4, B3, G3, D3, A2, and E2 against a calibrated reference.
5. Confirm wrong strings show a large cents displacement rather than “Akort doğru”.
6. Adjust noise floor, signal threshold, confidence, latency, timing, and tuning tolerance; restart and confirm persistence.
7. Deny and later revoke permission; verify capture does not start and the Turkish message remains actionable.
8. Background the app and navigate away; verify the OS microphone indicator clears.

## Practice checklist

1. Select **Rehberli Pratik** and confirm Phase 5 behavior is unchanged.
2. Select **Gitarımı Dinle (Beta)**; confirm no automatic permission request occurs.
3. Start listening with headphones. Test with guided guitar audio on/off and metronome on/off.
4. Verify low-confidence/no-signal states do not produce correct/incorrect judgments.
5. Play the right note early, on time, and late; adjust manual latency and compare with recorded evidence.
6. Play a wrong note at the correct time and the correct note outside the tolerance window.
7. Seek, restart, stop, change speed, switch exercise, and cross an A–B loop. Confirm no stale match or duplicate hit survives.
8. Repeat the same note with a silence gap and then sustain it without re-plucking. Expect two hits in the first case and one in the second.

## Evidence template

- Device / OS / app commit:
- Input route and output route:
- Actual sample rate and channels:
- Reference tuner and test guitar:
- Calibration settings:
- Measured latency method and result:
- Notes tested and observed cents range:
- Dropped buffers / session duration:
- Background and cleanup result:
- Logs, screen recording, and reproduction steps:
- Pass, fail, or inconclusive:
