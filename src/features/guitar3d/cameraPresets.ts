import { Vector3 } from 'three';
import { createModelTransform, getFretboardAnchors } from './fretboardMapping';
import type { CameraPreset, CameraView, GuitarCalibration, StudioMode } from './types';

const degreesToRadians = (degrees: number) => degrees * Math.PI / 180;

export function getPerspectiveFitDistance(width: number, height: number, aspect: number, verticalFovDegrees: number, margin = 1.14) {
  const safeAspect = Math.max(0.2, aspect);
  const verticalFov = degreesToRadians(verticalFovDegrees);
  const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * safeAspect);
  const verticalDistance = Math.max(0.001, height) * 0.5 / Math.tan(verticalFov / 2);
  const horizontalDistance = Math.max(0.001, width) * 0.5 / Math.tan(horizontalFov / 2);
  return Math.max(verticalDistance, horizontalDistance) * margin;
}

export function getCameraPreset(calibration: GuitarCalibration, mode: StudioMode, zoom = 1, aspect = 1, view: CameraView = 'full', fov = 38): CameraPreset {
  const transform = createModelTransform(calibration);
  const size = transform.bounds.getSize(new Vector3());
  const anchors = getFretboardAnchors(calibration);
  const nut = new Vector3(...anchors.nut);
  const bridge = new Vector3(...anchors.bridge);

  if (view === 'fretboard') {
    const target = nut.clone().lerp(bridge, 0.48);
    const neckSpan = nut.distanceTo(bridge);
    const fretboardWidth = Math.max(calibration.fretboard.widthAtBridge, calibration.fretboard.widthAtNut) * transform.scale * 1.8;
    const distance = getPerspectiveFitDistance(fretboardWidth, neckSpan * 1.08, aspect, fov, 1.08) / zoom;
    return {
      position: [target.x, target.y, target.z + distance],
      target: target.toArray(),
      near: 0.02,
      far: Math.max(100, distance + size.z + 10),
    };
  }

  const margin = mode === 'Pratik' ? 1.12 : 1.18;
  const distance = getPerspectiveFitDistance(size.x, size.y, aspect, fov, margin) / zoom;
  const center = transform.bounds.getCenter(new Vector3());
  return { position: [center.x, center.y, center.z + distance + size.z * 0.5], target: center.toArray(), near: 0.02, far: Math.max(100, distance + size.z + 10) };
}
