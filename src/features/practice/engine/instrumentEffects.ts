import type { NoteEvent } from '../types';

export interface InstrumentEffectState {
  visible: boolean;
  impactVisible: boolean;
  impactOpacity: number;
  impactScale: number;
  vibrationOffset: number;
  vibrationStrength: number;
  riseProgress: number;
  releaseOpacity: number;
  releaseProgress: number;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
export const IMPACT_MS = 800;
export const VIBRATION_MS = 1100;
export const VISUAL_RELEASE_MS = 1800;

export function getTriggeredInstrumentEffectState(elapsedMs: number, string: number, reduceMotion = false): InstrumentEffectState {
  const impactProgress = clamp01(elapsedMs / IMPACT_MS);
  const vibrationProgress = clamp01(elapsedMs / VIBRATION_MS);
  const releaseProgress = clamp01(elapsedMs / VISUAL_RELEASE_MS);
  const active = elapsedMs >= 0 && elapsedMs < VISUAL_RELEASE_MS;
  const vibrationStrength = active && elapsedMs < VIBRATION_MS ? (1 - vibrationProgress) ** 1.4 : 0;
  return {
    visible: active,
    impactVisible: elapsedMs >= 0 && elapsedMs < IMPACT_MS,
    impactOpacity: active ? Math.max(0, 1 - impactProgress) : 0,
    impactScale: reduceMotion ? 1.35 : 0.9 + impactProgress * 1.65,
    vibrationOffset: reduceMotion ? 0 : Math.sin(elapsedMs * 0.17 + string * 1.7) * 0.035 * vibrationStrength,
    vibrationStrength,
    riseProgress: reduceMotion ? 0 : releaseProgress,
    releaseOpacity: active ? Math.max(0, 1 - releaseProgress) : 0,
    releaseProgress,
  };
}

export function getInstrumentEffectState(note: NoteEvent, musicalTimeMs: number, reduceMotion = false): InstrumentEffectState {
  return getTriggeredInstrumentEffectState(musicalTimeMs - note.startMs, note.string, reduceMotion);
}
