# New guitar asset evaluation — 2026-10-21

Both replacement guitars are integrated in the development-only Performance Lab and inspected in real WebGL. Production Practice, production model definitions and original GLBs remain in place. No Phase 16 work or Git commit was performed.

## Intake and provenance

The first scan found textures and an EXR; the user subsequently supplied the missing FBX/GLB and both source listings. All five originals are directly under `assets/incoming-3d/`.

| Original | Bytes | Contents |
| --- | ---: | --- |
| `textures.zip` | 60,698,211 | 15 PNGs and 3 shader JSONs in 1k/2k/4k; acoustic |
| `White+Variation+Textures.zip` | 5,408,055 | 3 PNGs under the original `White Variation Texutres/` spelling; electric |
| `Acoustic+guitar.fbx` | 333,504 | One acoustic mesh, UVs, one source material |
| `angularstyle.glb` | 1,222,096 | Two overlapping alternative guitar meshes; no embedded textures/materials |
| `studio_small_09_4k.exr` | 18,542,321 | 4096×2048 PIZ EXR |

`new-guitar-assets/intake.json` lists every archive member, size, image dimensions, original SHA-256 and sanitized download evidence. Both ZIPs were preflighted before extraction, then read completely with CRC verification. The intake script rejects traversal, absolute/drive/UNC paths, alternate streams, Windows reserved devices, links, case duplicates, file/directory collisions, encryption, extreme compression ratios and excessive sizes. Limits: 4,096 entries, 256 MiB per entry and 1 GiB expanded per archive. Fresh destinations and exclusive file creation prevent overwrites.

The latest extraction is `assets/incoming-3d/.working/intake-uq5rmpg2/`; earlier inspection files remain available. Originals and candidate binaries are ignored by Git. Local acquisition timestamps indicate 2026-10-21; exact account download dates were not independently verified. Signed URL queries are excluded.

## Licensing

- Acoustic: [RedGreg's listing](https://www.cgtrader.com/free-3d-models/interior/other/acoustic-guitar-pbr-game-ready), ID 2277549.
- Electric: [rarerex's listing](https://www.cgtrader.com/free-3d-models/sports/music/angular-style-electric-guitar), ID 5772794.
- Both official listings identify royalty-free terms with a no-AI condition; listing IDs match local download evidence. No license/README is inside either ZIP.
- [CGTrader terms](https://www.cgtrader.com/pages/terms-and-conditions), sections 21A, 21B and 24, condition commercial incorporated-product use on their restrictions and require safeguards against end-user asset access. Free download is not public-domain status. Standalone redistribution/public asset commits are not cleared. Commercial APK/IPA packaging, branding/trademarks and account-specific download evidence remain release-review items.
- [Studio Small 09](https://polyhaven.com/a/studio_small_09) is by Sergej Majboroda under [Poly Haven CC0](https://polyhaven.com/license), permitting commercial use and redistribution. Filename, dimensions, byte size and download origin support identity; no official checksum comparison was performed.

`provenance.json` records those findings and keeps release/public-asset approval false. Models were converted locally with Blender, without generating replacement geometry or reference artwork.

## Quality and measured metrics

| Metric | Old acoustic | New acoustic | Old electric | New electric |
| --- | ---: | ---: | ---: | ---: |
| GLB bytes | 4,561,168 | 3,755,068 | 1,346,868 | 2,900,212 |
| GLB MiB | 4.35 | 3.58 | 1.28 | 2.77 |
| Triangles | 39,216 | 11,145 | 25,364 | 12,167 |
| Exported vertices | 34,540 | 7,969 | 28,232 | 13,120 |
| Meshes / materials | 10 / 10 | 1 / 1 | 133 / 7 | 1 / 1 |
| Embedded maps | 2×2K JPEG | 3×1K PNG | none | 3×1K PNG |

The acoustic source has 6,239 vertices. The imported selected electric mesh has 12,307 vertices; its listing may use welded counts. Exported attributes split at UV/normal/tangent seams and are not unique spatial vertex counts.

Both new models visibly include a full body, neck, headstock, tuners, bridge, nut, frets and six static strings. Parts remain combined in one mesh; there are no six individually named string objects. Dynamic ribbons overlay the originals. Source electric contains overlapping V and Explorer alternatives; only `angular` is included in the derivative. The original retains both. No animation or skin is needed.

The new acoustic shows richer wood, binding, fretboard and hardware than the baseline. New electric provides a coherent full-instrument silhouette and textured hardware with far fewer primitives than the old 133-mesh asset. Its finish is deliberately worn. These are visibly stronger prototypes, with 1K close-up softness, baked surface detail, branding and static-string overlays still limiting final approval. Triangle/draw-call improvements do not establish native performance.

## Conversion

Tools: Blender 5.2.2 LTS and its glTF exporter; Khronos glTF Validator via temporary npm execution. No project dependency was added.

1. Run `scripts/intake-guitar-assets.py --extract` with Python 3.
2. Run Blender in background with `--python scripts/inspect-candidate-models.py` for hierarchy/UV/material evidence.
3. Run Blender with `--python scripts/build-prototype-guitars.py`.
4. Run `npm exec --yes --package=gltf-validator -- node scripts/validate-prototype-assets.mjs`.

Source transforms are applied and bounds centered, with length normalized to 1.05 units, +Y toward headstock, +Z toward the visible face. Acoustic faces are explicitly triangulated before tangent export. UVs, normals and tangents are preserved. No decimation or runtime compression decoder was needed.

The acoustic 1K set supplies base color, normal and separate metallic/roughness maps; height is not used for displacement. The electric 2K set is downsampled to 1K, with base color, normal and packed AORM. Preview uses G for roughness and B for metallic; the author's mentioned AORM README was not supplied, so that interpretation remains provisional. AO is not separately exported. Final GLBs embed three 1024² PNGs each with no external dependencies.

The 4K EXR becomes a linear 1024×512 HDR, **1,608,057 bytes (1.53 MiB)**. HDRLoader/PMREM supplies environment lighting/reflections with a navy background, warm key, cool rim and low-opacity shadow receiver. Originals remain unchanged.

`source-models.json`, `converted-models.json` and `glb-validation.json` retain measurements. Each new GLB passes Khronos validation with **0 errors and 0 warnings**. File size is not decoded GPU memory: each uncompressed RGBA 1K map alone is about 4 MiB before mipmaps.

## Development isolation and URL

Open **http://localhost:8081/performance-lab** while Metro is running. The verified server uses the existing normal local copy at `C:/Users/Okul/AppData/Local/Temp/FretFlow3D-visual-prototype-20261021`. OneDrive caused a Metro `EINVAL readlink` error in the primary checkout.

Registration remains in `modelRegistry.ts`, with separate candidate calibration in `modelCalibration.ts`. Production entries were not replaced. Candidate binaries are local/ignored and served from a fixed-file `/__prototype-assets/` development middleware endpoint. Only the two derived GLBs and derived HDR are accessible there; no arbitrary paths or intake originals are served. Rebuild candidates in fresh checkouts before opening the lab.

An initial static-reference export collected candidate GLBs despite a development condition. After replacing static registration with the development endpoint, a **fresh release web export** retained exactly two production GLBs and all 100 WAVs, with no candidate GLB/HDR binaries. `scripts/verify-prototype-export.mjs` verifies content hashes. The release lab route still redirects.

## Camera and calibration

| Candidate | Min bounds | Max bounds | Nut | Bridge | Nut / bridge string span |
| --- | --- | --- | --- | --- | --- |
| Acoustic | `[-.197535,-.525,-.046395]` | `[.197535,.525,.046395]` | `[0,.3617,.043]` | `[0,-.3257,.043]` | `.038 / .058` |
| Electric | `[-.209615,-.525,-.035329]` | `[.209615,.525,.035329]` | `[-.0223,.3197,.026]` | `[-.0223,-.3523,.026]` | `.035 / .044` |

Anchors are measured approximations from normalized geometry and orthographic references, checked in WebGL, not author-supplied precision anchors. All targets reuse `mapFretboardPosition`, with 1=high E and 6=low E.

The 34° camera fits transformed bounds, uses a slightly angled overhead view, and rotates the instrument only when stage aspect warrants it. Close mode fits the speaking span with room for note glyphs. Full guitar resets orbit/zoom. Phone stage height is explicitly constrained to avoid a canvas/flex feedback enlargement; adjacent Pluck/Note/Chord/Close-up buttons keep effects usable while the guitar is visible. Tablet title overlays are reduced to avoid headstock overlap.

## String and rising-note behavior

Six independent segmented ribbons span nut to bridge. Before a fretted contact the string remains stationary; contact-to-bridge vibrates. Open strings use the full speaking span. Onset, oscillation phase, decay, glyph rise and fade derive from `PracticeTimeline` musical milliseconds. Bound/anchor/contact computations are cached outside frame updates.

The oscillation is an exaggerated visual illustration, not a pitch-frequency physical simulation. Existing development-test effects stretch the inspection envelope 4×, and 0.5× mode slows the same clock further. Production audio scheduling and musical timing remain unchanged.

A cyan fret marker, visible string displacement and violet musical glyph share onset timing. All glyph parts fade together, face the camera and rise toward screen-up in both orientations. Chords activate six strings and fan note glyphs. Inspect onset/rise freezes the actual timeline; Clear effects uses timeline seek, with no separate playback clock.

## Real WebGL evidence

Browser captures in `new-guitar-assets/screenshots/` include:

- Old/new acoustic full desktop; old/new electric full desktop.
- New acoustic close idle, fretted onset, open string, six-string chord and rising note.
- Both new guitars full phone, acoustic close phone, and electric full tablet.

Named files use `old-*` / `new-*` prefixes. Desktop baseline comparisons include 1280×720 frames; detailed inspection uses 1440×1000, phone 390×844, tablet 1024×768. These are real WebGL screenshots, not generated artwork or native GPU evidence.

At a fixed 1440×1000 camera, stage-only JPEG comparison excludes controls and measures **3,676 pixels** changing by >24 RGB levels between idle and fretted onset; **3,205** are in the string region. The violet glyph centroid rises **43.35 px**, while mean blue intensity decreases **216.13 → 160.38**. See `frame-verification.json` and `scripts/check-prototype-frames.py` (Pillow). This establishes visible changes and rise/fade, not exact native audio/visual latency.

## Validation and remaining decisions

Checks cover TypeScript, Expo ESLint, Phase 3, both Phase 15 suites, candidate calibration/camera/string behavior, five archive-safety tests, Khronos GLB validation, Expo web export, release asset exclusion, screenshot pixel/rise/fade analysis and `git diff --check`. Final command outcomes and Graphify status are in `new-guitar-assets/validation.md`.

User visual approval is still needed before production promotion. Electric packed-map interpretation, commercial packaging/extraction safeguards, download-license evidence and branding remain review items. Physical Android/iOS GL, touch/orientation, frame pacing, memory and thermals remain unverified. No third-party assets were committed, and existing user changes, including @expo/ngrok, were preserved.
