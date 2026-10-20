import { PerspectiveCamera, Vector3 } from 'three';
import { getCameraPreset } from '@/features/guitar3d/cameraPresets';
import { getFretboardSceneFrame, mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import type { NoteEvent } from '../types';
import { PracticeTimeline } from './PracticeTimeline';
import { IMPACT_MS, VISUAL_RELEASE_MS, getTriggeredInstrumentEffectState } from './instrumentEffects';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

const notes: NoteEvent[] = [
  { id: 'repeat', midi: 40, string: 6, fret: 0, startMs: 0, durationMs: 120, velocity: 0.8 },
  { id: 'repeat', midi: 41, string: 6, fret: 1, startMs: 250, durationMs: 120, velocity: 0.8 },
  { id: 'chord-a', midi: 64, string: 1, fret: 0, startMs: 500, durationMs: 120, velocity: 0.9 },
  { id: 'chord-b', midi: 59, string: 2, fret: 0, startMs: 500, durationMs: 120, velocity: 0.9 },
];

let now = 0;
const timeline = new PracticeTimeline(1200, notes, () => now);
timeline.play();
now = 3000;
assert.equal(timeline.tick().due.length, 1, 'Sıfırdaki nota geri sayım geçişinde bir kez tetiklenmeli.');
now = 3600;
const skipped = timeline.tick().due;
assert.equal(skipped.length, 3, 'Atlanan kare aralığındaki tekrar ve akor olayları düşmemeli.');
assert.equal(skipped.filter((event) => event.startMs === 500).length, 2, 'Akor notaları aynı müzikal oluşumda birlikte taşınmalı.');
assert.equal(timeline.tick().due.length, 0, 'Aynı oluşum tekrar tüketilmemeli.');

timeline.restart();
now += 3000;
assert.equal(timeline.tick().due.length, 1, 'Yeniden başlatma yeni döngüde ilk notayı yeniden tetiklemeli.');
timeline.pause();
now += 400;
assert.equal(timeline.tick().due.length, 0, 'Duraklatılmış zaman olay üretmemeli.');
timeline.resume();
timeline.setSpeed(1.5);
now += 200;
assert.equal(timeline.tick().due.length, 1, 'Devam ve hız değişimi sıradaki tekrarı tam bir kez tetiklemeli.');
timeline.seek(450);
assert.equal(timeline.tick().due.length, 0, 'Seek hedefi geçmiş olayları tüketmemeli.');
timeline.setLoop({ startMs: 0, endMs: 600 });
now += 200;
assert.equal(timeline.tick().due.filter((event) => event.startMs === 500).length, 2, 'Seek sonrasında akor olayı birlikte tetiklenmeli.');
now += 300;
assert.ok(timeline.tick().due.some((event) => event.startMs === 0), 'A-B dönüşü başlangıç notasını yeni cycle içinde tetiklemeli.');

const onset = getTriggeredInstrumentEffectState(0, 1);
assert.ok(onset.visible && onset.impactVisible && onset.vibrationStrength === 1, 'Tetiklenen oluşum ilk karede darbe ve titreşim göstermeli.');
assert.ok(getTriggeredInstrumentEffectState(IMPACT_MS + 20, 1).visible, 'Darbe bittikten sonra yükselen nota devam etmeli.');
assert.ok(!getTriggeredInstrumentEffectState(VISUAL_RELEASE_MS + 1, 1).visible, 'Efekt kontrollü süreden sonra kapanmalı.');
assert.equal(getTriggeredInstrumentEffectState(120, 1, true).vibrationOffset, 0, 'Azaltılmış harekette tel yer değiştirmemeli.');

for (const calibration of Object.values(guitarCalibrations)) {
  const frame = getFretboardSceneFrame(calibration);
  const visibleNormal = new Vector3(...frame.surfaceNormal);
  assert.ok(Math.abs(visibleNormal.length() - 1) < 1e-9, `${calibration.type}: yüzey normali birim olmalı.`);
  assert.ok(visibleNormal.z > 0, `${calibration.type}: efekt yüzeyi overhead kameraya dönük olmalı.`);
  for (const leftHanded of [false, true]) {
    for (const [string, fret] of [[6, 0], [1, 1], [3, 12], [1, calibration.fretCount]] as const) {
      const mapped = mapFretboardPosition(calibration, string, fret, leftHanded);
      const origin = new Vector3(...mapped.position).addScaledVector(visibleNormal, 0.09);
      const camera = getCameraPreset(calibration, 'Pratik', 1, 0.55, 'full');
      const cameraDirection = new Vector3(...camera.position).sub(new Vector3(...camera.target)).normalize();
      assert.ok(origin.clone().sub(new Vector3(...mapped.position)).dot(cameraDirection) > 0, `${calibration.type}: T${string}/P${fret} efekti görünür yüzeye yükselmeli.`);
      for (const view of ['full', 'fretboard'] as const) {
        const preset = getCameraPreset(calibration, 'Pratik', 1, 0.55, view);
        const projection = new PerspectiveCamera(38, 0.55, preset.near, preset.far);
        projection.position.fromArray(preset.position);
        projection.lookAt(new Vector3(...preset.target));
        projection.updateProjectionMatrix();
        projection.updateMatrixWorld(true);
        const ndc = origin.clone().project(projection);
        assert.ok(Math.abs(ndc.x) <= 1 && Math.abs(ndc.y) <= 1 && ndc.z >= -1 && ndc.z <= 1, `${calibration.type}: T${string}/P${fret} ${view} kamera frustumunda kalmalı.`);
      }
    }
  }
}

console.log('Phase 15 hotfix event pipeline, coordinate and visibility tests passed.');
