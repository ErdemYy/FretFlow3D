export interface RemovablePlayer { remove: () => void }
export interface PlayerSlot<TPlayer extends RemovablePlayer> { player: TPlayer; busyUntil: number; lastTriggeredAt: number }
export interface PlayerPoolEntry<TPlayer extends RemovablePlayer> { key: string; create: () => TPlayer; voices?: number }
export interface PlayerPoolPolicy { maximumActiveVoices?: number; minimumRetriggerMs?: number }

export class PlayerPool<TPlayer extends RemovablePlayer> {
  private entries = new Map<string, PlayerPoolEntry<TPlayer>>();
  private slots = new Map<string, PlayerSlot<TPlayer>[]>();
  private keyLastTriggered = new Map<string, number>();
  private disposed = false;
  private maximumActiveVoices: number;
  private minimumRetriggerMs: number;

  constructor(entries: PlayerPoolEntry<TPlayer>[], policy: PlayerPoolPolicy = {}) {
    for (const entry of entries) this.entries.set(entry.key, entry);
    this.maximumActiveVoices = policy.maximumActiveVoices ?? 12;
    this.minimumRetriggerMs = policy.minimumRetriggerMs ?? 28;
  }

  acquire(key: string, now: number, holdMs: number, retriggerKey = key) {
    if (this.disposed || !this.entries.has(key)) return null;
    const lastTriggered = this.keyLastTriggered.get(retriggerKey);
    if (lastTriggered !== undefined && now - lastTriggered < this.minimumRetriggerMs) return null;
    const activeCount = [...this.slots.values()].flat().filter((slot) => slot.busyUntil > now).length;
    if (!this.slots.has(key) && activeCount >= this.maximumActiveVoices) return null;
    const candidates = this.getOrCreateSlots(key);
    const free = candidates.find((candidate) => candidate.busyUntil <= now);
    if (free && activeCount >= this.maximumActiveVoices) return null;
    const slot = free ?? candidates.reduce((oldest, candidate) => candidate.busyUntil < oldest.busyUntil ? candidate : oldest);
    slot.busyUntil = now + Math.max(0, holdMs);
    slot.lastTriggeredAt = now;
    this.keyLastTriggered.set(retriggerKey, now);
    return slot.player;
  }

  resetActivity() {
    this.slots.forEach((slots) => slots.forEach((slot) => { slot.busyUntil = 0; slot.lastTriggeredAt = Number.NEGATIVE_INFINITY; }));
    this.keyLastTriggered.clear();
  }

  get cachedKeyCount() { return this.slots.size; }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.slots.forEach((slots) => slots.forEach(({ player }) => {
      try { player.remove(); } catch { /* Continue releasing every remaining native player. */ }
    }));
    this.slots.clear();
    this.entries.clear();
    this.keyLastTriggered.clear();
  }

  private getOrCreateSlots(key: string) {
    const cached = this.slots.get(key);
    if (cached) return cached;
    const entry = this.entries.get(key)!;
    const created = Array.from({ length: entry.voices ?? 2 }, (): PlayerSlot<TPlayer> => ({ player: entry.create(), busyUntil: 0, lastTriggeredAt: Number.NEGATIVE_INFINITY }));
    this.slots.set(key, created);
    return created;
  }
}
