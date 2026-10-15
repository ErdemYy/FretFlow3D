# Guitar Assets and Attribution

Runtime assets are GLB 2.0 files under `assets/models/`. The PNG files under `assets/images/` are design references only and are not used to simulate a 3D viewport.

| Use | Path | Size | Meshes | Vertices | Triangles | Materials | Embedded textures | Status |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Acoustic production | `assets/models/acoustic/acoustic_guitar_realistic_details.glb` | 4,561,168 B | 10 | 34,540 | 39,216 | 10 | 2 JPEG | Integrated |
| Acoustic alternate | `assets/models/acoustic/acoustic_guitar.glb` | 11,127,068 B | 12 | 20,486 | 28,758 | 12 | 5 | Kept, not loaded |
| Electric production | `assets/models/electric/electric_guitar.glb` | 1,346,868 B | 133 | 28,232 | 25,364 | 7 | 0 | Integrated |

All three files have valid GLB magic, version 2 headers, matching declared byte lengths, JSON mesh data, and no external buffer/image path dependency. Run `npm run validate:assets` after replacing one. The validator also rejects empty renderable mesh sets and external URIs.

## Orientation and calibration

The acoustic production bounds are `[-0.258293, 0.000259, -0.697478]` to `[0.30317, 0.154846, 0.753562]`. Its bridge/nut anchors are `[0.018, 0.145, 0.565]` and `[0.018, 0.145, -0.525]`; 20 frets and six string paths are represented by the asset geometry.

The electric bounds are `[-1.98452, -0.166005, -1.870767]` to `[2.585131, 1.407771, 1.139469]`. Its bridge/nut anchors are `[-0.18, 0.72, -0.16]` and `[1.68, 1.15, -1.27]`; geometry inspection identifies six strings and 21 consecutive fret elements.

The application normalizes both coordinate systems at runtime rather than baking model-specific camera coordinates.

## Required attribution

- **Acoustic Guitar Realistic Details** by **#DTrader163**, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Original Sketchfab model](https://sketchfab.com/3d-models/acoustic-guitar-realistic-details-f75d5b46891c48d4801e1095c33a04f0).
- **Electric Guitar** by **Michele**, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Original Sketchfab model](https://sketchfab.com/3d-models/electric-guitar-1653a9177e4b4658923af965aa034a74).
- The unused alternate [**Acoustic Guitar**](https://sketchfab.com/3d-models/acoustic-guitar-ce63135788664884adb41ec0e16aac0b) is by **Dzenly** and licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Its attribution metadata is embedded in the GLB and must be retained if it becomes a runtime asset.

These notices must accompany redistribution. Editing or compressing the model does not remove the attribution requirement.
