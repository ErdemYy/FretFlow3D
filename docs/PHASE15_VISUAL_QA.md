# Phase 15 Visual QA

## Automated/source evidence

| Area | Status | Evidence |
| --- | --- | --- |
| Camera fit math | Passed | Bounding-box fit tested at portrait, square, and tablet/landscape aspect ratios |
| Acoustic/electric calibration | Passed | Both production calibrations produce finite overhead camera and exact hit results |
| Open/fretted notes | Passed | Shared mapping remains covered by fretboard and Phase 15 tests |
| Repeated notes/chords | Passed | Independent onset effect state verified for repeated and simultaneous events |
| Timeline discontinuities | Passed | Visual state derives from current musical time; Phase 3 seek/loop/restart regressions remain green |
| Reduced motion | Passed | Motion displacement is zero while readable impact state remains |
| Expo Go boundary | Source-verified | Native renderer stays lazy and capability-gated; preview copy is explicitly limited |

## Physical-device matrix — pending

Run on at least one supported iPhone and one representative Android device using a development build, then repeat on a larger phone or tablet.

- Confirm acoustic full view includes body, bridge, six strings, every modeled fret, neck, and headstock without clipping in portrait and landscape.
- Repeat for electric guitar and after rotating/resizing the viewport.
- Verify the default camera is perpendicular/overhead and “Perde odağı” / “Tam gitar” transition smoothly.
- While paused, drag to rotate and pinch to zoom; during countdown/playback confirm these gestures do not move the camera.
- Tap open strings and frets near nut, middle, and bridge on both handedness settings; listen for the expected note and verify the marker is under the touch target.
- Play single notes, fast repeats, arpeggios, and chords. Confirm cyan fret impact, localized string vibration, violet rise, and restrained gold release originate on the instrument.
- Seek, restart, change speed, and cross A–B loop boundaries; verify no stale effect remains and TAB/audio/visual onsets agree perceptually.
- Enable iOS/Android reduced motion and verify the display stays readable without travel or vibration displacement.
- Inspect frame pacing, memory, thermals, and audio latency with platform tools. Record measurements before making performance claims.

## Evidence limits

No physical iOS or Android device was connected during source implementation. Metro exports, unit tests, screenshots of Expo Go, or the Expo Go fallback must not be recorded as native GPU validation. All physical-device items above remain pending until observed and documented.
