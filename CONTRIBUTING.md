# Contributing to FretFlow 3D

Thank you for your interest in FretFlow 3D. Until the owner selects a contribution license and governance policy, please open an issue before preparing a substantial change.

## Development workflow

1. Create a focused branch from the current default branch.
2. Keep route files in `src/app/` and reusable code outside it.
3. Preserve mobile-first behavior and test phone-width layouts.
4. Run `npx expo lint` and `npx tsc --noEmit`.
5. Run the focused suite for every subsystem you change.
6. Document user-visible behavior, provenance, and remaining validation limits.

## Project invariants

- `PracticeTimeline` is the only musical clock.
- Reuse `mapFretboardPosition`; do not duplicate fret coordinate math.
- Standard guitar string numbering is 1 = high E through 6 = low E.
- Validate exercises with `validateExercise`.
- Keep chord data in `src/features/learning/chords.ts` and curriculum content in `src/features/learning/curriculum.ts`.
- Never describe self-reported lesson completion as measured playing accuracy.
- Raw microphone PCM must stay local, ephemeral, and outside React/Zustand state.
- Keep native configuration in Expo config/plugins when generated native folders are absent.

## Assets and content

Do not submit commercial recordings, unlicensed TAB, license-uncertain models, raw vendor archives, or assets without redistribution evidence. Runtime guitar assets require provenance updates in `docs/GUITAR_ASSETS.md`; audio changes require licensing records and manifest updates.

Relevant checks include:

```bash
npm run test:fretboard
npm run validate:assets
npm run test:phase3
npm run test:phase4
npm run test:phase6
```

Choose the smallest set that covers the change; use `npm run test:phase16:all` for broad changes.

## Pull requests

Describe the user-visible result, tests run, devices used, screenshots for interface changes, asset/license impact, and any known limitation. Do not include secrets, local paths, generated native projects, build output, dependency folders, or ignored candidate assets.
