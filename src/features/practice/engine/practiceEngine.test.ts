import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import { practiceExercises } from '../exercises';
import { getCurrentNoteEvent, getNoteAnimation, getNotePhase } from './noteAnimation';
import { createLoopRange, PracticeTimeline } from './PracticeTimeline';
import { getMetronomeBeatsCrossed, getMetronomeBeatsForTimelineStep } from './metronome';
import { getTabState } from './tabModel';
import { validateExercise } from './validation';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

for (const exercise of practiceExercises) validateExercise(exercise, guitarCalibrations[exercise.guitar]);
const exercise = practiceExercises[1];
let now = 0;
const timeline = new PracticeTimeline(exercise.durationMs, exercise.notes, () => now);
timeline.play();
assert.equal(timeline.getSnapshot().countdownValue, 3, 'Geri sayım 3 ile başlamalı');
now = 1000; timeline.tick(); assert.equal(timeline.getSnapshot().countdownValue, 2);
now = 3000; const targetTick = timeline.tick();
assert.ok(targetTick.due.some((note) => note.id === 'ts-1'), 'Sıfır zamanındaki nota bir kez tetiklenmeli');
assert.equal(timeline.tick().due.length, 0, 'Aynı nota iki kez tetiklenmemeli');

timeline.pause(); const pausedAt = timeline.getSnapshot().positionMs; now += 900; timeline.tick();
assert.equal(timeline.getSnapshot().positionMs, pausedAt, 'Duraklatma zamanı dondurmalı');
timeline.resume(); now += 300; timeline.tick(); assert.ok(timeline.getSnapshot().positionMs > pausedAt, 'Devam zaman çizgisini yürütmeli');
timeline.setSpeed(1.5); const beforeSpeed = timeline.getSnapshot().positionMs; now += 200; timeline.tick();
assert.ok(Math.abs(timeline.getSnapshot().positionMs - beforeSpeed - 300) < 1, 'Hız ölçeklemesi müzikal zamana uygulanmalı');
const activeBeforePause = timeline.getSnapshot().activeElapsedMs;
timeline.pause(); now += 1200; timeline.tick(); assert.equal(timeline.getSnapshot().activeElapsedMs, activeBeforePause, 'Duraklatma aktif pratik süresini artırmamalı');
timeline.resume(); now += 400; timeline.tick(); assert.equal(timeline.getSnapshot().activeElapsedMs, activeBeforePause + 400, 'Aktif süre tempo katsayısından bağımsız duvar saatini izlemeli');

timeline.seek(500); assert.equal(timeline.tick().due.length, 0, 'Seek hedefindeki nota yanlışlıkla çalmamalı');
timeline.setLoop({ startMs: 500, endMs: 1500 }); now += 1000; timeline.tick();
assert.ok(timeline.getSnapshot().positionMs >= 500 && timeline.getSnapshot().positionMs < 1500, 'Döngü sınırı içinde kalmalı');

const simultaneous = exercise.notes.filter((note) => note.startMs === 1200);
assert.equal(simultaneous.length, 2, 'Demo eşzamanlı iki nota içermeli');
const tabAtChord = getTabState(exercise.notes, 1200);
assert.ok(simultaneous.every((note) => tabAtChord.activeIds.includes(note.id)), 'TAB eşzamanlı notaları birlikte göstermeli');
assert.equal(tabAtChord.playheadMs, 1200, 'TAB ve timeline aynı zamanı kullanmalı');

const note = exercise.notes[0];
const target = mapFretboardPosition(guitarCalibrations.Elektro, note.string, note.fret).position;
assert.equal(getNotePhase(note, note.startMs - 1000), 'approach');
assert.equal(getNotePhase(note, note.startMs), 'target');
assert.equal(getNotePhase(note, note.startMs + 300), 'release');
assert.equal(getNotePhase(note, note.startMs + 1000), 'hidden');
const approaching = getNoteAnimation(note, target, note.startMs - 1000);
assert.ok(approaching.position[2] > target[2], 'Yaklaşım yörüngesi hedefin önünden gelmeli');
const leftApproaching = getNoteAnimation(note, target, note.startMs - 1000, undefined, true);
assert.ok((approaching.position[0] - target[0]) === -(leftApproaching.position[0] - target[0]), 'Solak yaklaşım şeridi yatay olarak aynalanmalı');
const released = getNoteAnimation(note, target, note.startMs + 500);
assert.ok(released.position[1] > target[1] && released.opacity < 1, 'Bırakma animasyonu yükselip solmalı');

assert.equal(getMetronomeBeatsCrossed(-10, 0, 120)[0], 0, 'İlk metronom vuruşu sıfırda olmalı');
assert.equal(getMetronomeBeatsCrossed(0, 1000, 120).length, 2, 'Metronom müzikal zamanı izlemeli');
const loopSnapshot = { ...timeline.getSnapshot(), positionMs: 600, loop: { startMs: 500, endMs: 1500 }, cycle: 2 };
assert.equal(getMetronomeBeatsForTimelineStep(1400, 1, loopSnapshot, 120).length, 1, 'Metronom döngü sınırından sonraki vuruşu kaçırmamalı');
assert.equal(createLoopRange(1950, 100, 2000).endMs, 2000, 'Sona yakın döngü aralığı egzersiz süresini aşmamalı');
assert.equal(getCurrentNoteEvent(exercise.notes, 1200).startMs, 1200, 'Görsel odak geçerli zamandaki son nota olayını seçmeli');

let loopNow = 0;
const loopTimeline = new PracticeTimeline(2000, [
  { id: 'loop-start', midi: 64, string: 1, fret: 0, startMs: 500, durationMs: 100, velocity: 1 },
  { id: 'loop-end', midi: 65, string: 1, fret: 1, startMs: 1500, durationMs: 100, velocity: 1 },
], () => loopNow);
loopTimeline.play(); loopTimeline.seek(1400); loopTimeline.setLoop({ startMs: 500, endMs: 1500 }); loopNow = 200;
const loopDue = loopTimeline.tick().due.map((event) => event.id);
assert.ok(loopDue.includes('loop-start') && !loopDue.includes('loop-end'), 'Döngü sonu dışlayıcı, başlangıcı kapsayıcı olmalı');
console.log('Practice engine tests passed.');
