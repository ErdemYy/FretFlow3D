# Dependency Security Review

Audit date: 2026-10-17. Commands: `npm audit` and `npm audit --omit=dev`.

| Scope | Moderate | High | Critical |
| --- | ---: | ---: | ---: |
| Complete install | 12 | 19 | 0 |
| Production dependency graph | 11 | 19 | 0 |

The production count does not mean all findings execute inside the shipped Hermes application. npm traverses package trees used by Expo/RN CLIs, Metro, config plugins, and native build generation as well as runtime JavaScript.

## Classification

- Direct Expo and React Native entries are marked high because their transitive development/build trees contain vulnerable packages. npm's proposed resolutions downgrade Expo to 44 or React Native to 0.72, which are incompatible with SDK 57 and would not be security fixes for this application.
- `@react-three/fiber` inherits the React Native advisory path. Downgrading it to 8 would also break the React 19 runtime matrix fixed in Phase 11.
- Expo Router inherits a moderate malformed-percent/query-string denial-of-service path. Phase 11 rejects array, oversized, non-slug, and unknown external IDs before domain lookup and adds a not-found route. Framework decoding remains owned by Expo Router.
- Expo Sharing inherits moderate config/Xcode/UUID build-tool findings. It is user-initiated and does not expose a server endpoint in the mobile app.
- `@expo/ngrok` contributes a development-only UUID finding. Its uncommitted addition belongs to the user and is deliberately excluded from the Phase 11 commit.
- Reported transitive families include `braces`, `node-forge`, `decode-uri-component`/query parsing, and legacy `uuid`. Track their upstream Expo/React Native releases rather than forcing incompatible replacements. Advisories: [braces](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm), [node-forge](https://github.com/advisories/GHSA-86w9-cpqp-85rv), [decode-uri-component](https://github.com/advisories/GHSA-vcc3-ghjq-m6fr), and [uuid](https://github.com/advisories/GHSA-w5hq-g745-h8pq).

No `npm audit fix --force` was run and no incompatible downgrade was accepted. Re-run both audits during SDK upgrades and prefer verified Expo-compatible package releases. Security-sensitive backup input still passes schema validation and a confirmation preview before one-step store replacement.
