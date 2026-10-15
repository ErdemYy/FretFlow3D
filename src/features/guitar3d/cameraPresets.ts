import { Vector3 } from 'three';
import { createModelTransform, getFretboardAnchors } from './fretboardMapping';
import type { CameraPreset, GuitarCalibration, StudioMode } from './types';

export function getCameraPreset(calibration: GuitarCalibration, mode: StudioMode, zoom = 1): CameraPreset {
  const transform = createModelTransform(calibration);
  const size = transform.bounds.getSize(new Vector3());
  const radius = Math.max(size.x, size.y, size.z) * 0.5;
  const anchors = getFretboardAnchors(calibration);
  const nut = new Vector3(...anchors.nut);
  const bridge = new Vector3(...anchors.bridge);

  if (mode === 'Pratik') {
    const target = nut.clone().lerp(bridge, 0.28);
    const neckSpan = nut.distanceTo(bridge);
    return {
      position: [target.x + 0.12, target.y - 0.1, Math.max(neckSpan * 0.82, 2.25) / zoom],
      target: target.toArray(),
      near: 0.02,
      far: 100,
    };
  }

  const distance = Math.max(radius * 3, 6) / zoom;
  return { position: [0.45, 0.05, distance], target: [0, 0, 0], near: 0.02, far: 100 };
}
