# Android Device Testing

This guide covers a real Android development build. A Metro export is useful for checking JavaScript and asset packaging, but it is not an APK build and does not prove Expo GL rendering, audio latency, GPU performance, or device compatibility.

## Current project configuration

- Expo SDK: 57
- Android application ID: `com.fretflow.mobile`
- Development client: `expo-dev-client`
- EAS profile: `development` in `eas.json`, internal-distribution APK
- Orientation: `default` (portrait and landscape are both test targets)
- Audio: offline playback plus optional foreground-only microphone PCM; background playback and recording are disabled
- Android permissions resolved by Expo config: `android.permission.RECORD_AUDIO` and `android.permission.MODIFY_AUDIO_SETTINGS`
- Runtime models: the production acoustic/electric GLBs registered in `modelRegistry.ts`

## Important Windows and OneDrive prerequisite

Do not run Metro or a native build from a Files On-Demand checkout whose source or `node_modules` entries are OneDrive reparse-point placeholders. On the Phase 5 workstation this produced an empty Expo Router context and an export without application routes, GLBs, or WAVs even though Metro returned a bundle.

Use a normal local folder such as `C:\dev\FretFlow3D`. Clone there, or copy the repository there without `node_modules`, then run `npm ci`. Confirm that the Android export lists both GLBs and the practice WAV files before device testing.

## Windows prerequisites

For the recommended EAS cloud build, install:

1. Node.js and npm.
2. Git.
3. Android SDK Platform Tools (`adb`). Android Studio can install it from **Settings > Languages & Frameworks > Android SDK > SDK Tools**.
4. An Expo account for EAS Build.

For a local native build, also install Android Studio, Android SDK Platform 36, Android SDK Build-Tools, and a compatible JDK. Set `ANDROID_HOME` to the SDK folder (usually `$env:LOCALAPPDATA\Android\Sdk`) and add `$env:ANDROID_HOME\platform-tools` to the user `Path`.

Open a new PowerShell window and verify:

```powershell
node --version
npm --version
adb --version
Get-ChildItem Env:ANDROID_HOME
```

## Enable USB debugging

1. On the phone, open **Settings > About phone** and tap **Build number** seven times.
2. Open **Developer options** and enable **USB debugging**.
3. Connect a data-capable USB cable and accept the RSA authorization prompt.
4. Verify the connection:

```powershell
adb kill-server
adb start-server
adb devices -l
```

The device must show `device`, not `unauthorized` or `offline`.

## Recommended: EAS development APK

From a non-OneDrive checkout:

```powershell
npm ci
npx expo-doctor
npx eas-cli@latest login
npx eas-cli@latest whoami
npx eas-cli@latest build --platform android --profile development
```

The `development` profile produces an installable APK with the development client. Download the APK from the build URL, then install it:

```powershell
adb install -r "C:\path\to\fretflow-development.apk"
```

If `adb install` reports a signature mismatch, uninstalling removes the existing app and its local progress, so back up any test notes first:

```powershell
adb uninstall com.fretflow.mobile
adb install "C:\path\to\fretflow-development.apk"
```

## Alternative: local development build

Only use this path after Android Studio, Platform 36, Build-Tools, JDK, and ADB are configured:

```powershell
npm ci
npx expo-doctor
npx expo run:android --device
```

Expo generates `android/` through Continuous Native Generation. Do not hand-edit that directory; change native settings through `app.json` or config plugins.

## Connect the development build to Metro

LAN is simplest: keep the phone and PC on the same trusted Wi-Fi network, then run:

```powershell
npx expo start --dev-client
```

Open the FretFlow 3D development client and select or scan the displayed development server. If LAN discovery is blocked, use USB port reversal:

```powershell
adb reverse tcp:8081 tcp:8081
npx expo start --dev-client --localhost
```

Open the installed app and connect to `http://localhost:8081`. Disable Chrome/remote JavaScript debugging: Expo GL requires synchronous native calls and does not function correctly with that legacy remote-debugging mode. React Native DevTools with Hermes is supported.

## Logs and crash capture

Clear old logs, reproduce once, and save the result:

```powershell
adb logcat -c
adb logcat | Tee-Object -FilePath ".\fretflow-logcat.txt"
```

For a shorter crash-focused capture:

```powershell
adb logcat -d AndroidRuntime:E ReactNativeJS:V Expo:V '*:S' | Set-Content ".\fretflow-crash.txt"
```

Record the device model, Android version, app commit, guitar model, graphics quality, orientation, exact route, and reproduction steps with every log.

## Performance and memory checks

Use a release-like or development build without legacy remote debugging. Warm the app once before recording.

```powershell
adb shell dumpsys meminfo com.fretflow.mobile
adb shell dumpsys gfxinfo com.fretflow.mobile reset
# Perform the test flow, then:
adb shell dumpsys gfxinfo com.fretflow.mobile framestats | Set-Content ".\fretflow-framestats.txt"
adb shell dumpsys thermalservice | Set-Content ".\fretflow-thermal.txt"
```

Use Android Studio **Profiler** for process memory and CPU. Use **System Trace/Perfetto** for frame scheduling and Android GPU Inspector when the device supports it. The `gfxinfo` report may not represent every Expo GL frame, so correlate it with visual stutter, profiler traces, and device thermals. Do not report an FPS or latency number unless it was actually measured on the named device.

## Device checklist

Run every item in portrait and landscape, then repeat the 3D-critical subset at Low, Medium, and High graphics quality.

### App shell and screens

- Home, Songs, Studio, Practice, Chords, Lesson Player, Profile, and Settings open without a blank route or crash.
- Bottom navigation clears gesture/navigation insets; all content scrolls to the final control.
- Turkish characters (`ç, ğ, ı, İ, ö, ş, ü`) render with the intended fonts.
- Controls have comfortable touch targets and do not overlap after rotation.
- New-user empty states are honest; completed lesson and practice data survives force-stop and relaunch.

### Studio

- Acoustic and electric selections show their production GLBs, not hero/reference PNGs.
- Model switch shows loading until the new GLB is ready; failure shows the explicit 3D error state.
- One-finger rotation, two-finger zoom, reset, Explore/Practice camera transition, handedness, fret/string selection, and target visibility work.
- Materials are not washed out or crushed; highlights stay restrained; near/far clipping does not cut the neck or body.

### Practice

- Countdown, play/pause/resume, restart, ±750 ms seek, all tempo tiers, metronome, volume, and A–B loop work.
- Pause freezes 3D/TAB/audio scheduling. Resume does not replay stale notes.
- Seek does not trigger the destination note accidentally.
- A–B loop fires its start and excludes the end boundary; metronome remains continuous across wrap.
- Simultaneous notes appear together. Left-handed mode mirrors targets and approach lanes.
- Backgrounding pauses the timeline and audio; foregrounding does not auto-resume the learner session.

### Chords

- All ten chords select, filter, search, favorite, and preview offline.
- Both guitar models show the same authoritative shape through calibration.
- Finger digits are readable; open circles and muted crosses sit at the nut and remain visible at both orientations.

### Lessons

- Route parameters open the intended lesson; previous/next step controls and direct step selection work.
- 3D, TAB, and split views stay synchronized.
- The 3D focus advances to the most recent note rather than remaining on the first event.
- Transition before/after chord selection, tempo tiers, loop, restart, and self-reported completion work.
- Progress persists after force-stop; copy never claims measured playing accuracy.

### Audio and lifecycle

- Acoustic/electric notes and high/low metronome clicks play offline.
- Chords and simultaneous notes overlap without obvious truncation.
- Repeated route/model changes do not accumulate playback, crash, or continue sound after unmount.
- Test speaker, wired headset, and Bluetooth separately; record measured routing/latency rather than assuming equivalence.

### Soak test

For at least 15 minutes, alternate Studio model switching, Practice split view, Chords previews, and Lessons while rotating the device. Capture memory before and after. Report retained growth, thermal throttling, GL context loss, black frames, or degraded touch response.

## Bug report template

```text
Title:
Commit/build ID:
Device / Android version / GPU:
Graphics quality / orientation / guitar:
Route and lesson/exercise:
Preconditions:
Exact steps:
Expected:
Actual:
Frequency:
Logcat file:
Profiler/trace/screenshot/video:
Memory before/after:
Workaround:
```

## Phase 11 execution status

The EAS project is linked as `@erdem0w/fretflow-3d`. Phase 11 Android development build `fd3dab44-f16b-4e17-8880-9a19e72b3b3b` completed successfully from `C:\Temp\FretFlow3D-phase11-20261017`, outside OneDrive, and produced an internal APK. The workstation still has no local Android SDK, ADB, or Java, so local compilation and installation were not possible. The durable build page is linked from `PHASE11_NATIVE_QA.md`.

Pending until observed on hardware: installation, native Expo GL presentation, touch/rotation behavior, microphone PCM, pitch behavior, audio latency/routing, frame pacing, GPU/memory/thermal profiling, accessibility services, and the full checklist. A cloud build or JS export is not a physical-device result.
