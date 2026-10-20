import type { NoteEvent, PlaybackSpeed, TimelineSnapshot, TimelineStatus } from '../types';

export const COUNTDOWN_MS = 3000;

export function createLoopRange(anchorMs: number, currentMs: number, durationMs: number, minimumMs = 500) {
  const startMs = Math.min(Math.max(0, anchorMs), Math.max(0, durationMs - minimumMs));
  return { startMs, endMs: Math.min(durationMs, Math.max(startMs + minimumMs, currentMs)) };
}

export class PracticeTimeline {
  private positionMs = 0;
  private status: TimelineStatus = 'idle';
  private speed: PlaybackSpeed = 1;
  private anchorNowMs = 0;
  private anchorPositionMs = 0;
  private lastAdvanceNowMs = 0;
  private activeElapsedMs = 0;
  private loop: { startMs: number; endMs: number } | null = null;
  private cycle = 0;
  private triggered = new Set<string>();

  constructor(private durationMs: number, private events: NoteEvent[], private now: () => number = () => performance.now()) {}

  play() {
    if (this.status === 'completed' || this.status === 'idle') { this.positionMs = -COUNTDOWN_MS; this.activeElapsedMs = 0; }
    this.anchor(this.now());
    this.status = this.positionMs < 0 ? 'countdown' : 'playing';
  }

  pause() { if (this.status === 'playing' || this.status === 'countdown') { this.advance(this.now()); this.status = 'paused'; } }
  resume() { if (this.status === 'paused') { this.anchor(this.now()); this.status = this.positionMs < 0 ? 'countdown' : 'playing'; } }
  stop() { this.positionMs = 0; this.activeElapsedMs = 0; this.status = 'idle'; this.discontinuity(); }
  restart() { this.positionMs = -COUNTDOWN_MS; this.activeElapsedMs = 0; this.discontinuity(); this.anchor(this.now()); this.status = 'countdown'; }

  seek(positionMs: number) {
    this.positionMs = Math.min(this.durationMs, Math.max(0, positionMs));
    this.discontinuity(); this.anchor(this.now());
    if (this.positionMs >= this.durationMs) this.status = 'completed';
    else if (this.status !== 'paused' && this.status !== 'idle') this.status = 'playing';
  }

  setSpeed(speed: PlaybackSpeed) { this.advance(this.now()); this.speed = speed; this.anchor(this.now()); }
  setLoop(loop: { startMs: number; endMs: number } | null) {
    if (loop && (loop.startMs < 0 || loop.endMs > this.durationMs || loop.endMs - loop.startMs < 250)) throw new RangeError('Döngü aralığı geçersiz.');
    this.loop = loop; this.discontinuity();
  }

  setDuration(durationMs: number, events: NoteEvent[]) { this.durationMs = durationMs; this.events = events; this.stop(); }

  tick() {
    const before = this.positionMs;
    const previousCycle = this.cycle;
    if (this.status === 'playing' || this.status === 'countdown') this.advance(this.now());
    const due = this.collectDue(before, this.positionMs, previousCycle !== this.cycle);
    return { snapshot: this.getSnapshot(), due };
  }

  getSnapshot(): TimelineSnapshot {
    return { positionMs: this.positionMs, durationMs: this.durationMs, activeElapsedMs: this.activeElapsedMs, speed: this.speed, status: this.status, countdownValue: this.positionMs < 0 ? Math.max(1, Math.ceil(-this.positionMs / 1000)) : null, loop: this.loop, cycle: this.cycle };
  }

  getPositionMs() { return this.positionMs; }

  private advance(nowMs: number) {
    if (this.status !== 'playing' && this.status !== 'countdown') return;
    if (this.status === 'playing') this.activeElapsedMs += Math.max(0, nowMs - this.lastAdvanceNowMs);
    let next = this.anchorPositionMs + (nowMs - this.anchorNowMs) * this.speed;
    if (next >= 0 && this.status === 'countdown') this.status = 'playing';
    if (this.loop && next >= this.loop.endMs) {
      next = this.loop.startMs + ((next - this.loop.startMs) % (this.loop.endMs - this.loop.startMs));
      this.cycle += 1; this.triggered.clear();
      this.anchorNowMs = nowMs; this.anchorPositionMs = next;
    } else if (next >= this.durationMs) { next = this.durationMs; this.status = 'completed'; }
    this.positionMs = next;
    this.lastAdvanceNowMs = nowMs;
  }

  private collectDue(before: number, after: number, looped: boolean) {
    if (this.status === 'paused' || this.status === 'idle') return [];
    const crossed = looped && this.loop
      ? this.events.map((event, index) => ({ event, index })).filter(({ event }) => (event.startMs > before && event.startMs < this.loop!.endMs) || (event.startMs >= this.loop!.startMs && event.startMs <= after))
      : this.events.map((event, index) => ({ event, index })).filter(({ event }) => event.startMs > before && event.startMs <= after);
    return crossed.filter(({ event, index }) => {
      const occurrenceKey = `${index}:${event.id}:${event.startMs}`;
      if (this.triggered.has(occurrenceKey)) return false;
      this.triggered.add(occurrenceKey);
      return true;
    }).map(({ event }) => event);
  }

  private anchor(nowMs: number) { this.anchorNowMs = nowMs; this.lastAdvanceNowMs = nowMs; this.anchorPositionMs = this.positionMs; }
  private discontinuity() { this.cycle += 1; this.triggered.clear(); }
}
