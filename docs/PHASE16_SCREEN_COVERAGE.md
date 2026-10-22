# Phase 16 — Screen and Interaction Coverage

The runtime audit contract lives in `src/features/navigation/routeInventory.ts`. “Consolidated” means the capability is a working section of another production screen, not a placeholder destination.

| Route / capability | Meaningful state | Empty / recovery | Primary interaction | Result |
| --- | --- | --- | --- | --- |
| `/` Home | Recommendation, paths, guitar, shortcuts | Startup loading UI | Open lesson/song/studio/chords | Working |
| `/onboarding` | Six preference/privacy steps | Back/skip/continue | Complete to Home | Working |
| `/songs` | Featured, continue, beginner, fingerstyle and catalog | Favorites/no-results; clear filters | Detail, filter, sort, favorite | Working |
| `/song-detail?id=` | Metadata, TAB preview, rights, tempo | Invalid ID recovery | Start authorized practice | Working |
| `/practice?exerciseId=` | Focused 3D/TAB player and summary | Invalid ID; audio/renderer errors | Play, seek, loop, tempo, next | Working |
| `/studio` | 3D note explorer and listening | Renderer/listening errors | Note, chord, scale, metronome | Working; inert toggle removed |
| `/chords` | 10 validated chords and 3D position | No-result with clear action | Select, preview, favorite | Working |
| `/lesson?id=` | Guided steps and exercise | Invalid/prerequisite recovery | Practice/self-report completion | Working |
| `/profile` | Real session-derived progress | Honest zero-state and browse actions | Recommendations/reviews/favorites | Working |
| `/settings` | Preferences and backup/restore | Import/export errors and status | Persist / merge backup | Working |
| `/+not-found` | Turkish invalid-route message | Home recovery | Return Home | Working |
| `/performance-lab` | Candidate comparison | Provenance/render warnings | Inspect candidates | Development only |
| Progress | Consolidated in `/profile` | No fabricated statistics | Goals/recommendations | Working |
| Achievements | Consolidated in `/profile` | Explains first unlock | Award details | Working |
| Learning Paths | Home + Profile | Real completion counts | Open next lesson | Working |
| Favorites | Songs + Profile | Browse recovery | Open/remove favorite | Working |
| Saved sessions | Profile history | Honest first-session copy | Review recommendation | Working |
| Backup / Restore | `/settings` | Status/validation/cancel/error | Export or validated merge | Working |

## Visible interaction inventory

- Bottom navigation: Home, Songs, Studio, Chords, Profile.
- Home: recommendation, active path, guided practice, paths, guitar selection, shortcuts.
- Songs: search, three filter groups, four sort choices, favorites, cards, clear filters.
- Song detail: back, favorite, start practice. Play is absent when publication rules fail.
- Practice: back, camera, note preview, scrub, play/pause, skip, restart, tempo, loop, views, audio/listening, next recommendation.
- Studio: guitar/mode, camera reset, string/fret, note target, listening, four action cards.
- Chords: family/search, selection, preview, favorite, guitar, clear filters.
- Lesson: back, steps, audio, practice, previous/next, completion.
- Profile: goals, recommendations, reviews, favorite chords/songs, history, Settings.
- Settings: preferences, onboarding restart, backup export/import, learning-data reset.

`test:phase16` validates the route inventory, publication contracts, song binding, composer search, filters, exact event count/timing, MIDI/string/fret equivalence, and catalog compatibility. Native offline transitions, microphone permission denial, and OS share/document-picker surfaces are not fully automated.
