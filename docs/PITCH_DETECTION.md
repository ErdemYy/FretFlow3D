# Pitch Detection

## Algorithm

`PitchDetectionEngine` implements YIN cumulative-mean normalized difference with parabolic lag refinement. It analyzes monophonic guitar input between 70 and 1400 Hz, covering standard E2 through high fretted notes. The first short attack region is excluded from the difference calculation to reduce transient bias.

At sample rates of 32 kHz or higher, the difference calculation evaluates every second sample while retaining lag resolution. This halves the dominant inner-loop work without replacing the hardware sample rate or changing timestamp math.

Default parameters:

- requested input: 48 kHz mono float32;
- accepted range: 70–1400 Hz;
- YIN threshold: 0.06;
- confidence threshold: 0.82;
- signal threshold: RMS 0.014;
- noise floor: RMS 0.006;
- onset stable window: two consecutive pitch observations;
- onset minimum retrigger interval: 220 ms;
- practice timing tolerance: 180 ms;
- tuner tolerance: ±5 cents.

The actual native sample rate is used for every estimate. The engine derives frequency, nearest MIDI pitch, Turkish note name, cents from that nearest pitch, confidence, stream timestamp, and RMS. Silence, low energy, out-of-range frequencies, and low-confidence estimates return no pitch.

## Onset detection

`OnsetDetectionEngine` combines the configured noise/signal gate, an energy-rise requirement, two stable same-pitch frames, an armed state, and the retrigger interval. A sustained tone therefore produces one onset. Input must fall below the re-arm threshold before the same pitch can produce another onset.

## Practice matching

`ListeningPracticeMatcher` consumes only accepted onset events. `PracticeTimeline` remains the sole musical clock. Capture latency in real milliseconds is converted into musical milliseconds by playback speed before comparison. The configured real-time tolerance is scaled the same way. The matcher prefers a pitch-matching simultaneous event, prevents duplicate matching, and resets whenever the timeline cycle changes—covering seek, stop, loop, and exercise changes.

Experimental observations never modify self-reported lesson completion, completed tempo tiers, or overall skill scores.

## Deterministic coverage

Synthetic fixtures include attack/decay envelopes and multiple harmonics, rather than only stationary sine waves. Tests cover open-string E2/A2/D3/G3/B3/E4, A4, silence, deterministic white noise, a strong second harmonic, confidence rejection, repeated notes, PCM conversion, timing/latency/speed matching, reset behavior, permission denial, and session cleanup.

## Limitations

- This is monophonic detection. Chords and simultaneous strings are intentionally unsupported.
- Strong room noise, speaker feedback, unusual pickup effects, and near-equal competing fundamentals can produce rejection or an octave error.
- JavaScript work runs once per native buffer; device CPU behavior and dropped-buffer rates are unmeasured.
- Synthetic tests validate deterministic math, not real-guitar accuracy, microphone frequency response, or end-to-end latency.
