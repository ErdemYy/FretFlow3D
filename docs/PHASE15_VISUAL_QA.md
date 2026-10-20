# Phase 15 Visual QA

## Automated/source evidence

| Area | Status | Evidence |
| --- | --- | --- |
| Camera fit math | Passed | Bounding-box fit tested at portrait, square, and tablet/landscape aspect ratios |
| Acoustic/electric calibration | Passed | Both production calibrations produce finite overhead camera and exact hit results |
| Open/fretted notes | Passed | Shared mapping remains covered by fretboard and Phase 15 tests |
| Repeated notes/chords | Passed | Independent onset effect state verified for repeated and simultaneous events |
| Skipped-frame delivery | Passed | Crossed onsets become retained, unique visual occurrences instead of narrow render-window samples |
| Timeline discontinuities | Passed | Restart/seek/loop clear occurrence state; pause/resume and speed remain on the sole musical clock |
| World-space placement | Passed | Acoustic/electric, left/right-handed, open/first/12th/highest-fret targets use shared mapping and face the overhead camera |
| Reduced motion | Passed | Motion displacement is zero while readable impact state remains |
| Expo Go boundary | Source-verified | Native renderer stays lazy and capability-gated; preview copy is explicitly limited |
| Web development preview | Visually passed | DOM/WebGL R3F scene rendered the T1/P2 cyan impact, white strike, violet rise, and gold release; diagnostics reported 7 occurrences received, 1 active/expected, and no renderer error |

## Physical-device matrix — pending

Run on at least one supported iPhone and one representative Android device using a development build, then repeat on a larger phone or tablet.

- Confirm acoustic full view includes body, bridge, six strings, every modeled fret, neck, and headstock without clipping in portrait and landscape.
- Repeat for electric guitar and after rotating/resizing the viewport.
- Verify the default camera is perpendicular/overhead and “Perde odağı” / “Tam gitar” transition smoothly.
- While paused, drag to rotate and pinch to zoom; during countdown/playback confirm these gestures do not move the camera.
- Tap open strings and frets near nut, middle, and bridge on both handedness settings; listen for the expected note and verify the marker is under the touch target.
- Play single notes, fast repeats, arpeggios, and chords. Confirm cyan fret impact, localized string vibration, violet rise, and restrained gold release originate on the instrument.
- Use **3D Tel Efektini Test Et** in a development build. Confirm diagnostics show the selected T1/P2 occurrence and renderer count, then confirm all four visual phases on the actual guitar.
- Seek, restart, change speed, and cross A–B loop boundaries; verify no stale effect remains and TAB/audio/visual onsets agree perceptually.
- Enable iOS/Android reduced motion and verify the display stays readable without travel or vibration displacement.
- Inspect frame pacing, memory, thermals, and audio latency with platform tools. Record measurements before making performance claims.

## Evidence limits

No physical iOS or Android device was connected during the critical correction. The observed local runtime was the genuine DOM/WebGL development renderer, not Expo Go and not a native development build. The before/impact/rise inspection confirms web pixels only. Metro exports, unit tests, web screenshots, or the Expo Go fallback must not be recorded as native GPU validation. Native impact/vibration/rise/release inspection on both production GLBs remains pending until observed and documented on devices.
