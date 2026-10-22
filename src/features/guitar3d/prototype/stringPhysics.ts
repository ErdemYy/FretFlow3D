/** Deterministic standing wave. All time comes from PracticeTimeline. */
export function stringDisplacement(progress: number, contactRatio: number, elapsedMs: number, string: number, strength: number) {
  if (progress <= contactRatio || progress >= 1 || elapsedMs < 0 || strength <= 0) return 0;
  const speakingProgress = (progress - contactRatio) / Math.max(0.001, 1 - contactRatio);
  const phase = elapsedMs / 1000 * (31 - string * 1.4) + string * 0.7;
  return Math.sin(phase + speakingProgress * Math.PI * 3) * Math.sin(Math.PI * speakingProgress) * strength;
}
