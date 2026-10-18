# Phase 14 Release Blockers

Assessment date: 2026-10-18. Phase 14 hardens source behavior and automated evidence; it does not certify a production binary.

## Register

| Class | Finding and affected subsystem | Evidence / reproduction | Risk | Recommended mitigation | Verification status |
| --- | --- | --- | --- | --- | --- |
| **Blocker** | Physical Android/iOS acceptance: GL, gestures, audio/microphone, Bluetooth, picker/share, accessibility, memory and thermal behavior | Only deterministic tests and Metro exports were run. Reproduce through the `PHASE11_NATIVE_QA.md` device matrix and mixed-use soak. | A production-only crash, leak, inaccessible flow, bad routing, or unusable latency may remain invisible to JavaScript tests. | Run representative Android and iPhone development/production builds; retain logs and measured results for every gate. | **Open — postponed by user.** No hardware claim is verified. |
| **High** | Expo signing/update toolchain uses `node-forge@1.4.0` | `npm audit`, `npm explain`, and source inspection show Expo CLI → `@expo/code-signing-certificates`; helper code invokes certificate/signature verification. Advisory GHSA-86w9-cpqp-85rv. | Unpatched verification behavior is relevant to development-certificate/update signing and supply-chain trust. | Re-triage before signing/OTA release; use trusted certificates, networks and build hosts; adopt the first SDK 57-compatible upstream fix. | **Open.** No compatible patched upstream release exists. |
| **Medium** | Expo Router malformed-query availability via `decode-uri-component@0.2.2` | Malformed deep-link query reaches Router's `query-string@7` decoder before FretFlow's scalar/slug/known-ID validation. Advisory GHSA-vcc3-ghjq-m6fr. | Crafted links may consume CPU before application validation and temporarily affect availability. | Keep domain actions behind strict ID validation; upgrade only with an Expo-supported Router release. | **Open.** Patched decoder major violates the upstream range; Router 58 is outside SDK 57. |
| **Medium** | Native lifecycle/integration behavior | Automated tests prove state-machine handling; JavaScript exports package both GLBs and 100 WAVs but do not execute native GL, audio, PCM, picker, or share code. | Cleanup, interruption, context-loss, latency, routing, persistence, or permission bugs may remain. | Exercise background/foreground, rapid seek/restart, model switch, microphone stop, denial/revocation, picker/share and offline restart on devices. | **Open — device validation required.** |
| **Low** | Metro glob tooling uses `braces@3.0.3` | Observed path is Expo → Metro → `metro-file-map` → `micromatch`; usage is local build/watch glob matching. Advisory GHSA-vfj7-8cjw-p6xm. | Deeply nested attacker-controlled globs could affect an untrusted CI/repository environment; shipped feature code does not import it. | Keep repository/build inputs trusted and monitor Expo/Metro. | **Open.** No upstream patch exists; runtime reachability not observed. |
| **Low** | `uuid@7.0.3` in Xcode tooling and user-retained `uuid@3.4.0` through `@expo/ngrok` | Source inspection found only `uuid.v4()` calls without buffers. Advisory GHSA-w5hq-g745-h8pq targets buffer-supplied name UUID behavior. | Vulnerable behavior is not reached at observed call sites; forced major replacement would violate upstream ranges. | Avoid adding buffer-based name UUID calls and monitor upstream packages. | **Tracked.** Observed calls are not vulnerable; package records remain in audit. |

## Closed in Phase 14

- Locked lesson deep links and state mutations can no longer bypass prerequisites.
- Lesson and Practice respect the persisted guitar selection instead of silently changing it.
- Oversized or malformed backups are rejected before mutation; unknown content and duplicate sessions are removed, and repeated imports do not inflate duration.
- Audio/sample failures retain TAB and visual practice; pooled cleanup continues after an individual release failure.
- Microphone stop failures resolve to a safe Turkish error state instead of an unhandled rejection.

See `SECURITY_TRIAGE.md` and `PHASE14_STABILITY_QA.md` for evidence and residual-risk detail.
