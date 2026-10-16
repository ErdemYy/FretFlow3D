import type { MatchContext, PitchObservation, PracticeFeedback } from './types';

export class ListeningPracticeMatcher {
  private matched = new Set<string>();

  match(observation: PitchObservation, context: MatchContext): PracticeFeedback {
    if (observation.confidence < context.calibration.confidenceThreshold) return { kind: 'detected', label: 'Nota algılandı', observed: observation };
    const compensatedTime = context.musicalTimeMs - context.calibration.latencyOffsetMs * context.speed;
    const tolerance = context.calibration.timingToleranceMs * context.speed;
    const candidates = context.notes
      .filter((note) => !this.matched.has(note.id) && Math.abs(note.startMs - compensatedTime) <= tolerance)
      .sort((left, right) => {
        const leftPitchPenalty = left.midi === observation.midi ? 0 : 1;
        const rightPitchPenalty = right.midi === observation.midi ? 0 : 1;
        return leftPitchPenalty - rightPitchPenalty || Math.abs(left.startMs - compensatedTime) - Math.abs(right.startMs - compensatedTime);
      });
    const expected = candidates[0];
    if (!expected) return { kind: 'timing-unverified', label: 'Zamanlama kontrol edilemedi', observed: observation };
    this.matched.add(expected.id);
    const timingDeltaMs = compensatedTime - expected.startMs;
    return expected.midi === observation.midi
      ? { kind: 'correct', label: 'Doğru nota', expected, observed: observation, timingDeltaMs }
      : { kind: 'different', label: 'Farklı nota', expected, observed: observation, timingDeltaMs };
  }

  reset() { this.matched.clear(); }
}
