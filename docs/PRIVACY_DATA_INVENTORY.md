# Privacy and Local Data Inventory

## Persisted locally

AsyncStorage keeps onboarding status, guitar/handedness/graphics/reduced-motion/audio/metronome/notification preferences, listening calibration numbers, lesson and practice progress, goals, favorites, recent content identifiers, bounded session summaries, achievements, and review choices. This data supports offline personalization; the app has no account or background sync in this phase.

## Microphone boundary

Live listening is optional, experimental, foreground-only, and off by default. Onboarding explains it without requesting permission. Permission is requested only when the user starts the feature. Raw PCM is processed ephemerally on device, is not placed in React/Zustand state, is not recorded, and is not uploaded. Only non-sensitive calibration numbers and optional aggregate listening evidence may be persisted.

## User-initiated backup

Export is explicit and writes a versioned JSON progress file to a temporary cache location before opening the system share sheet. It excludes raw audio, credentials, passwords, and device identifiers. Import is explicit, size-bounded, validated, previewed, confirmed, deduplicated, and applied in one state update. Older v1 backups without Phase 12 `skillLevel` retain the current local skill preference.

## Clearing data

Settings requires destructive confirmation before clearing. It removes lesson starts/completions/steps, favorites, durations, tempo completions, recent practice/catalog history, sessions, summaries, achievements, and review choices. It preserves onboarding status, guitar, skill, learning/daily goals, audio, graphics, accessibility, notification, and listening-calibration preferences.

Uninstalling the app or clearing its OS app storage remains the way to remove all local application data, including preferences.
