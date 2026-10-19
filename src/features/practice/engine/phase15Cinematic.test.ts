import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { getCameraPreset, getPerspectiveFitDistance } from '@/features/guitar3d/cameraPresets';
import { findNearestFretboardPosition, mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import type { NoteEvent } from '../types';
import { getInstrumentEffectState } from './instrumentEffects';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

assert.ok(getPerspectiveFitDistance(4, 4, 0.5, 38) > getPerspectiveFitDistance(4, 4, 2, 38), 'Dar portre görünümü yatay kırpmayı önlemek için kamerayı uzaklaştırmalı');

for (const calibration of Object.values(guitarCalibrations)) {
  for (const aspect of [0.46, 0.75, 1, 1.6, 2.1]) {
    const full = getCameraPreset(calibration, 'Pratik', 1, aspect, 'full');
    assert.ok(full.position.every(Number.isFinite), `${calibration.type}: tam gitar kamera konumu sonlu olmalı`);
    assert.ok(full.position[2] > full.target[2], `${calibration.type}: varsayılan kamera gitarın önünde ve tepeden olmalı`);
  }
  const full = getCameraPreset(calibration, 'Pratik', 1, 0.5, 'full');
  const focused = getCameraPreset(calibration, 'Pratik', 1, 0.5, 'fretboard');
  assert.ok(focused.position[2] < full.position[2], `${calibration.type}: perde odağı tam gitar görünümünden daha yakın olmalı`);
  for (const leftHanded of [false, true]) {
    const exact = mapFretboardPosition(calibration, 5, Math.min(9, calibration.fretCount), leftHanded);
    const hit = findNearestFretboardPosition(calibration, exact.position, leftHanded);
    assert.equal(hit.string, exact.string, `${calibration.type}: dokunulan tel doğru çözülmeli`);
    assert.equal(hit.fret, exact.fret, `${calibration.type}: dokunulan perde doğru çözülmeli`);
    assert.ok(Math.abs(hit.frequency - exact.frequency) < 1e-9, `${calibration.type}: dokunulan nota frekansı doğru olmalı`);
  }
}

const repeated: NoteEvent[] = [
  { id: 'repeat-a', midi: 64, string: 1, fret: 0, startMs: 1000, durationMs: 120, velocity: 0.8 },
  { id: 'repeat-b', midi: 64, string: 1, fret: 0, startMs: 1300, durationMs: 120, velocity: 0.8 },
];
assert.ok(getInstrumentEffectState(repeated[0], 1000).visible, 'İlk tekrar kendi başlangıcında darbe üretmeli');
assert.ok(!getInstrumentEffectState(repeated[1], 1000).visible, 'Gelecek tekrar erken darbe üretmemeli');
assert.ok(getInstrumentEffectState(repeated[1], 1300).vibrationStrength === 1, 'İkinci tekrar kendi başlangıcında teli titreştirmeli');
assert.equal(getInstrumentEffectState(repeated[1], 1300, true).vibrationOffset, 0, 'Azaltılmış harekette titreşim hareketi kapatılmalı');

const chord = [
  { ...repeated[0], id: 'chord-1', string: 1, startMs: 2000 },
  { ...repeated[0], id: 'chord-2', string: 3, startMs: 2000 },
  { ...repeated[0], id: 'chord-3', string: 5, startMs: 2000 },
];
assert.equal(chord.filter((note) => getInstrumentEffectState(note, 2000).visible).length, 3, 'Eşzamanlı akor notalarının tamamı etkinleşmeli');

console.log('Phase 15 cinematic camera and interaction tests passed.');
