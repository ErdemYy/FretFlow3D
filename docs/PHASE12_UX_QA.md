# Phase 12 UX QA

## Outcome

Phase 12 adds a Turkish, resumable first-launch flow and a settings re-entry path without changing the established dark visual language. It also makes privacy and destructive-data boundaries explicit, improves shared-control feedback/disabled states, and removes the Settings screen's whole-store subscription.

## Implemented journey

1. Welcome and product value
2. Acoustic/electric preference
3. Experience level
4. Primary learning goal
5. Daily practice goal
6. Optional microphone explanation and completion

Every step exposes progress, Back, Skip, and a single primary action. Selections are stored as they are made, so an interrupted flow resumes at its last step. Skip completes onboarding without manufacturing progress. Existing persisted users migrate as already onboarded; only a genuinely new store begins at step 1.

## UX and accessibility checks

- Turkish labels and honest self-reported learning language are preserved.
- Options wrap on narrow screens; screen content remains scrollable and safe-area aware.
- Progress has an accessibility progressbar value; headings, buttons, selected chips, disabled controls, switches, status copy, and destructive confirmation expose semantic state.
- Shared primary buttons, chips, and settings rows now show pressed feedback; busy backup controls are disabled.
- Settings can revisit guitar, level, goal, daily target, and the full introduction.
- Practice route content remounts when its validated exercise identifier changes, preventing stale session UI.
- Reduced-motion behavior remains owned by the existing app/system preference path; no new decorative motion was added.

## Automated evidence

`npm run test:phase12` covers v7 migration, legacy-user compatibility, interruption persistence, completion/skip patches, preference-preserving data clearing, and the absence of microphone permission/audio APIs from onboarding. The full `test:phase12:all` chain covers Phases 2–12 and passed together with Expo Doctor 21/21, content validation, three GLB checks, and the 42-recorded-asset manifest check.

## Manual/device gates

Source tests and exports do not prove physical layout, screen-reader focus order, Dynamic Type behavior, native persistence, touch feel, GL performance, or microphone behavior. Validate the onboarding and Settings flows on representative Android/iOS devices, including small display, large text, VoiceOver/TalkBack, portrait/landscape, app interruption, process restart, Skip, completion, revisit, cancel/confirm deletion, and backup busy state.

## Graphify

The incremental source index and the four new Phase 12 documents were refreshed, then re-clustered: 1,168 nodes, 2,751 edges, and 66 communities. Diagnostics report no missing/dangling endpoints, duplicate edges, or endpoint-collapse groups. The one self-loop is the previously reviewed catalog string `.normalize()` extractor false positive, not application recursion.
