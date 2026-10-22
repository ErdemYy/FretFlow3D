import { Vector3 } from 'three';
import { prototypeGuitarCalibrations } from '../modelCalibration';
import { createModelTransform, getFretboardAnchors, mapFretboardPosition } from '../fretboardMapping';
import { getPerspectiveFitDistance } from '../cameraPresets';
import { stringDisplacement } from './stringPhysics';
import { getTriggeredInstrumentEffectState } from '@/features/practice/engine/instrumentEffects';

const assert = {
  ok(value: unknown, message = 'Assertion failed') { if (!value) throw new Error(message); },
  equal(a: unknown, b: unknown, message = 'Expected equal') { if (a !== b) throw new Error(message); },
  notEqual(a: unknown, b: unknown, message = 'Expected unequal') { if (a === b) throw new Error(message); },
};

for (const calibration of Object.values(prototypeGuitarCalibrations)) {
  const transform = createModelTransform(calibration);
  const anchors = getFretboardAnchors(calibration);
  assert.ok(anchors.nut[1] > anchors.bridge[1]);
  assert.ok(Math.abs(transform.bounds.getSize(new Vector3()).y - 4) < 0.00001);
  for (let string = 1; string <= 6; string++) {
    for (const fret of [0, 1, 5, 12, 20]) {
      const target = mapFretboardPosition(calibration, string, fret);
      assert.ok(target.position.every(Number.isFinite));
      assert.ok(target.position[1] <= anchors.nut[1] + 0.001);
      assert.ok(target.position[1] > anchors.bridge[1]);
    }
    const effect = getTriggeredInstrumentEffectState(300, string);
    const amplitude = effect.vibrationStrength * 0.045;
    const sample = stringDisplacement(0.6, 0.25, 300, string, amplitude);
    assert.notEqual(sample, 0);
    assert.equal(stringDisplacement(0.1, 0.25, 300, string, amplitude), 0);
    assert.equal(stringDisplacement(0.25, 0.25, 300, string, amplitude), 0);
    assert.equal(stringDisplacement(1, 0.25, 300, string, amplitude), 0);
    assert.equal(sample, stringDisplacement(0.6, 0.25, 300, string, amplitude), 'Paused musical time must freeze phase');
    assert.equal(stringDisplacement(0.6, 0.25, 1600, string, getTriggeredInstrumentEffectState(1600, string).vibrationStrength), 0);
  }
  for (const [width, height] of [[390, 570], [1024, 768], [1440, 900]]) {
    const bounds = transform.bounds.getSize(new Vector3());
    const landscape = width / height > 1.18;
    const w = landscape ? bounds.y : bounds.x;
    const h = landscape ? bounds.x : bounds.y;
    const distance = getPerspectiveFitDistance(w, h, width / height, 34, 1.16);
    const visibleHeight = 2 * distance * Math.tan(34 * Math.PI / 360);
    assert.ok(visibleHeight >= h * 1.15);
    assert.ok(visibleHeight * width / height >= w * 1.15);
  }
}
console.log('Prototype calibration, responsive camera fit, six-string speaking spans, decay and musical-time phase checks passed.');
