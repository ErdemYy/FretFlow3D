import type { NoteEvent } from '../types';
import { getNotePhase, RELEASE_MS, TARGET_WINDOW_MS } from './noteAnimation';

export interface InstrumentEffectState {
  visible: boolean;
  impactScale: number;
  vibrationOffset: number;
  vibrationStrength: number;
  releaseProgress: number;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function getInstrumentEffectState(note: NoteEvent, musicalTimeMs: number, reduceMotion = false): InstrumentEffectState {
  const phase = getNotePhase(note, musicalTimeMs);
  const targetProgress = clamp01((musicalTimeMs - note.startMs) / TARGET_WINDOW_MS);
  const releaseProgress = clamp01((musicalTimeMs - note.startMs - TARGET_WINDOW_MS) / RELEASE_MS);
  const vibrationStrength = phase === 'target' ? 1 : phase === 'release' ? Math.max(0, 1 - releaseProgress * 2.4) : 0;
  const visible = phase === 'target' || (phase === 'release' && releaseProgress < 0.28);
  return {
    visible,
    impactScale: reduceMotion ? 1 : phase === 'target' ? 0.82 + targetProgress * 0.45 : 1.27 + releaseProgress * 0.7,
    vibrationOffset: reduceMotion ? 0 : Math.sin(musicalTimeMs * 0.115 + note.string * 1.7) * 0.018 * vibrationStrength,
    vibrationStrength,
    releaseProgress,
  };
}
