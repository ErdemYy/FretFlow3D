import type { GuitarType } from '@/types';
import { audioAssetManifestById, isProductionAudioAsset } from './audioAssetManifest';
import { noteAudioSources } from './audioAssets';
import { recordedSampleBank } from './recordedSampleBank';
import {
  resolveSampleZone, synthesizedFallbackZones,
  type ResolvedSampleDescriptor, type SampleZoneDescriptor,
} from './sampleBankModel';

export { availableMidiRange, gainDbToLinear, resolveSampleDescriptor, resolveSampleZone, velocityLayerFor } from './sampleBankModel';
export type { ResolvedSampleDescriptor, SampleSourceKind, SampleZoneDescriptor, VelocityLayer } from './sampleBankModel';

export interface GuitarSampleZone extends SampleZoneDescriptor { source: number }
export interface ResolvedGuitarSample extends ResolvedSampleDescriptor { source: number }

export const sampleBank: GuitarSampleZone[] = [...recordedSampleBank, ...synthesizedFallbackZones.map((zone) => {
  const asset = audioAssetManifestById.get(zone.assetId);
  const source = noteAudioSources[zone.guitar][zone.rootMidi];
  return { ...zone, source, productionEligible: Boolean(asset && zone.licenseId === asset.id && typeof source === 'number' && isProductionAudioAsset(asset)) };
})];

export function resolveGuitarSample(guitar: GuitarType, midi: number, velocity: number): ResolvedGuitarSample | null {
  const descriptor = resolveSampleZone(sampleBank, guitar, midi, velocity);
  if (!descriptor) return null;
  const bound = sampleBank.find((zone) => zone.assetId === descriptor.assetId && zone.layer === descriptor.layer);
  return bound ? { ...descriptor, source: bound.source } : null;
}
