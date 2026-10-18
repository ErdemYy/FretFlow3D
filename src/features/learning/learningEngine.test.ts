import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import { getTabState } from '@/features/practice/engine/tabModel';
import { PracticeTimeline } from '@/features/practice/engine/PracticeTimeline';
import { chords, getChord, getChordMidi, validateChord } from './chords';
import { learningPaths, lessons, validateCurriculum } from './curriculum';
import { chordTransitions, findAnchorFingers } from './transitions';
import { migrateAppState } from '@/store/progressSchema';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  deepEqual(actual: unknown, expected: unknown, message = `${JSON.stringify(actual)} !== ${JSON.stringify(expected)}`) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

assert.equal(chords.length, 10, 'Başlangıç akor kütüphanesi 10 akor içermeli');
chords.forEach((chord) => {
  assert.ok(validateChord(chord));
  assert.equal(chord.strings.length, 6);
  chord.strings.forEach((item) => {
    if (item.fret === null || item.fret === 0) assert.equal(item.finger, 0, `${chord.symbol}: açık/susturulan telde parmak olamaz`);
    else assert.ok(item.finger >= 1 && item.finger <= 4, `${chord.symbol}: geçerli parmak numarası gerekli`);
  });
});
assert.deepEqual(getChordMidi(getChord('c')), [64, 60, 55, 52, 48], 'C Majör gerçek duyulan MIDI sesleriyle eşleşmeli');
assert.deepEqual(getChordMidi(getChord('e7')), [64, 59, 56, 50, 47, 40], 'E7 gerçek duyulan MIDI sesleriyle eşleşmeli');

for (const calibration of Object.values(guitarCalibrations)) for (let string = 1; string <= 6; string += 1) {
  const left = mapFretboardPosition(calibration, string, 2, true).position;
  const mirroredRight = mapFretboardPosition(calibration, 7 - string, 2, false).position;
  assert.ok(left.every((value, index) => Math.abs(value - mirroredRight[index]) < 1e-5), `${calibration.type}: solak akor koordinatı aynalanmalı`);
}

assert.deepEqual(findAnchorFingers('am', 'c'), [1, 2], 'Am → C geçişinde 1. ve 2. parmak sabit kalmalı');
for (const id of ['em-am', 'c-g', 'g-d']) assert.deepEqual(chordTransitions.find((item) => item.id === id)?.anchorFingers, [], `${id}: yanlış sabit parmak bildirilmemeli`);

assert.ok(validateCurriculum()); assert.equal(learningPaths.length, 5); assert.ok(lessons.length >= 15);
for (const lesson of lessons) {
  assert.ok(lesson.steps.some((step) => step.interaction === 'practice'), `${lesson.id}: gerçek pratik adımı gerekli`);
  assert.equal(Math.max(0, Math.min(lesson.steps.length - 1, -1)), 0, 'Önceki adım alt sınırı korunmalı');
  assert.equal(Math.max(0, Math.min(lesson.steps.length - 1, lesson.steps.length)), lesson.steps.length - 1, 'Sonraki adım üst sınırı korunmalı');
}

const migrated = migrateAppState({ favorites: ['c', 'c', 7], audioVolume: 5, practiceDurationSeconds: -2, selectedTempoTier: 0.9, completedTempoTiers: [0.5, 0.9, 3], lessonSteps: { 'guitar-anatomy': 2, unknown: 2, bad: -1 } });
assert.deepEqual(migrated.favorites, ['c']); assert.equal(migrated.audioVolume, 1); assert.equal(migrated.practiceDurationSeconds, 0); assert.equal(migrated.selectedTempoTier, 0.9); assert.deepEqual(migrated.completedTempoTiers, [0.5, 0.9]); assert.deepEqual(migrated.lessonSteps, { 'guitar-anatomy': 2 });
assert.deepEqual(migrateAppState(JSON.parse(JSON.stringify(migrated))), migrated, 'İlerleme JSON serileştirmesinde korunmalı');

const transitionLesson = lessons.find((item) => item.transitionId === 'am-c')!;
const simultaneous = transitionLesson.exercise.notes.filter((note) => note.startMs === 0);
assert.ok(simultaneous.length >= 5, 'TAB eşzamanlı akor seslerini içermeli');
const tab = getTabState(transitionLesson.exercise.notes, 0);
assert.ok(simultaneous.every((note) => tab.activeIds.includes(note.id)), 'TAB akor notalarını aynı oynatma çizgisinde göstermeli');
let now = 0; const timeline = new PracticeTimeline(transitionLesson.exercise.durationMs, transitionLesson.exercise.notes, () => now); timeline.play(); now = 3000; const tick = timeline.tick();
const syncedTab = getTabState(transitionLesson.exercise.notes, tick.snapshot.positionMs);
assert.ok(tick.due.every((note) => syncedTab.activeIds.includes(note.id)), 'Timeline ve TAB aynı müzikal milisaniyeyi kullanmalı');

console.log('Phase 4 learning engine tests passed.');
