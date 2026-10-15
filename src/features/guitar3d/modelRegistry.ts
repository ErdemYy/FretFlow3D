/* eslint-disable @typescript-eslint/no-require-imports */
import type { GuitarType } from '@/types';
import { guitarCalibrations } from './modelCalibration';
import type { GuitarModelDefinition } from './types';

export const guitarModels: Record<GuitarType, GuitarModelDefinition> = {
  Akustik: {
    ...guitarCalibrations.Akustik,
    asset: require('../../../assets/models/acoustic/acoustic_guitar_realistic_details.glb'),
  },
  Elektro: {
    ...guitarCalibrations.Elektro,
    asset: require('../../../assets/models/electric/electric_guitar.glb'),
  },
};

export function getGuitarCalibration(type: GuitarType) {
  return guitarModels[type];
}
