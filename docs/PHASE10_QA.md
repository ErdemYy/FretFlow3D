# Phase 10 QA

## Implemented scope

- Typed offline authoring helpers and complete cross-domain content validation
- Versioned, user-initiated progress export/import with preview, confirmation, dedupe, unknown-ID handling, and single-update replacement
- Persistence schema v6 with reduced motion while preserving prior guitar/audio/settings/listening data
- Accessibility roles, labels, live status/error messaging, 44-point controls, dynamic-text-friendly sizing, safe-area scrolling, compact wrapping, and a spoken 3D guitar alternative
- Reduced target pulse/camera motion honoring app and operating-system preferences
- Targeted import, persisted-state, and 3D recovery without changing Phase 6 privacy boundaries

Phase 10 tests cover content generation, invalid pitch/string/fret/timing, duplicate IDs, dependency cycles, backup format, corrupt JSON, unsupported versions, duplicate sessions, unknown IDs, prior migration shapes, rollback-by-construction, and 3D accessibility descriptions.

## Dependency audit — 2026-10-17

`npm audit` reported 31 findings: 12 moderate, 19 high, 0 critical. `npm audit --omit=dev` reported 30: 11 moderate and 19 high. The one dev-only direct package is the pre-existing `@expo/ngrok`, via `uuid`; it remains outside the Phase 10 commit.

- Most high paths are build/transitive: Expo CLI, Metro, config/file-map/transform, `micromatch`/`braces`, community CLI, `node-forge`, Xcode config parsing, Reanimated, or Worklets.
- `expo`, `react-native`, and `@react-three/fiber` are direct dependencies with propagated findings, but npm proposes incompatible major downgrades (`expo@44`, `react-native@0.72`, `@react-three/fiber@8`).
- `expo-router` is moderate through malformed percent-decoding denial of service. Controlled local route params limit exposure, but external deep links remain the most credible runtime input surface.
- `expo-sharing` is moderate through config plugins/Xcode/`uuid`; that chain is build/config tooling, not JSON passed to `shareAsync`.
- `@expo/ngrok` is direct dev-only, moderate, unrelated, and not resolved here.

No forced audit fix, SDK change, or incompatible override was applied.

## Validation boundary

`npm run test:phase10:all` passed the complete Phase 2-10 chain, including TypeScript, Expo lint, fretboard/practice/learning/listening/catalog/audio/progress tests, GLB and recorded-bank validation, Expo Doctor (21/21), content validation, and the Phase 10 suites. `git diff --check` also passed.

Clean non-OneDrive exports completed from a copied checkout:

- Android: 3,845 modules and 152 assets (2 GLB, 100 WAV, 26 PNG, 22 TTF, 2 XML)
- iOS: 3,762 modules and 148 assets (2 GLB, 100 WAV, 25 PNG, 21 TTF)

Graphify was incrementally rebuilt to 1,013 nodes, 2,381 edges, and 46 labeled communities. Its diagnostic found no missing, dangling, duplicate, or collapsed edges; one self-loop remains visible in the report.

JavaScript export proves Metro/asset bundling only. It does not prove native GL, audio, picker/share, microphone, lifecycle, accessibility-service, performance, or compact-device behavior. Physical Android/iOS testing remains required. The deferred Expo Go crash remains out of scope and unresolved.
