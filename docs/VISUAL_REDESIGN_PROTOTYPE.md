# Visual Redesign Prototype

## Scope

`/performance-lab` is a development-only Expo Router screen for judging a new guitar-performance direction before production Practice changes. It uses the real registered GLBs and the existing model calibration, fret mapping, platform-specific R3F canvases, and `PracticeTimeline`. Production Practice animation remains unchanged.

The lab provides:

- adaptive full-instrument and fretboard-performance cameras;
- automatic portrait/landscape instrument orientation;
- manual orbit and zoom controls;
- six calibrated runtime string ribbons;
- open-string, fretted-note, rising-note, and six-string chord tests;
- restrained, balanced, and pronounced effect levels;
- a timeline-based 0.5× inspection mode.

Local web URL while Metro is running: `http://localhost:8081/performance-lab`.

## Honest asset assessment

### Acoustic production GLB

- 4.35 MiB, 10 meshes, 34,540 vertices, 39,216 triangles, 10 materials.
- Two embedded 2048×2048 JPEG textures.
- No skin or animation data and no normal maps in the production asset.
- Wire-like geometry is grouped by material-oriented meshes. The six musical strings are not six cleanly named, independently deformable objects.
- The silhouette, proportions, headstock, neck, body, sound hole, bridge, and strings read correctly in an overhead mobile frame. It is usable for validating composition and interaction.
- The limited material channels and grouped strings keep it below the target for a premium close-up commercial presentation. Keep it as the interim prototype asset, but plan a higher-quality replacement for final production.

### Acoustic alternate GLB

- 10.61 MiB, 12 meshes, 20,486 vertices, 28,758 triangles, 12 materials.
- Five embedded 1024/2048 textures, including normal maps.
- All strings are combined in one `GRIFF_Strings_0` mesh.
- Its larger download and decoded texture footprint do not buy independently animatable strings. It is not a drop-in solution for the requested performance behavior.

### Electric production GLB

- 1.28 MiB, 133 meshes, 28,232 vertices, 25,364 triangles, seven materials.
- No textures, skins, or animation data.
- Generic `Cilindro`, `Cubo`, and `Piano` node names prevent reliable semantic identification of strings and instrument parts.
- The high mesh count implies many potential draw calls despite the modest triangle count.
- Disconnected/outlying geometry expands the calibrated full bounds; an honest full-bounds portrait fit makes the guitar visibly too small. The saved electric frame records this rather than hiding it with a crop.
- Replace this asset before a premium production redesign.

## Animation architecture recommendation

Do not attempt skeletal animation of the complete guitar and do not mutate an unknown combined GLB wire mesh. Use six explicit dynamic string meshes registered from the same nut/bridge/string calibration as `mapFretboardPosition`.

The prototype uses a low-cost segmented ribbon for each string. At onset it selects the correct vibrating span:

- fretted note: fret contact to bridge;
- open note: nut to bridge;
- chord: one independent span and phase per sounding string.

Each ribbon applies a damped standing-wave displacement from `PracticeTimeline` musical milliseconds. Fret contact is a separate restrained, instrument-attached event. The rising output is a recognizable musical-note silhouette rather than a generic glowing sphere. This division should remain in production.

For only six strings, CPU-updating roughly 636 ribbon vertices per frame is reasonable and simpler to validate across WebGL and Expo GL. A vertex-shader implementation becomes attractive only if device profiling shows CPU upload or garbage-collection pressure. Skeletal animation is the wrong abstraction for variable fret-to-bridge lengths.

## Camera composition

- Portrait phone: the guitar remains vertical so full length uses the taller axis. The full camera fits transformed geometry with a 34° perspective field of view and a 16% safety margin.
- Landscape/tablet: the instrument rotates horizontally before fitting so the long axis uses the wider viewport.
- Full mode: one composed frame intended to preserve headstock, neck, body, bridge, and all strings.
- Close performance mode: intentionally crops the extremities to make string displacement and fret contact readable.
- Orbit and zoom are bounded so the review camera remains controlled rather than becoming a free-flight viewer.

## Visual evidence

- `visual-prototype/idle-full-mobile.jpg`: real acoustic GLB, idle, full instrument.
- `visual-prototype/fretted-impact-close-mobile.jpg`: real acoustic GLB with fretted contact and rising note.
- `visual-prototype/six-string-chord-close-mobile.jpg`: simultaneous six-string activation.
- `visual-prototype/electric-full-mobile.jpg`: real electric GLB full-bounds fit, including the asset-driven scale problem.

These are captured from the actual local Expo web/R3F renderer. They are not generated artwork and are not evidence of native GPU behavior.

## Comparison with current Practice rendering

| Area | Current production Practice | Development prototype |
| --- | --- | --- |
| String response | short white box displaced at the target | six full calibrated ribbons with fret-to-bridge/open-string spans |
| Fret contact | cyan torus/ring overlay | compact warm contact mark separated from string motion |
| Rising event | violet sphere, trail, particles | recognizable restrained musical-note silhouette |
| Chords | independent occurrences but visually stacked primitives | independent string motion with fanned note silhouettes |
| Lighting | blue/violet high-energy scene | warm key, cool rim, dark neutral studio background |
| Camera | aspect-fit full/fretboard | portrait/landscape orientation plus bounded orbit/zoom |
| Production impact | active | none; prototype route only |

## Known limitations

- Visual verification is WebGL only. Android/iOS Expo GL rendering, frame pacing, thermals, and touch behavior remain unverified.
- The replacement-candidate lab now uses a local 1K Poly Haven HDRI and PMREM environment in addition to direct lights; it is excluded from release exports.
- Dynamic strings overlay the source strings; production assets should expose named string meshes so the static strings can be hidden cleanly.
- The baseline acoustic material set lacks high-end wood microdetail. The separate PBR candidate improves detail but retains 1K close-up softness.
- The electric asset's outlier geometry and 133 generic meshes prevent a strong full-instrument presentation without asset cleanup or replacement.
- Development slow motion lengthens test occurrences only; production musical timing is unchanged.

## Replacement GLB requirements

- GLB 2.0 with a documented commercial license and source attribution.
- Correct real-world units, centered origin, applied transforms, no disconnected/outlier geometry.
- Complete headstock, tuners, nut, neck, frets, body, bridge, pickups/sound hole, and six strings.
- Six separately named strings (`string_01` through `string_06`) with enough longitudinal segments for deformation.
- Separately named body, fretboard, fret, bridge, headstock, and hardware meshes.
- Mobile target: about 40k–100k triangles for LOD0, 15k–35k for LOD1, and ideally no more than 20–25 draw calls.
- PBR base color, normal, and packed occlusion/roughness/metallic textures; 2K source maps with validated 1K mobile variants.
- UVs and tangents present, sensible roughness/metalness, no baked lighting, and no reliance on desktop-only extensions.
- Author-provided bridge/nut/string anchors or a documented local coordinate frame for exact calibration.

## Approval decisions

Replacement integration on 2026-10-21 adds RedGreg's acoustic FBX and rarerex's Explorer GLB as separate development candidates, restored 1K PBR materials, a Poly Haven HDRI/PMREM environment, old/new switching, musical-time string phase, and frozen onset/rise inspection. Real WebGL captures cover desktop, phone and tablet. See `NEW_GUITAR_ASSET_EVALUATION.md` and `new-guitar-assets/` for inventory, licenses, GLB validation, calibration, pixel-change evidence and approval decisions. Candidate files are local/ignored and served by development middleware, not collected into release exports. Production Practice and its GLBs remain unchanged.

Before production implementation, choose:

1. Visual intensity: restrained, balanced, or pronounced.
2. Rising-note treatment: keep the musical glyph, simplify it further, or remove the rise entirely.
3. Asset plan: approve acoustic as an interim model while sourcing replacements, or pause production redesign until both premium GLBs are ready.
4. Electric plan: replace it, or explicitly accept a non-premium full-view result caused by the current asset.
