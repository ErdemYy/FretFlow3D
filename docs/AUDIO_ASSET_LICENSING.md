# Audio Asset Licensing and Distribution Attribution

`src/features/practice/audio/audioAssetManifest.ts` is the production provenance and eligibility gate. Every packaged practice WAV has an author, source path, license type, permission status, and required credit field. Third-party assets need a source URL and license URL. Phase 8B includes 42 CC0 recordings and 58 project-original synthesized WAVs, for 100 entries total.

## Integrated recordings

| Bank | Selected recordings | Commercial use | Redistribution and modification | Evidence |
| --- | ---: | --- | --- | --- |
| Meta Open Sound steel guitar | 21 WAV derivatives, 7 MIDI roots × 3 velocities | Yes | Explicitly permitted under CC0 | [Meta repository](https://github.com/facebookincubator/Meta-open-sound), [release](https://github.com/facebookincubator/Meta-open-sound/releases/tag/meta-steel-guitar-v1.0.0), [license](https://github.com/facebookincubator/Meta-open-sound/blob/main/LICENSE) |
| Karoryfer Black And Green Guitars, green twang | 21 WAV derivatives, 7 MIDI roots × 3 velocities | Yes | Free libraries declared CC0; release archive contains CC0 text | [Karoryfer policy](https://shop.karoryfer.com/pages/free-samples), [release](https://github.com/sfzinstruments/karoryfer.black-and-green-guitars/releases/tag/v1.000), [license](https://github.com/sfzinstruments/karoryfer.black-and-green-guitars/blob/main/LICENSE) |

CC0 does not require attribution, but the manifest records author/source. Archive hashes, per-file source/output hashes, and processing history are in `PHASE8B_AUDIO_PROVENANCE.json`. Meta's published WAV archive hash was matched before extraction. Karoryfer's archive carries the CC0 license; its hash was measured locally. Original files were not edited.

## Researched but not integrated

| Candidate | Finding | Decision |
| --- | --- | --- |
| [University of Iowa Musical Instrument Samples](https://theremin.music.uiowa.edu/MIS.html), [guitar page](https://theremin.music.uiowa.edu/MISguitar.html) | The university allows downloads for projects without restrictions and offers pp/mf/ff classical guitar scales. The page does not separately spell out raw-sample redistribution in an app. | Defer; Meta supplies explicit CC0 redistribution evidence and source WAVs. |
| [Philharmonia samples](https://philharmonia.co.uk/resources/sound-samples/) | Commercial musical works are allowed, but samples must not be made available as-is or as a sampler instrument. | Exclude from this app's note sampler. |
| [VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/) | CC0 and redistribution friendly; the published collection is primarily orchestral, not a matching acoustic/electric guitar bank. | No guitar asset imported. |

## Release policy

Unknown, noncommercial, pending, rejected, or source URL-less third-party assets are excluded by `isProductionAudioAsset`. A later replacement recording must be inspected individually, entered into the manifest and intake map, tied to immutable license evidence, and checked for commercial redistribution. Source and processing history must remain traceable. A build/export confirms packaging, not listening quality or native audio behavior.
