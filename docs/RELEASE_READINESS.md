# Release Readiness

## Phase 14 source readiness

- First-launch onboarding, persistence, Skip/completion, and Settings revisit implemented.
- Shared pressed/disabled states and targeted accessibility semantics implemented.
- Privacy explanation, user-initiated backup boundary, and confirmed learning-data clearing implemented.
- App name, icon, adaptive icon, monochrome icon, favicon, package/bundle identifiers, scheme, dark appearance, and Turkish microphone purpose string audited in Expo config.
- No new runtime dependency or unverified third-party asset was added.
- Lesson prerequisites are enforced at route and store boundaries; persisted guitar choice is honored end to end.
- Backup validation, unknown-content filtering, duplicate protection, audio/listening failure states, and pooled cleanup are hardened.
- Residual dependency risks and release blockers are recorded in `SECURITY_TRIAGE.md` and `RELEASE_BLOCKERS.md`.

## Performance evidence

Settings previously subscribed to the complete Zustand store and therefore re-rendered for unrelated progress/session changes. It now uses field/action selectors. Existing Home/Profile selectors, catalog memoization, bounded persistence, pooled audio resources, and Phase 11 lazy native 3D boundary remain in place. No FPS, memory, startup-time, or GPU claim is made without measurement on hardware.

## Automated release gate

Run `npm run test:phase14:all`, `npm run doctor`, `npm run validate:assets`, recorded-bank validation, both npm audits, `git diff --check`, and Android/iOS JavaScript exports from a normal non-OneDrive copy. Confirm both production GLBs and all packaged practice WAV files appear in the export.

Phase 12 evidence: the complete Phase 2–12 chain passed; Expo Doctor passed 21/21; Android exported 3,852 modules, 152 assets, and an 8.1 MB Hermes bundle; iOS exported 3,769 modules, 148 assets, and a 7.9 MB Hermes bundle. Both exports included the acoustic/electric production GLBs and 100 practice WAVs. These are bundle results, not native-device results.

`npm audit` reports 0 critical, 19 high, and 12 moderate findings, unchanged in practical resolution from Phase 11. They are primarily in the Expo/Metro/React Native toolchain plus the user-retained `@expo/ngrok`; advertised automatic fixes require incompatible Expo/RN/R3F downgrades or cross-SDK upgrades. No force fix was applied. Reassess with the next supported Expo SDK dependency set and keep the Phase 11 runtime validator as a gate.

## Blocking physical-device gate

Before store release, test representative Android and iPhone development/production builds for onboarding restart/interruption, native persistence, small/large layouts, VoiceOver/TalkBack, GL rendering and context loss, gestures, audio latency/routing/interruption, microphone deny/grant/revoke and cleanup, picker/share, offline cold launch, frame pacing, memory, battery/thermal behavior, and a mixed-use soak. Bundling is not native runtime validation.

## Store and compliance boundary

Store listing, screenshots, privacy labels/data-safety answers, age rating, signing, review notes, support/privacy URLs, and submission are not completed by source implementation. Those answers must reflect the final production binary and backend behavior; this document does not claim legal or policy compliance.
