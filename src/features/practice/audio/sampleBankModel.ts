import type { GuitarType } from '@/types';

export type SampleSourceKind = 'recorded' | 'synthesized-fallback';
export type VelocityLayer = 'soft' | 'medium' | 'hard';
export const SYNTH_MIDI_MIN = 40;
export const SYNTH_MIDI_MAX = 67;
export const MAX_PITCH_SHIFT_SEMITONES = 2;

export interface SampleZoneDescriptor {
  assetId: string;
  guitar: GuitarType;
  rootMidi: number;
  minimumMidi: number;
  maximumMidi: number;
  maximumPitchShiftSemitones: number;
  layer: VelocityLayer;
  sourceKind: SampleSourceKind;
  attackMs: number;
  sustainMs: number;
  releaseMs: number;
  naturalDurationMs: number;
  gainDb: number;
  licenseId: string;
  productionEligible: boolean;
}

export interface ResolvedSampleDescriptor extends SampleZoneDescriptor {
  requestedMidi: number;
  pitchShiftSemitones: number;
  playbackRate: number;
}

export const velocityLayerFor = (velocity: number, guitar?: GuitarType): VelocityLayer => {
  const softCeiling = guitar === 'Akustik' ? 48 / 127 : guitar === 'Elektro' ? 42 / 127 : 0.45;
  const mediumCeiling = guitar === 'Akustik' ? 96 / 127 : guitar === 'Elektro' ? 84 / 127 : 0.78;
  return velocity <= softCeiling ? 'soft' : velocity <= mediumCeiling ? 'medium' : 'hard';
};
export const gainDbToLinear = (gainDb: number) => 10 ** (gainDb / 20);

const layerDistance = (requested: VelocityLayer, candidate: VelocityLayer) => {
  const order: VelocityLayer[] = ['soft', 'medium', 'hard'];
  return Math.abs(order.indexOf(requested) - order.indexOf(candidate));
};

export function resolveSampleZone(zones: SampleZoneDescriptor[], guitar: GuitarType, midi: number, velocity: number): ResolvedSampleDescriptor | null {
  if (!Number.isInteger(midi) || !Number.isFinite(velocity) || velocity <= 0) return null;
  const requestedLayer = velocityLayerFor(Math.min(1, velocity), guitar);
  const candidates = zones.filter((zone) => zone.productionEligible && zone.guitar === guitar && midi >= zone.minimumMidi && midi <= zone.maximumMidi)
    .map((zone) => ({ zone, shift: midi - zone.rootMidi }))
    .filter(({ zone, shift }) => Math.abs(shift) <= Math.min(MAX_PITCH_SHIFT_SEMITONES, zone.maximumPitchShiftSemitones))
    .sort((left, right) => {
      const sourceRank = (left.zone.sourceKind === 'recorded' ? 0 : 100) - (right.zone.sourceKind === 'recorded' ? 0 : 100);
      if (sourceRank) return sourceRank;
      const layerRank = layerDistance(requestedLayer, left.zone.layer) - layerDistance(requestedLayer, right.zone.layer);
      return layerRank || Math.abs(left.shift) - Math.abs(right.shift) || left.zone.assetId.localeCompare(right.zone.assetId);
    });
  const selected = candidates[0];
  if (!selected) return null;
  return { ...selected.zone, requestedMidi: midi, pitchShiftSemitones: selected.shift, playbackRate: 2 ** (selected.shift / 12) };
}

export const synthesizedFallbackZones: SampleZoneDescriptor[] = (['Akustik', 'Elektro'] as const).flatMap((guitar) =>
  Array.from({ length: SYNTH_MIDI_MAX - SYNTH_MIDI_MIN + 1 }, (_, index) => {
    const midi = SYNTH_MIDI_MIN + index;
    const prefix = guitar === 'Akustik' ? 'acoustic' : 'electric';
    return (['soft', 'medium', 'hard'] as const).map((layer): SampleZoneDescriptor => ({
      assetId: `${prefix}-${midi}`, guitar, rootMidi: midi, minimumMidi: midi, maximumMidi: midi, maximumPitchShiftSemitones: 0,
      layer, sourceKind: 'synthesized-fallback', attackMs: guitar === 'Akustik' ? 8 : 4, sustainMs: guitar === 'Akustik' ? 250 : 330,
      releaseMs: guitar === 'Akustik' ? 360 : 460, naturalDurationMs: 820, gainDb: layer === 'soft' ? -3 : layer === 'hard' ? 0 : -1.2,
      licenseId: `${prefix}-${midi}`, productionEligible: true,
    }));
  }).flat());

export function resolveSampleDescriptor(guitar: GuitarType, midi: number, velocity: number) {
  return resolveSampleZone(synthesizedFallbackZones, guitar, midi, velocity);
}

export const availableMidiRange = (_guitar: GuitarType) => ({ minimum: SYNTH_MIDI_MIN, maximum: SYNTH_MIDI_MAX });
