export function getMetronomeBeatsCrossed(previousMs: number, currentMs: number, bpm: number) {
  if (currentMs < 0 || currentMs <= previousMs) return [];
  const beatMs = 60000 / bpm;
  const first = Math.max(0, Math.floor(Math.max(0, previousMs) / beatMs) + (previousMs < 0 ? 0 : 1));
  const last = Math.floor(currentMs / beatMs);
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, index) => first + index);
}
