import type { GraphicsQuality } from '@/features/guitar3d/types';
import { DEFAULT_CALIBRATION, type CalibrationSettings } from '@/features/listening/types';
import type { GuitarType } from '@/types';

export type TempoTier = 0.5 | 0.6 | 0.75 | 0.9 | 1;
export interface GuidedPracticeRecord { id: string; lessonId: string; completedAt: string; durationSeconds: number }
export interface PersistedState {
  guitarType: GuitarType; selectedChordId: string; leftHanded: boolean; graphicsQuality: GraphicsQuality; audioVolume: number; metronome: boolean; notifications: boolean;
  favorites: string[]; startedLessons: string[]; completedLessons: string[]; lessonSteps: Record<string, number>; lastOpenedLessonId: string | null; practiceDurationSeconds: number;
  selectedTempoTier: TempoTier; completedTempoTiers: TempoTier[]; recentGuidedPractice: GuidedPracticeRecord[];
  recentCatalogIds: string[];
  listeningCalibration: CalibrationSettings;
}

export const STORAGE_VERSION = 4;
const tempoTiers: TempoTier[] = [0.5, 0.6, 0.75, 0.9, 1];
const uniqueStrings = (value: unknown) => Array.isArray(value) ? [...new Set(value.filter((item): item is string => typeof item === 'string'))] : [];
const validTier = (value: unknown): value is TempoTier => tempoTiers.includes(value as TempoTier);
const finiteInRange = (value: unknown, fallback: number, minimum: number, maximum: number) => typeof value === 'number' && Number.isFinite(value) ? Math.min(maximum, Math.max(minimum, value)) : fallback;

function migrateCalibration(value: unknown): CalibrationSettings {
  const calibration = value && typeof value === 'object' ? value as Record<string, unknown> : {};
  return {
    noiseFloor: finiteInRange(calibration.noiseFloor, DEFAULT_CALIBRATION.noiseFloor, 0.001, 0.2),
    signalThreshold: finiteInRange(calibration.signalThreshold, DEFAULT_CALIBRATION.signalThreshold, 0.003, 0.4),
    latencyOffsetMs: finiteInRange(calibration.latencyOffsetMs, DEFAULT_CALIBRATION.latencyOffsetMs, -500, 1000),
    confidenceThreshold: finiteInRange(calibration.confidenceThreshold, DEFAULT_CALIBRATION.confidenceThreshold, 0.5, 0.99),
    timingToleranceMs: finiteInRange(calibration.timingToleranceMs, DEFAULT_CALIBRATION.timingToleranceMs, 60, 500),
    tuningToleranceCents: finiteInRange(calibration.tuningToleranceCents, DEFAULT_CALIBRATION.tuningToleranceCents, 2, 20),
  };
}

export function migrateAppState(value: unknown): PersistedState {
  const state = value && typeof value === 'object' ? value as Record<string, unknown> : {};
  return {
    guitarType: state.guitarType === 'Elektro' ? 'Elektro' : 'Akustik', selectedChordId: typeof state.selectedChordId === 'string' ? state.selectedChordId : 'c', leftHanded: state.leftHanded === true,
    graphicsQuality: state.graphicsQuality === 'Düşük' || state.graphicsQuality === 'Orta' ? state.graphicsQuality : 'Yüksek', audioVolume: typeof state.audioVolume === 'number' && Number.isFinite(state.audioVolume) ? Math.min(1, Math.max(0, state.audioVolume)) : 0.7,
    metronome: state.metronome !== false, notifications: state.notifications !== false, favorites: uniqueStrings(state.favorites), startedLessons: uniqueStrings(state.startedLessons), completedLessons: uniqueStrings(state.completedLessons),
    lessonSteps: state.lessonSteps && typeof state.lessonSteps === 'object' ? Object.fromEntries(Object.entries(state.lessonSteps as Record<string, unknown>).filter((entry): entry is [string, number] => Number.isInteger(entry[1]) && (entry[1] as number) >= 0)) : {},
    lastOpenedLessonId: typeof state.lastOpenedLessonId === 'string' ? state.lastOpenedLessonId : null, practiceDurationSeconds: typeof state.practiceDurationSeconds === 'number' && state.practiceDurationSeconds >= 0 ? Math.round(state.practiceDurationSeconds) : 0,
    selectedTempoTier: validTier(state.selectedTempoTier) ? state.selectedTempoTier : 0.5, completedTempoTiers: Array.isArray(state.completedTempoTiers) ? state.completedTempoTiers.filter(validTier) : [],
    recentGuidedPractice: Array.isArray(state.recentGuidedPractice) ? state.recentGuidedPractice.filter((item): item is GuidedPracticeRecord => Boolean(item && typeof item === 'object' && typeof (item as GuidedPracticeRecord).lessonId === 'string')).slice(0, 8) : [],
    recentCatalogIds: uniqueStrings(state.recentCatalogIds).slice(0, 8),
    listeningCalibration: migrateCalibration(state.listeningCalibration),
  };
}
