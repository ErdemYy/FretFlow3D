import type { GuitarType } from '@/types';

export type Vector3Tuple = [number, number, number];
export type StudioMode = 'Keşfet' | 'Pratik';
export type GraphicsQuality = 'Düşük' | 'Orta' | 'Yüksek';
export type CameraView = 'full' | 'fretboard';

export interface GuitarCalibration {
  type: GuitarType;
  assetPath: string;
  displayName: string;
  fretCount: number;
  scaleLengthMm: number;
  bounds: { min: Vector3Tuple; max: Vector3Tuple };
  fretboard: {
    bridge: Vector3Tuple;
    nut: Vector3Tuple;
    frontNormal: Vector3Tuple;
    widthAtBridge: number;
    widthAtNut: number;
  };
  license: {
    author: string;
    license: 'CC-BY-4.0' | 'CGTRADER-ROYALTY-FREE-NO-AI';
    source: string;
    title: string;
  };
}

export interface GuitarModelDefinition extends GuitarCalibration {
  asset: number | string;
}

export interface SelectedNote {
  string: number;
  fret: number;
  midi: number;
  frequency: number;
  noteName: string;
  position: Vector3Tuple;
}

export interface CameraPreset {
  position: Vector3Tuple;
  target: Vector3Tuple;
  near: number;
  far: number;
}
