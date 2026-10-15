import type { Vector3Tuple } from '@/features/guitar3d/types';
import type { NoteEvent } from '../types';

export type NotePhase = 'hidden' | 'approach' | 'target' | 'release';
export interface NoteAnimationState { phase: NotePhase; progress: number; opacity: number; scale: number; position: Vector3Tuple }

export const DEFAULT_PREVIEW_MS = 2000;
export const TARGET_WINDOW_MS = 150;
export const RELEASE_MS = 720;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOutCubic = (value: number) => 1 - (1 - value) ** 3;

export function getNotePhase(note: NoteEvent, musicalTimeMs: number, previewMs = DEFAULT_PREVIEW_MS): NotePhase {
  const relative = musicalTimeMs - note.startMs;
  if (relative < -previewMs || relative >= TARGET_WINDOW_MS + RELEASE_MS) return 'hidden';
  if (relative < 0) return 'approach';
  if (relative < TARGET_WINDOW_MS) return 'target';
  return 'release';
}

export function getCurrentNoteEvent(notes: NoteEvent[], musicalTimeMs: number) {
  const visibleTime = Math.max(0, musicalTimeMs);
  for (let index = notes.length - 1; index >= 0; index -= 1) {
    if (notes[index].startMs <= visibleTime) return notes[index];
  }
  return notes[0];
}

export function getNoteAnimation(note: NoteEvent, target: Vector3Tuple, musicalTimeMs: number, previewMs = DEFAULT_PREVIEW_MS, leftHanded = false): NoteAnimationState {
  const phase = getNotePhase(note, musicalTimeMs, previewMs);
  if (phase === 'hidden') return { phase, progress: 0, opacity: 0, scale: 0.75, position: target };
  if (phase === 'approach') {
    const progress = easeOutCubic(clamp01((musicalTimeMs - (note.startMs - previewMs)) / previewMs));
    const lane = (note.string - 3.5) * 0.025 * (leftHanded ? -1 : 1);
    return { phase, progress, opacity: clamp01(progress * 1.4), scale: 0.78 + progress * 0.22, position: [target[0] + lane * (1 - progress), target[1] + 0.42 * (1 - progress), target[2] + 1.25 * (1 - progress)] };
  }
  if (phase === 'target') {
    const progress = clamp01((musicalTimeMs - note.startMs) / TARGET_WINDOW_MS);
    return { phase, progress, opacity: 1, scale: 1.18 - progress * 0.18, position: target };
  }
  const progress = clamp01((musicalTimeMs - note.startMs - TARGET_WINDOW_MS) / RELEASE_MS);
  return { phase, progress, opacity: 1 - progress, scale: 1 - progress * 0.25, position: [target[0], target[1] + progress * 0.34, target[2] + progress * 0.2] };
}
