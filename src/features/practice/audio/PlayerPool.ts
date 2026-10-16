export interface RemovablePlayer { remove: () => void }
export interface PlayerSlot<TPlayer extends RemovablePlayer> { player: TPlayer; busyUntil: number }

export class PlayerPool<TPlayer extends RemovablePlayer> {
  private slots = new Map<string, PlayerSlot<TPlayer>[]>();
  private disposed = false;

  constructor(entries: { key: string; create: () => TPlayer; voices?: number }[]) {
    for (const entry of entries) this.slots.set(entry.key, Array.from({ length: entry.voices ?? 2 }, () => ({ player: entry.create(), busyUntil: 0 })));
  }

  acquire(key: string, now: number, holdMs: number) {
    if (this.disposed) return null;
    const candidates = this.slots.get(key);
    if (!candidates?.length) return null;
    const slot = candidates.find((candidate) => candidate.busyUntil <= now) ?? candidates.reduce((oldest, candidate) => candidate.busyUntil < oldest.busyUntil ? candidate : oldest);
    slot.busyUntil = now + holdMs;
    return slot.player;
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.slots.forEach((slots) => slots.forEach(({ player }) => player.remove()));
    this.slots.clear();
  }
}
