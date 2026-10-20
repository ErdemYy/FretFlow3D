import { Box3, Quaternion, Vector3 } from 'three';
import type { GuitarCalibration, SelectedNote, Vector3Tuple } from './types';

const STANDARD_TUNING_MIDI = [64, 59, 55, 50, 45, 40] as const;
const NOTE_NAMES_TR = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'] as const;
const TARGET_HEIGHT = 4;

export interface ModelTransform {
  center: Vector3;
  rotation: Quaternion;
  scale: number;
  bounds: Box3;
}

export interface FretboardSceneFrame {
  neck: Vector3Tuple;
  lateral: Vector3Tuple;
  surfaceNormal: Vector3Tuple;
}

function tuple(value: Vector3): Vector3Tuple {
  return [value.x, value.y, value.z];
}

function transformedBounds(calibration: GuitarCalibration, center: Vector3, rotation: Quaternion) {
  const { min, max } = calibration.bounds;
  const box = new Box3();
  for (const x of [min[0], max[0]]) for (const y of [min[1], max[1]]) for (const z of [min[2], max[2]]) {
    box.expandByPoint(new Vector3(x, y, z).sub(center).applyQuaternion(rotation));
  }
  return box;
}

export function createModelTransform(calibration: GuitarCalibration): ModelTransform {
  const min = new Vector3(...calibration.bounds.min);
  const max = new Vector3(...calibration.bounds.max);
  const center = min.clone().add(max).multiplyScalar(0.5);
  const bridge = new Vector3(...calibration.fretboard.bridge);
  const nut = new Vector3(...calibration.fretboard.nut);
  const neckAxis = nut.clone().sub(bridge).normalize();
  const rotation = new Quaternion().setFromUnitVectors(neckAxis, new Vector3(0, 1, 0));
  const unscaledBounds = transformedBounds(calibration, center, rotation);
  const scale = TARGET_HEIGHT / Math.max(unscaledBounds.getSize(new Vector3()).y, 0.001);
  const bounds = unscaledBounds.clone();
  bounds.min.multiplyScalar(scale);
  bounds.max.multiplyScalar(scale);
  return { center, rotation, scale, bounds };
}

export function transformModelPoint(point: Vector3Tuple, transform: ModelTransform): Vector3 {
  return new Vector3(...point).sub(transform.center).applyQuaternion(transform.rotation).multiplyScalar(transform.scale);
}

export function getFretboardSceneFrame(calibration: GuitarCalibration): FretboardSceneFrame {
  const transform = createModelTransform(calibration);
  const bridge = new Vector3(...calibration.fretboard.bridge);
  const nut = new Vector3(...calibration.fretboard.nut);
  const sourceFront = new Vector3(...calibration.fretboard.frontNormal).normalize();
  const sourceNeck = nut.clone().sub(bridge).normalize();
  const sourceLateral = new Vector3().crossVectors(sourceFront, sourceNeck).normalize();
  const surfaceNormal = sourceFront.applyQuaternion(transform.rotation).normalize();
  // Practice cameras look from +Z. Keep the calibrated normal, but orient its
  // equivalent visible face toward the overhead camera for rings and particles.
  if (surfaceNormal.z < 0) surfaceNormal.multiplyScalar(-1);
  return {
    neck: tuple(sourceNeck.applyQuaternion(transform.rotation).normalize()),
    lateral: tuple(sourceLateral.applyQuaternion(transform.rotation).normalize()),
    surfaceNormal: tuple(surfaceNormal),
  };
}

export function fretWireRatio(fret: number) {
  if (!Number.isInteger(fret) || fret < 0) throw new RangeError('Perde numarası sıfır veya pozitif bir tam sayı olmalı.');
  return 1 - 2 ** (-fret / 12);
}

export function fretTargetRatio(fret: number) {
  if (fret === 0) return 0;
  return (fretWireRatio(fret - 1) + fretWireRatio(fret)) / 2;
}

export function midiToFrequency(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12);
}

export function midiToTurkishNoteName(midi: number) {
  const index = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  return `${NOTE_NAMES_TR[index]}${octave}`;
}

export function mapFretboardPosition(calibration: GuitarCalibration, string: number, fret: number, leftHanded = false): SelectedNote {
  if (!Number.isInteger(string) || string < 1 || string > 6) throw new RangeError('Tel numarası 1 ile 6 arasında olmalı.');
  if (!Number.isInteger(fret) || fret < 0 || fret > calibration.fretCount) throw new RangeError(`Perde numarası 0 ile ${calibration.fretCount} arasında olmalı.`);

  const transform = createModelTransform(calibration);
  const bridge = new Vector3(...calibration.fretboard.bridge);
  const nut = new Vector3(...calibration.fretboard.nut);
  const front = new Vector3(...calibration.fretboard.frontNormal).normalize();
  const neck = nut.clone().sub(bridge).normalize();
  const lateral = new Vector3().crossVectors(front, neck).normalize();
  const ratio = fretTargetRatio(fret);
  const center = nut.clone().lerp(bridge, ratio);
  const width = calibration.fretboard.widthAtNut + (calibration.fretboard.widthAtBridge - calibration.fretboard.widthAtNut) * ratio;
  const normalizedString = (string - 1) / 5 - 0.5;
  const handedness = leftHanded ? -1 : 1;
  center.addScaledVector(lateral, normalizedString * width * handedness);
  center.addScaledVector(front, 0.008);
  const position = transformModelPoint(tuple(center), transform);
  const midi = STANDARD_TUNING_MIDI[string - 1] + fret;

  return { string, fret, midi, frequency: midiToFrequency(midi), noteName: midiToTurkishNoteName(midi), position: tuple(position) };
}

export function getFretboardAnchors(calibration: GuitarCalibration) {
  const transform = createModelTransform(calibration);
  return {
    bridge: tuple(transformModelPoint(calibration.fretboard.bridge, transform)),
    nut: tuple(transformModelPoint(calibration.fretboard.nut, transform)),
  };
}

export function findNearestFretboardPosition(calibration: GuitarCalibration, point: Vector3Tuple, leftHanded = false) {
  const target = new Vector3(...point);
  let nearest = mapFretboardPosition(calibration, 1, 0, leftHanded);
  let nearestDistance = new Vector3(...nearest.position).distanceToSquared(target);
  for (let string = 1; string <= 6; string += 1) {
    for (let fret = 0; fret <= calibration.fretCount; fret += 1) {
      const candidate = mapFretboardPosition(calibration, string, fret, leftHanded);
      const distance = new Vector3(...candidate.position).distanceToSquared(target);
      if (distance < nearestDistance) { nearest = candidate; nearestDistance = distance; }
    }
  }
  return nearest;
}
