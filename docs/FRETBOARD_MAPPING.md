# Fretboard Coordinate Mapping

## Musical model

String numbers follow standard guitar convention: string 1 is high E and string 6 is low E. Open-string MIDI values are `[64, 59, 55, 50, 45, 40]` (E4, B3, G3, D3, A2, E2). Frequency is `440 × 2^((midi - 69) / 12)`. Turkish note names are generated from MIDI pitch class.

Fret wire distance from the nut follows 12-tone equal temperament:

`wire(f) = 1 - 2^(-f / 12)`

A fretted target sits halfway between the previous and current fret wires. An open-string target sits at the nut. This avoids the incorrect assumption that frets are evenly spaced.

## Model-space calibration

Each guitar records bounds, bridge, nut, front normal, neck width at nut/bridge, and fret count in `modelCalibration.ts`. The transform:

1. centers the imported bounds;
2. rotates the calibrated bridge-to-nut axis onto the common scene Y axis;
3. scales model height to the shared scene height;
4. interpolates string width along the tapered neck;
5. offsets the target slightly above the calibrated front surface.

Left-handed mode mirrors only the lateral string offset; pitch/string numbering stays musically stable. Acoustic and electric coordinates are never inferred from reference screenshots.

## Camera consumers

Explore framing uses normalized model bounds. Practice framing targets a point along the transformed nut/bridge anchors. A model replacement therefore requires fresh calibration metadata but no camera rewrite.

## Tests and caveats

`npm run test:fretboard` verifies the 12th-fret ratio, monotonic fret progression, finite positions, open-string MIDI values, 440 Hz conversion, and left-handed mirroring for both models.

Calibration was derived from the imported geometry and is appropriate for basic note targets. Before a future note highway or scoring system ships, visually measure target centers on physical-device renders and refine per-string surface offsets if the asset geometry is replaced.
