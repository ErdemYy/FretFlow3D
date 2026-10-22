# Candidate integration validation — 2026-10-21

| Check | Outcome |
| --- | --- |
| `npm run test:phase3` | Passed: TypeScript, Expo ESLint, fretboard, practice engine and production asset validation |
| `npx tsx src/features/practice/engine/phase15Cinematic.test.ts` | Passed |
| `npx tsx src/features/practice/engine/phase15Hotfix.test.ts` | Passed |
| `npx tsx src/features/guitar3d/prototype/prototypeAssets.test.ts` | Passed: six strings, calibrated targets, decay, frozen musical-time phase, portrait/tablet/desktop fit |
| Python `scripts/test-intake-guitar-assets.py` | 5 test groups passed, including traversal, Windows paths, links, duplicate/colliding names, size caps and no overwrite |
| Khronos validator via `scripts/validate-prototype-assets.mjs` | Both candidates: 0 errors, 0 warnings |
| `scripts/check-prototype-frames.py` with bundled Pillow | Passed: stage/string pixels, upward glyph motion and fading brightness; see `frame-verification.json` |
| Expo web export | Passed from normal local test copy, final output `dist-prototype-final/` |
| `scripts/verify-prototype-export.mjs` | Exactly 2 production GLBs, 100 WAVs, no candidate GLB/HDR content hashes in release export |
| Development asset endpoint | Both GLBs and HDR: HTTP 200; encoded traversal request: HTTP 404 |
| `git diff --check` | Passed; Git may print existing LF/CRLF conversion notices |
| Original file hashes | Rechecked in final intake manifest; original ZIPs/EXR hashes match first inspection |

An initial source type issue with the shadow enum, a development freeze-control ESLint issue and a negative-zero test assertion were corrected before the final passing checks. `npm run test:phase3` contains its own `&&` chain, so reaching the asset validator confirms typecheck/lint/preceding tests succeeded. A following `robocopy` reports exit 1 when it successfully copies changes; that is separate from npm test results.

The primary OneDrive export attempt failed with Metro `EINVAL readlink`. All successful web exports and WebGL review ran from `C:/Users/Okul/AppData/Local/Temp/FretFlow3D-visual-prototype-20261021`. No dependency upgrades were made, and the user's @expo/ngrok package/lockfile changes were retained.

## Graphify

`graphify update .` refreshed the source graph to 1,440 nodes, 3,362 edges and 101 communities, regenerating graph.json, graph.html and GRAPH_REPORT.md. The CLI explicitly refreshes code only. A subsequent incremental check still lists changed documentation and prior Phase 15 semantic inputs: those need a separate host-agent semantic pass. Existing semantic entries were preserved, and the previous full-rebuild shrink guard was not forced. Therefore the code navigation graph is updated, while document semantics are not claimed fresh.

## Visual and device boundary

Both old and new models, full/close views, single open string, fretted onset, rising/fading note and six-string chord were inspected in real WebGL. Phone portrait 390×844 and tablet landscape 1024×768 were inspected. The phone stage-height feedback issue and tablet title overlap found during testing were fixed. Real browser screenshots and pixel measurements are under this directory.

These are development visual tests, without microphone or measured playing accuracy. Native Android/iOS GPU rendering, touch, memory, frame pacing and thermals remain unverified. No production model promotion, public asset redistribution or commit was made.
