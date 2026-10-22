import type { GuitarType } from '@/types';
import type { GuitarCalibration } from './types';

export const guitarCalibrations: Record<GuitarType, GuitarCalibration> = {
  Akustik: {
    type: 'Akustik',
    assetPath: 'assets/models/acoustic/acoustic_guitar_realistic_details.glb',
    displayName: 'Acoustic Guitar Realistic Details',
    fretCount: 20,
    scaleLengthMm: 648,
    bounds: { min: [-0.258293, 0.000259, -0.697478], max: [0.30317, 0.154846, 0.753562] },
    fretboard: { bridge: [0.018, 0.145, 0.565], nut: [0.018, 0.145, -0.525], frontNormal: [0, 1, 0], widthAtBridge: 0.096, widthAtNut: 0.064 },
    license: { author: '#DTrader163', license: 'CC-BY-4.0', source: 'https://sketchfab.com/3d-models/acoustic-guitar-realistic-details-f75d5b46891c48d4801e1095c33a04f0', title: 'Acoustic Guitar Realistic Details' },
  },
  Elektro: {
    type: 'Elektro',
    assetPath: 'assets/models/electric/electric_guitar.glb',
    displayName: 'Electric Guitar',
    fretCount: 21,
    scaleLengthMm: 648,
    bounds: { min: [-1.98452, -0.166005, -1.870767], max: [2.585131, 1.407771, 1.139469] },
    fretboard: { bridge: [-0.18, 0.72, -0.16], nut: [1.68, 1.15, -1.27], frontNormal: [0, 1, 0], widthAtBridge: 0.19, widthAtNut: 0.12 },
    license: { author: 'Michele', license: 'CC-BY-4.0', source: 'https://sketchfab.com/3d-models/electric/electric-guitar-1653a9177e4b4658923af965aa034a74', title: 'Electric Guitar' },
  },
};

// Separate development candidates. These never replace guitarCalibrations.
// Anchors measured against the normalized converted geometry and orthographic
// references; each string is numbered from the high E (1) to low E (6).
export const prototypeGuitarCalibrations: Record<GuitarType, GuitarCalibration> = {
  Akustik: {
    type: 'Akustik',
    assetPath: 'assets/models/acoustic/prototype/acoustic-candidate.glb',
    displayName: 'RedGreg · Acoustic PBR candidate',
    fretCount: 20,
    scaleLengthMm: 648,
    bounds: { min: [-0.197535, -0.525, -0.046395], max: [0.197535, 0.525, 0.046395] },
    fretboard: { nut: [0, 0.3617, 0.043], bridge: [0, -0.3257, 0.043], frontNormal: [0, 0, 1], widthAtNut: 0.038, widthAtBridge: 0.058 },
    license: { author: 'RedGreg', license: 'CGTRADER-ROYALTY-FREE-NO-AI', source: 'https://www.cgtrader.com/free-3d-models/interior/other/acoustic-guitar-pbr-game-ready', title: 'Acoustic guitar PBR Game Ready' },
  },
  Elektro: {
    type: 'Elektro',
    assetPath: 'assets/models/electric/prototype/electric-candidate.glb',
    displayName: 'rarerex · Explorer candidate',
    fretCount: 22,
    scaleLengthMm: 648,
    bounds: { min: [-0.209615, -0.525, -0.035329], max: [0.209615, 0.525, 0.035329] },
    fretboard: { nut: [-0.0223, 0.3197, 0.026], bridge: [-0.0223, -0.3523, 0.026], frontNormal: [0, 0, 1], widthAtNut: 0.035, widthAtBridge: 0.044 },
    license: { author: 'rarerex', license: 'CGTRADER-ROYALTY-FREE-NO-AI', source: 'https://www.cgtrader.com/free-3d-models/sports/music/angular-style-electric-guitar', title: 'Electric Guitar Explorer Inspired' },
  },
};
