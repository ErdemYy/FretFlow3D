import type { GuitarType } from '@/types';

export type SampleSourceKind = 'recorded' | 'synthesized-fallback';
export type VelocityLayer = 'soft' | 'medium' | 'hard';
export const SYNTH_MIDI_MIN = 40;
export const SYNTH_MIDI_MAX = 67;

export interface SampleDescriptor {
  guitar: GuitarType;
  midi: number;
  layer: VelocityLayer;
  sourceKind: SampleSourceKind;
  attackMs: number;
  releaseMs: number;
  naturalDurationMs: number;
  licenseId: string;
}

export const velocityLayerFor = (velocity: number): VelocityLayer => velocity < 0.45 ? 'soft' : velocity < 0.78 ? 'medium' : 'hard';

export function resolveSampleDescriptor(guitar: GuitarType, midi: number, velocity: number): SampleDescriptor | null {
  if (!Number.isInteger(midi) || midi < SYNTH_MIDI_MIN || midi > SYNTH_MIDI_MAX) return null;
  return {
    guitar, midi, layer: velocityLayerFor(velocity), sourceKind: 'synthesized-fallback',
    attackMs: guitar === 'Akustik' ? 8 : 4, releaseMs: guitar === 'Akustik' ? 360 : 460, naturalDurationMs: 820,
    licenseId: 'fretflow-generated-v1',
  };
}

export const availableMidiRange = (_guitar: GuitarType) => ({ minimum: SYNTH_MIDI_MIN, maximum: SYNTH_MIDI_MAX });
