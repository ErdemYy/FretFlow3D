import type { NoteEvent, PlaybackSpeed } from '@/features/practice/types';

export type PcmEncoding = 'float32' | 'int16';
export type MicrophonePermissionState = 'undetermined' | 'granted' | 'denied' | 'unavailable';

export interface AudioInputBuffer {
  data: ArrayBuffer;
  sampleRate: number;
  channels: number;
  encoding: PcmEncoding;
  timestamp: number;
}

export interface MicrophoneInputAdapter {
  getPermission(): Promise<MicrophonePermissionState>;
  requestPermission(): Promise<MicrophonePermissionState>;
  start(onBuffer: (buffer: AudioInputBuffer) => void, onInterruption?: () => void): Promise<void>;
  stop(): void | Promise<void>;
}

export interface CalibrationSettings {
  noiseFloor: number;
  signalThreshold: number;
  latencyOffsetMs: number;
  confidenceThreshold: number;
  timingToleranceMs: number;
  tuningToleranceCents: number;
}

export const DEFAULT_CALIBRATION: CalibrationSettings = {
  noiseFloor: 0.006,
  signalThreshold: 0.014,
  latencyOffsetMs: 0,
  confidenceThreshold: 0.82,
  timingToleranceMs: 180,
  tuningToleranceCents: 5,
};

export interface PitchObservation {
  frequency: number;
  midi: number;
  noteName: string;
  cents: number;
  confidence: number;
  timestamp: number;
  rms: number;
}

export interface ListeningUpdate {
  observation: PitchObservation | null;
  onset: PitchObservation | null;
  inputRms: number;
  droppedBuffers: number;
}

export type ListeningSessionStatus = 'idle' | 'requesting-permission' | 'listening' | 'denied' | 'unavailable' | 'error';

export interface ListeningSessionState extends ListeningUpdate {
  status: ListeningSessionStatus;
  errorMessage: string | null;
  onsetSequence: number;
}

export type PracticeFeedbackKind = 'detected' | 'correct' | 'different' | 'timing-unverified' | 'no-signal';

export interface PracticeFeedback {
  kind: PracticeFeedbackKind;
  label: string;
  expected?: NoteEvent;
  observed?: PitchObservation;
  timingDeltaMs?: number;
}

export interface MatchContext {
  notes: NoteEvent[];
  musicalTimeMs: number;
  speed: PlaybackSpeed;
  calibration: CalibrationSettings;
}
