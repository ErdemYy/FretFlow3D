import type { TimelineSnapshot } from '../types';

export function getMetronomeBeatsCrossed(previousMs: number, currentMs: number, bpm: number) {
  if (currentMs < 0 || currentMs <= previousMs) return [];
  const beatMs = 60000 / bpm;
  const first = Math.max(0, Math.floor(Math.max(0, previousMs) / beatMs) + (previousMs < 0 ? 0 : 1));
  const last = Math.floor(currentMs / beatMs);
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, index) => first + index);
}

export function getMetronomeBeatsForTimelineStep(previousMs: number, previousCycle: number, snapshot: TimelineSnapshot, bpm: number) {
  if (!snapshot.loop || snapshot.cycle === previousCycle) return getMetronomeBeatsCrossed(previousMs, snapshot.positionMs, bpm);
  return [
    ...getMetronomeBeatsCrossed(previousMs, snapshot.loop.endMs - 0.001, bpm),
    ...getMetronomeBeatsCrossed(snapshot.loop.startMs - 0.001, snapshot.positionMs, bpm),
  ];
}
