# FretFlow 3D

### An Immersive 3D Guitar Learning Experience

[![Expo SDK 57](https://img.shields.io/badge/Expo_SDK-57-000020?logo=expo&logoColor=white)](https://docs.expo.dev/versions/v57.0.0/)
[![React Native 0.86](https://img.shields.io/badge/React_Native-0.86-61DAFB?logo=react&logoColor=111)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Status](https://img.shields.io/badge/status-source_complete%2C_device_QA_pending-F5A623)](#development-status)

FretFlow 3D is a Turkish-first mobile guitar-learning application built around an interactive 3D instrument, guided practice, synchronized tablature, original exercises, and a rights-aware song catalog. It combines a structured curriculum with personalized recommendations while keeping completion honest: guided lesson progress is self-reported, and experimental listening feedback is never presented as measured playing accuracy.

The application targets Android, iOS, and the web through Expo and React Native. Its source-level product flow is complete; physical-device acceptance for GPU rendering, audio, microphone behavior, latency, memory, and thermals remains an explicit release gate.

## Application screenshots

These are genuine captures of the local Expo web application at a 390 × 844 mobile viewport. They are not generated mockups. Web captures demonstrate the interface and WebGL composition, but do not prove native-device behavior.

<table>
  <tr>
    <td align="center"><img src="docs/media/screenshots/home.jpg" alt="FretFlow 3D home dashboard" width="260"><br><strong>Home</strong></td>
    <td align="center"><img src="docs/media/screenshots/songs.jpg" alt="Song library" width="260"><br><strong>Song library</strong></td>
    <td align="center"><img src="docs/media/screenshots/song-detail.jpg" alt="Song detail" width="260"><br><strong>Song detail</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/media/screenshots/practice.jpg" alt="Practice player with 3D guitar and tablature" width="260"><br><strong>Practice</strong></td>
    <td align="center"><img src="docs/media/screenshots/studio.jpg" alt="Interactive guitar studio" width="260"><br><strong>Studio</strong></td>
    <td align="center"><img src="docs/media/screenshots/chords.jpg" alt="Chord explorer" width="260"><br><strong>Chord explorer</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/media/screenshots/lesson.jpg" alt="Guided lesson" width="260"><br><strong>Guided lesson</strong></td>
    <td align="center"><img src="docs/media/screenshots/profile.jpg" alt="Progress and profile" width="260"><br><strong>Progress</strong></td>
    <td align="center"><img src="docs/media/screenshots/settings.jpg" alt="Application settings" width="260"><br><strong>Settings</strong></td>
  </tr>
</table>

## Product highlights

- Interactive acoustic and electric 3D guitars with model-specific calibration, camera controls, fret targeting, and note visualization.
- A single musical clock (`PracticeTimeline`) coordinating 3D markers, TAB, note audio, metronome, tempo, looping, seeking, and playback state.
- A rights-aware song catalog with search, filters, favorites, publication checks, synchronized exercises, and source attribution.
- Structured learning paths, prerequisite-aware lessons, chord education, personalized recommendations, goals, progress history, and achievements.
- Local practice audio with acoustic/electric sample banks, velocity layers, metronome accents, and graceful fallback behavior.
- Optional, foreground-only experimental listening for pitch/onset feedback. Raw PCM remains local and ephemeral and is not stored or uploaded.
- Offline-oriented local state, versioned progress migrations, and validated backup/restore workflows.

## Interactive 3D guitar

The 3D layer uses Three.js and React Three Fiber with production GLB models for acoustic and electric instruments. A shared mapping function translates standard guitar positions (string 1 is high E; string 6 is low E) into calibrated model coordinates. Practice animations derive from musical time rather than render-frame timing, preserving synchronization when playback is paused, scrubbed, looped, or restarted.

The bundled production models have documented provenance and attribution. License-uncertain replacement candidates, raw source archives, textures, and HDRIs are deliberately excluded from the repository.

## Learning, songs, and practice

Curriculum data and chord definitions are centralized and validated before use. Each lesson includes a meaningful practice interaction and a validated exercise. The public catalog currently includes original learning material and a documented public-domain Beethoven arrangement; pending or modern works do not become playable until composition, arrangement, recording, territory, and expiry checks pass.

Practice supports synchronized TAB, tempo control, looping, seeking, instrument selection, local note playback, metronome output, and optional listening feedback. Recognition is intentionally scoped to monophonic note/onset assistance, not polyphonic chord detection.

## Architecture

| Area | Responsibility |
| --- | --- |
| `src/app/` | Expo Router screens and navigator layouts |
| `src/components/` | Reusable interface and navigation components |
| `src/features/guitar3d/` | Rendering, model registry, calibration, fret mapping, and visual effects |
| `src/features/practice/` | Timeline, playback engine, audio, TAB, and practice orchestration |
| `src/features/learning/` | Chords, curriculum, lessons, and validation |
| `src/features/listening/` | Optional microphone session, DSP, calibration, and matching |
| `src/features/catalog/` | Songs, rights metadata, publication rules, search, and filters |
| `src/features/progress/` | Recommendations, goals, history, achievements, and backup logic |
| `src/store/` | Persisted Zustand application state and migrations |
| `assets/` | Registered runtime models, images, icons, and local practice audio |

See [Architecture](docs/ARCHITECTURE.md) for the main data flows and design boundaries.

## Technology stack

- Expo SDK 57 and React Native 0.86
- Expo Router
- TypeScript 6
- Three.js and React Three Fiber
- Zustand with AsyncStorage persistence
- Expo Audio, GL, Asset, File System, Document Picker, Sharing, Haptics, Blur, and Linear Gradient modules

## Installation

Prerequisites:

- Node.js 22.13 or newer (the minimum documented for Expo SDK 57)
- npm
- A development build for native features not bundled in Expo Go

```bash
git clone https://github.com/ErdemYy/FretFlow3D.git
cd FretFlow3D
npm ci
```

No `.env` file is required for the checked-in application. See [Setup](docs/SETUP.md) for web, native development-build, and EAS guidance.

## Running the app

```bash
# Start Metro and choose a platform
npx expo start

# Start the web target directly
npx expo start --web
```

Because the application uses native modules, use a development build for representative Android/iOS testing. This project uses Continuous Native Generation; do not hand-edit generated `ios/` or `android/` directories.

## Testing

Run the mandatory static checks before submitting a change:

```bash
npx expo lint
npx tsc --noEmit
```

The complete source-level Phase 16 validation chain is:

```bash
npm run test:phase16:all
```

Focused suites are also available for fretboard mapping, practice, learning, listening, catalog, audio, progress, runtime compatibility, content, and assets. A successful Metro export or web capture proves bundling and browser rendering only; it does not replace physical Android/iOS validation.

## Platform support and limitations

| Platform | Current evidence |
| --- | --- |
| Web | Mobile-width interface and WebGL capture suite verified locally |
| Android | Source/build readiness implemented; physical-device acceptance remains open |
| iOS | Source/build readiness implemented; physical-device acceptance remains open |

The project is not represented as released on Google Play or the App Store. Live listening is experimental, foreground-only, and off by default. Native GL, touch, audio routing, microphone permission flows, Bluetooth behavior, latency, memory, thermals, picker/share surfaces, and accessibility still require representative device testing.

## Development status

Phase 16 source implementation is complete. Remaining release work includes:

- Android and iOS physical-device acceptance.
- Territory-specific legal review for published music content.
- Monitoring unresolved transitive advisories in the Expo 57 / React Native toolchain and adopting compatible upstream fixes.
- Owner selection of a software license before any public release.

See [Release Blockers](docs/RELEASE_BLOCKERS.md) for the current register.

## Assets, music, and licensing

Third-party materials do not automatically inherit the software's licensing status.

- Production guitar models are distributed under CC BY 4.0 and retain author/source attribution in [Guitar Assets](docs/GUITAR_ASSETS.md).
- Recorded sample derivatives are documented as CC0-sourced in [Audio Asset Licensing](docs/AUDIO_ASSET_LICENSING.md).
- The current recognizable composition/arrangement decision is documented in [Song Rights](docs/PHASE16_SONG_RIGHTS.md).
- License-uncertain candidate models, raw textures, source archives, and HDRIs are excluded from Git.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a change. Contributions must preserve the musical-clock, fretboard-mapping, content-validation, asset-provenance, and privacy boundaries documented in the project.

## Ownership and license

FretFlow 3D is maintained by [ErdemYy](https://github.com/ErdemYy).

No project-wide software license has been selected. The source is available for review, but no additional permission to use, copy, modify, or redistribute the FretFlow software is granted unless the owner adds an explicit license. Third-party components and assets remain subject to their respective licenses and attribution requirements.
