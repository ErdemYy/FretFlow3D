/* eslint-disable @typescript-eslint/no-require-imports */
import type { GuitarType } from '@/types';
import Constants from 'expo-constants';
import { guitarCalibrations, prototypeGuitarCalibrations } from './modelCalibration';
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

export function getPrototypeGuitarCalibration(type: GuitarType): GuitarModelDefinition {
  if (!__DEV__) return getGuitarCalibration(type);
  return type === 'Akustik'
    ? { ...prototypeGuitarCalibrations.Akustik, asset: getPrototypeAssetUrl('acoustic.glb') }
    : { ...prototypeGuitarCalibrations.Elektro, asset: getPrototypeAssetUrl('electric.glb') };
}

function getPrototypeAssetUrl(name: string) {
  const host = Constants.expoConfig?.hostUri ?? 'localhost:8081';
  return `http://${host}/__prototype-assets/${name}`;
}

export function getPrototypeEnvironmentAsset(): string | null {
  return __DEV__ ? getPrototypeAssetUrl('studio.hdr') : null;
}
