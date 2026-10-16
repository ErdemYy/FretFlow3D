# Practice Engine

## Event format

Every `NoteEvent` contains a stable `id`, MIDI pitch, string number (1 = high E, 6 = low E), fret, `startMs`, `durationMs`, and normalized velocity. `validation.ts` checks string/fret bounds, timing, velocity, unique IDs, exercise duration, and exact standard-tuning MIDI correspondence.

The two original exercises live in `src/features/practice/exercises.ts`. “İlk Melodi” is the specified 80 BPM five-note high-E exercise. “İki Tel Çalışması” uses strings one and two and includes two events at the same timestamp.

## Authoritative timeline

`PracticeTimeline` is the sole musical clock. It uses `performance.now()` by default and converts elapsed monotonic time into musical milliseconds using the selected playback speed. It implements play, pause, resume, stop, restart, seek, speed, 3-second countdown, A–B loop, completion, and current position.

The same timeline also exposes `activeElapsedMs`, a separate monotonic wall-clock accumulator for Phase 9 practice accounting. It advances only in `playing`, is unaffected by playback speed, and freezes while paused, counting down, idle, completed, or backgrounded. Restarting starts a new active-duration measurement; seek and loop do not manufacture time.

3D animation reads the timeline directly through `getMusicalTime`. React Native controls and TAB receive throttled snapshots of the same clock. Audio events are returned only when the timeline crosses their timestamp. A triggered-ID set prevents duplicates; seek, restart, and loop boundaries increment the timeline cycle and clear stale trigger state.

The frame path reads only the scalar musical position, avoiding a snapshot allocation for every animated note. A–B ranges are bounded to exercise duration, use an inclusive start and exclusive end, and split note/metronome crossing checks across the wrap. Left-handed mode mirrors both the calibrated target and the note approach lane. Practice and Lesson focus use the most recent event at or before musical time.

Moving the app out of the active state pauses the timeline. Audio is also deactivated through Expo Audio until the application becomes active again. Resuming playback remains an explicit learner action.

## UI behavior

Selecting an exercise remounts an isolated session, loads its guitar profile, focuses the existing Practice camera, and starts the countdown. The scrubber supports tap and drag seeking. Playback, restart, ±750 ms seek, all five speed values, metronome, volume, camera reset, and A–B loop controls are functional.

A completed eligible run writes one bounded practice event and displays a Turkish summary with actual active duration, selected speed, covered string regions, optional confident Listening Mode aggregates, and the next unlocked lesson. Leaving after at least five active seconds writes an incomplete event for transparent review signals. Changing only 3D/TAB/Split view does not restart the session.

The practice layout switches to a side-by-side composition when width exceeds height and remains vertically scrollable in portrait.
