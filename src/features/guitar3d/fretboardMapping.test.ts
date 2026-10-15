import { guitarCalibrations } from './modelCalibration';
import { fretTargetRatio, fretWireRatio, mapFretboardPosition, midiToFrequency } from './fretboardMapping';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) {
    if (actual !== expected) throw new Error(message);
  },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') {
    if (!value) throw new Error(message);
  },
};

assert.equal(fretWireRatio(0), 0);
assert.ok(Math.abs(fretWireRatio(12) - 0.5) < 1e-12, '12. perde tel uzunluğunun yarısında olmalı');
assert.ok(fretTargetRatio(2) > fretTargetRatio(1), 'Perde hedefleri köprüye doğru ilerlemeli');
assert.ok(Math.abs(midiToFrequency(69) - 440) < 1e-9, 'MIDI 69 = 440 Hz olmalı');

for (const calibration of Object.values(guitarCalibrations)) {
  let previous = -Infinity;
  for (let fret = 0; fret <= calibration.fretCount; fret += 1) {
    const note = mapFretboardPosition(calibration, 1, fret);
    assert.ok(note.position.every(Number.isFinite), `${calibration.type}: koordinatlar sonlu olmalı`);
    assert.ok(note.position[1] <= previous || fret === 0, `${calibration.type}: perdeler somuna göre sıralı olmalı`);
    previous = note.position[1];
  }
  const highE = mapFretboardPosition(calibration, 1, 0);
  const lowE = mapFretboardPosition(calibration, 6, 0);
  assert.equal(highE.midi, 64);
  assert.equal(lowE.midi, 40);
  const mirroredHighE = mapFretboardPosition(calibration, 1, 0, true);
  const rightHandedLowEPosition = mapFretboardPosition(calibration, 6, 0).position;
  assert.ok(mirroredHighE.position.every((value, index) => Math.abs(value - rightHandedLowEPosition[index]) < 1e-5), `${calibration.type}: solak modu tel eksenini aynalamalı`);
}

console.log('Fretboard mapping tests passed.');
