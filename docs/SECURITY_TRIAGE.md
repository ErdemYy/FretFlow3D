# Phase 14 Security Triage

Audit date: 2026-10-18. Commands: `npm audit --json`, `npm audit --omit=dev --json`, `npm explain`, source reachability inspection, `npx expo install --check`, and Expo Doctor.

## Result

| Scope | Moderate | High | Critical |
| --- | ---: | ---: | ---: |
| Complete install, including user-retained `@expo/ngrok` | 12 | 19 | 0 |
| `npm audit --omit=dev` | 11 | 19 | 0 |

The 31 npm records are meta-vulnerability propagation from four actual advisories. Expo, React Native, R3F, Metro, config packages, and related packages are repeated as affected dependents; they are not 31 independent vulnerabilities. `npm audit` proposes incompatible Expo 44, React Native 0.72, R3F 8, Expo Router 58, or Expo Sharing 14 resolutions. None is compatible with the validated Expo SDK 57 matrix.

## Advisory register

| Advisory | Installed path | Severity | Scope and reachability | Compatible fix | Decision and residual risk |
| --- | --- | --- | --- | --- | --- |
| [GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm), `braces@3.0.3` | Expo → Metro → `metro-file-map` → `micromatch` | High | Transitive build/development tooling. Metro invokes it for local file-watch glob matching; it is not imported by shipped application source. Exploitation would require attacker-controlled deeply nested glob patterns in the local toolchain. | No patched upstream release exists. | No override or unofficial fork. Release risk: Low for the native runtime, Medium for an untrusted CI/repository environment. Keep build inputs trusted and monitor Expo/Metro. |
| [GHSA-86w9-cpqp-85rv](https://github.com/advisories/GHSA-86w9-cpqp-85rv), `node-forge@1.4.0` | Expo CLI → `@expo/code-signing-certificates` | High | Transitive build/update tooling. Source inspection confirms RSA certificate and PKCS#1 v1.5 signature verification is invoked by Expo code-signing helpers. It is not part of FretFlow feature code, but the vulnerable behavior is relevant to development-certificate/update signing workflows. | No patched upstream release exists. | High residual supply-chain/signing risk. Do not accept untrusted certificates or perform sensitive signing on an untrusted network/host; adopt the first Expo SDK 57-compatible upstream fix. Release remains blocked on security re-triage. |
| [GHSA-vcc3-ghjq-m6fr](https://github.com/advisories/GHSA-vcc3-ghjq-m6fr), `decode-uri-component@0.2.2` | `expo-router@57.0.28` → `query-string@7.1.3` | Moderate | Transitive shipped routing JavaScript. Expo Router parses query data before FretFlow's scalar slug and known-ID checks, so a malicious deep link may reach the exponential decoder and temporarily exhaust CPU. FretFlow rejects arrays, oversized route IDs, invalid slugs, and unknown domain IDs after framework parsing. | Patched package `0.5.0` exists, but `query-string@7` requires `^0.2.2`; forcing the major violates the upstream range. Router 58 is outside SDK 57. | Medium availability risk. Avoid exposing arbitrary query-driven actions, retain strict domain validation, and upgrade only through an Expo-supported Router release. |
| [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq), `uuid@7.0.3` and user-retained `uuid@3.4.0` | Expo config → `xcode`; `@expo/ngrok` | Moderate | Transitive build/development tooling. Direct source inspection shows both consumers call `uuid.v4()` without a buffer. The advisory affects buffer-supplied `v3`, `v5`, and `v6`; that behavior is not reached. | Patched at `11.1.1`, but forcing that major breaks declared upstream ranges. | Low residual risk for observed calls. Do not add buffer-based name UUID calls; monitor Xcode/ngrok upstream. |

## Applied hardening

- Backup JSON is capped at 2,000,000 characters and validated deeply before preview or merge.
- Malformed preferences, sessions, dates, tempo values, and oversized arrays are rejected before state mutation.
- Unknown content references and unknown-exercise sessions are removed during persistence migration and import.
- Duplicate and successive imports are idempotent; imported duration cannot be counted twice.
- Lesson prerequisites are enforced at both route presentation and progress mutation boundaries.
- Missing audio/sample failures and microphone cleanup failures produce safe Turkish user states.

No dependency version was changed in Phase 14 because no verified nonbreaking SDK 57-compatible advisory fix was available. No `npm audit fix --force`, cross-SDK upgrade, advisory suppression, or unsupported override was used.
