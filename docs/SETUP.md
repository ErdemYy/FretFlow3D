# Setup

## Requirements

- Node.js 22.13 or newer
- npm
- Git
- A supported Android/iOS device for native acceptance work
- An Expo development build for native modules not included in Expo Go

The project uses Expo SDK 57 and React Native 0.86. Do not upgrade Expo or React Native independently without consulting the matching Expo documentation and running compatibility checks.

## Install

```bash
git clone https://github.com/ErdemYy/FretFlow3D.git
cd FretFlow3D
npm ci
```

## Start development

```bash
npx expo start
```

Press the platform shortcut shown by Expo, or run the web target directly:

```bash
npx expo start --web
```

## Native development builds

The project uses native modules and should be validated with a development build rather than assuming Expo Go coverage.

```bash
npx expo run:android
npx expo run:ios
```

On hosts without local Android/iOS build tooling, use EAS:

```bash
npx eas-cli@latest build --profile development --platform android
npx eas-cli@latest build --profile development --platform ios
```

Generated `ios/` and `android/` folders are ignored. Configure native behavior through `app.json` and config plugins unless the project intentionally adopts checked-in native projects.

## Quality checks

```bash
npx expo lint
npx tsc --noEmit
npx expo-doctor
npm run test:phase16:all
```

Use `npx expo install <package>` for Expo/React Native dependencies so versions remain compatible with SDK 57.

## Troubleshooting

- If Metro behaves unexpectedly in a synchronized folder, try a short local checkout outside the synchronization root.
- After adding native code, rebuild the development client; restarting Metro alone is insufficient.
- A successful web/Metro export does not prove Expo GL, audio, microphone, picker, sharing, latency, or thermal behavior on a device.
