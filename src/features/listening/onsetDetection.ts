import type { CalibrationSettings, PitchObservation } from './types';

export class OnsetDetectionEngine {
  private previousRms = 0;
  private candidateMidi: number | null = null;
  private stableFrames = 0;
  private candidateHadEnergyRise = false;
  private lastOnsetMs = -Infinity;
  private armed = true;

  constructor(private minimumRetriggerMs = 220) {}

  process(observation: PitchObservation | null, rms: number, timestampSeconds: number, calibration: CalibrationSettings) {
    const timestampMs = timestampSeconds * 1000;
    const gate = Math.max(calibration.noiseFloor, calibration.signalThreshold);
    if (rms < gate * 0.65) {
      this.armed = true;
      this.candidateMidi = null;
      this.stableFrames = 0;
      this.candidateHadEnergyRise = false;
      this.previousRms = rms;
      return null;
    }
    if (!observation || observation.confidence < calibration.confidenceThreshold) {
      this.previousRms = rms;
      return null;
    }

    const energyRise = this.previousRms <= gate || rms >= this.previousRms * 1.18;
    if (this.candidateMidi === observation.midi) this.stableFrames += 1;
    else { this.candidateMidi = observation.midi; this.stableFrames = 1; this.candidateHadEnergyRise = energyRise; }
    this.previousRms = rms;
    if (!this.armed || !this.candidateHadEnergyRise || this.stableFrames < 2 || timestampMs - this.lastOnsetMs < this.minimumRetriggerMs) return null;

    this.armed = false;
    this.lastOnsetMs = timestampMs;
    return observation;
  }

  reset() {
    this.previousRms = 0;
    this.candidateMidi = null;
    this.stableFrames = 0;
    this.candidateHadEnergyRise = false;
    this.lastOnsetMs = -Infinity;
    this.armed = true;
  }
}
