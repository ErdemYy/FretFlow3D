# Progress Backup

Settings exposes explicit **İlerlemeyi Dışa Aktar** and **İlerleme Yedeğini İçe Aktar** actions. No backup is created automatically and no cloud service is contacted.

## Format

The JSON root uses `source: "fretflow-3d-progress"`, `version: 1`, and an ISO `exportedAt`. Version 1 includes completed/started lessons, lesson steps, bounded practice sessions, daily summaries, learning goals, achievements, favorites, recent catalog IDs, review choices, accumulated active time, and relevant guitar/audio/display/listening preferences. It excludes PCM, microphone recordings, passwords, credentials, account tokens, and device identifiers.

The implementation follows Expo SDK 57 APIs: `File`/`Paths`, `DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true })`, and `Sharing.isAvailableAsync`/`shareAsync`. References: [FileSystem](https://docs.expo.dev/versions/v57.0.0/sdk/filesystem/), [DocumentPicker](https://docs.expo.dev/versions/v57.0.0/sdk/document-picker/), and [Sharing](https://docs.expo.dev/versions/v57.0.0/sdk/sharing/).

## Import safety

1. One JSON file is accepted; files above 5 MB are rejected.
2. Identity, version, required shapes, dates, sessions, and totals are validated before state changes.
3. A preview reports new/duplicate sessions, new completions, preference changes, and unknown IDs.
4. The user must confirm **Doğrula ve Birleştir**.
5. A complete candidate is built before one Zustand update. Failure leaves current state unchanged.
6. Session IDs prevent duplicates; existing records win.
7. Known progress is merged. Unknown references are reported and removed; historical session timing/title remains with unknown links set to `null`.
8. `migrateAppState` sanitizes the candidate, regenerates daily summaries, and bounds collections.

The feature is automated-test and JavaScript-bundle eligible only. System picker/share behavior and persistence failures still require physical Android/iOS testing. Web local-file sharing has Expo-documented platform limits.
