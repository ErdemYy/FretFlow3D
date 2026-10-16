import type { GuitarType } from '@/types';
import { noteAudioSources } from './audioAssets';
import { resolveSampleDescriptor, velocityLayerFor, type SampleSourceKind, type VelocityLayer } from './sampleBankModel';

export { availableMidiRange, resolveSampleDescriptor, velocityLayerFor } from './sampleBankModel';
export type { SampleSourceKind, VelocityLayer } from './sampleBankModel';

export interface GuitarSample {
  guitar: GuitarType;
  midi: number;
  layer: VelocityLayer;
  source: number;
  sourceKind: SampleSourceKind;
  attackMs: number;
  releaseMs: number;
  naturalDurationMs: number;
  licenseId: string;
}

export const sampleBank: GuitarSample[] = (Object.entries(noteAudioSources) as [GuitarType, Record<number, number>][]).flatMap(([guitar, sources]) =>
  Object.entries(sources).flatMap(([midi, source]) => (['soft', 'medium', 'hard'] as const).map((layer) => ({
    guitar, midi: Number(midi), layer, source, sourceKind: 'synthesized-fallback' as const,
    attackMs: guitar === 'Akustik' ? 8 : 4, releaseMs: guitar === 'Akustik' ? 360 : 460, naturalDurationMs: 820,
    licenseId: 'fretflow-generated-v1',
  }))));

const sampleIndex = new Map(sampleBank.map((sample) => [`${sample.guitar}:${sample.midi}:${sample.layer}`, sample]));

export function resolveGuitarSample(guitar: GuitarType, midi: number, velocity: number): GuitarSample | null {
  const descriptor = resolveSampleDescriptor(guitar, midi, velocity); if (!descriptor) return null;
  const layer = descriptor.layer;
  return sampleIndex.get(`${guitar}:${midi}:${layer}`)
    ?? sampleIndex.get(`${guitar}:${midi}:medium`)
    ?? null;
}
