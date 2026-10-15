# 3D Note Animations

## Shared coordinate system

Every note target is produced by the Phase 2 `mapFretboardPosition` function. The note highway does not maintain a second fretboard model. Guitar rotation and note markers share the same parent transform, so camera movement and model inspection cannot detach markers from their targets.

## Time-derived phases

- **Approach:** begins 2000 ms before the event. A cubic easing curve moves the violet marker from a shallow per-string lane toward the exact calibrated target.
- **Target:** lasts 150 ms from the scheduled timestamp. The marker becomes cyan, increases emissive intensity, pulses, and displays a short string-aligned streak. Audio is triggered by the same timestamp crossing.
- **Release:** lasts 720 ms. The marker rises and moves slightly forward while fading; three low-poly gold particles fade with it.
- **Hidden:** the group remains pooled in the scene but is not rendered outside its active window.

Animation state is a pure function of event data and musical time. There is no frame counter, so pause freezes the animation, speed changes scale it correctly, and seek/loop operations immediately reconstruct the correct visible state.

Geometry and materials are created once for each exercise event and mutated through React Three Fiber's frame loop. No geometry is allocated per frame. Particle count is fixed at three per active note and no postprocessing/bloom pass is used. Labels are provided by the small-screen upcoming-note overlay and synchronized TAB rather than expensive 3D text.
