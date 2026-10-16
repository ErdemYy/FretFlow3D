import { midiToTurkishNoteName } from '@/features/guitar3d/fretboardMapping';
import { calculateRms } from './pcm';
import type { CalibrationSettings, PitchObservation } from './types';

const MIN_GUITAR_FREQUENCY = 70;
const MAX_GUITAR_FREQUENCY = 1400;
const YIN_THRESHOLD = 0.06;

export class PitchDetectionEngine {
  private difference = new Float32Array(0);
  private normalizedDifference = new Float32Array(0);

  detect(samples: Float32Array, sampleRate: number, timestamp: number, calibration: CalibrationSettings): PitchObservation | null {
    const rms = calculateRms(samples);
    if (!Number.isFinite(sampleRate) || sampleRate <= 0 || samples.length < 1024 || rms < Math.max(calibration.noiseFloor, calibration.signalThreshold)) return null;

    const minimumTau = Math.max(2, Math.floor(sampleRate / MAX_GUITAR_FREQUENCY));
    const maximumTau = Math.min(Math.floor(sampleRate / MIN_GUITAR_FREQUENCY), Math.floor(samples.length / 2) - 1);
    if (maximumTau <= minimumTau) return null;
    this.ensureCapacity(maximumTau + 1);

    const analysisStart = Math.min(256, Math.floor(samples.length / 12));
    const comparisonLength = samples.length - maximumTau - analysisStart;
    const analysisStride = sampleRate >= 32000 ? 2 : 1;
    this.difference.fill(0, 0, maximumTau + 1);
    for (let tau = 1; tau <= maximumTau; tau += 1) {
      let sum = 0;
      for (let index = analysisStart; index < analysisStart + comparisonLength; index += analysisStride) {
        const delta = samples[index] - samples[index + tau];
        sum += delta * delta;
      }
      this.difference[tau] = sum;
    }

    this.normalizedDifference[0] = 1;
    let running = 0;
    for (let tau = 1; tau <= maximumTau; tau += 1) {
      running += this.difference[tau];
      this.normalizedDifference[tau] = running > 0 ? this.difference[tau] * tau / running : 1;
    }
    let candidate = -1;
    for (let tau = minimumTau; tau <= maximumTau; tau += 1) {
      if (tau >= minimumTau && this.normalizedDifference[tau] < YIN_THRESHOLD) {
        while (tau + 1 <= maximumTau && this.normalizedDifference[tau + 1] < this.normalizedDifference[tau]) tau += 1;
        candidate = tau;
        break;
      }
    }
    if (candidate < 0) return null;

    const refinedTau = this.parabolicTau(candidate, maximumTau);
    const frequency = sampleRate / refinedTau;
    const confidence = Math.max(0, Math.min(1, 1 - this.normalizedDifference[candidate]));
    if (!Number.isFinite(frequency) || frequency < MIN_GUITAR_FREQUENCY || frequency > MAX_GUITAR_FREQUENCY || confidence < calibration.confidenceThreshold) return null;

    const exactMidi = 69 + 12 * Math.log2(frequency / 440);
    const midi = Math.round(exactMidi);
    return {
      frequency,
      midi,
      noteName: midiToTurkishNoteName(midi),
      cents: (exactMidi - midi) * 100,
      confidence,
      timestamp,
      rms,
    };
  }

  private ensureCapacity(size: number) {
    if (this.difference.length >= size) return;
    this.difference = new Float32Array(size);
    this.normalizedDifference = new Float32Array(size);
  }

  private parabolicTau(tau: number, maximumTau: number) {
    if (tau <= 1 || tau >= maximumTau) return tau;
    const left = this.normalizedDifference[tau - 1];
    const center = this.normalizedDifference[tau];
    const right = this.normalizedDifference[tau + 1];
    const denominator = 2 * (2 * center - right - left);
    return Math.abs(denominator) < 1e-9 ? tau : tau + (right - left) / denominator;
  }
}
