import { audioAssetManifestById, isProductionAudioAsset, recordedRootMidi, recordedVelocityLayers } from './audioAssetManifest';
import { recordedAudioSources } from './recordedAudioAssets';
import type { GuitarSampleZone } from './sampleBank';

export const recordedSampleBank: GuitarSampleZone[] = (['Akustik', 'Elektro'] as const).flatMap((guitar) => recordedRootMidi.flatMap((rootMidi) => recordedVelocityLayers.map((layer): GuitarSampleZone => {
  const prefix = guitar === 'Akustik' ? 'acoustic' : 'electric';
  const assetId = `recorded-${prefix}-${rootMidi}-${layer}`;
  const asset = audioAssetManifestById.get(assetId);
  const source = recordedAudioSources[assetId];
  return {
    assetId, guitar, rootMidi, minimumMidi: Math.max(40, rootMidi - 2), maximumMidi: Math.min(67, rootMidi + 2),
    maximumPitchShiftSemitones: 2, layer, sourceKind: 'recorded',
    attackMs: guitar === 'Akustik' ? 8 : 4, sustainMs: 2200, releaseMs: 180, naturalDurationMs: 2600,
    gainDb: -3, licenseId: assetId, source,
    productionEligible: Boolean(asset && typeof source === 'number' && isProductionAudioAsset(asset)),
  };
})));
