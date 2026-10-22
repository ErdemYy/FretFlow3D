# Phase 16 — Visual QA

Captures are produced from the local Expo web application under `docs/phase16-screenshots/`. They are genuine DOM/WebGL application captures, not generated mockups.

| Screen / state | Browser result | Capture |
| --- | --- | --- |
| Home | Passed at 390 × 844 | `home.jpg` |
| Songs | Passed at 390 × 844 | `songs.jpg` |
| Song detail | Passed at 390 × 844 | `song-detail.jpg` |
| Practice | Passed at 390 × 844; WebGL scene and TAB visible | `practice.jpg` |
| Lessons | Passed at 390 × 844 after fixing the objective-card wrap | `lesson.jpg` |
| Studio | Passed at 390 × 844 | `studio.jpg` |
| Chords | Passed at 390 × 844 | `chords.jpg` |
| Progress / Profile | Passed at 390 × 844 | `profile.jpg` |
| Settings | Passed at 390 × 844 | `settings.jpg` |
| Important empty state | Passed; recovery action visible | `songs-empty.jpg` |

Review criteria: safe-area and bottom-nav clearance, no blank startup, legible hierarchy, touch targets, no inert controls, phone-width wrapping, rights disclosure, and a focused Practice composition.

The pass found and fixed two web/mobile-width issues before acceptance: nested catalog-card buttons that triggered React's invalid-HTML overlay, and a lesson objective column that shrank the title into unusably narrow wrapping. A second capture pass confirmed both fixes. The branded startup state was also observed during font initialization and clears into the requested route without a blank frame.

Web captures do not prove Expo GL behavior, touch accuracy, device audio scheduling, microphone capture, memory, thermals, or frame pacing. The Phase 15 physical-device matrix remains required.
