import type { GuitarType } from '@/types';

export type AudioAssetOrigin = 'original' | 'third-party';
export type LicenseVerificationStatus = 'verified' | 'pending' | 'rejected';
export type AudioAssetKind = 'guitar-note' | 'metronome';

export interface AudioAssetManifestEntry {
  id: string;
  filePath: string;
  kind: AudioAssetKind;
  guitar?: GuitarType;
  rootMidi?: number;
  origin: AudioAssetOrigin;
  originalAuthor: string;
  originalSourceUrl: string | null;
  licenseType: string;
  licenseUrl: string | null;
  commercialUseEligible: boolean;
  requiredAttribution: string | null;
  allowedModifications: boolean;
  restrictions: string[];
  verificationStatus: LicenseVerificationStatus;
}

const originalMetadata = {
  origin: 'original' as const,
  originalAuthor: 'FretFlow 3D project',
  originalSourceUrl: null,
  licenseType: 'Project-original generated audio',
  licenseUrl: null,
  commercialUseEligible: true,
  requiredAttribution: null,
  allowedModifications: true,
  restrictions: ['Must not be represented as a recorded guitar performance.'],
  verificationStatus: 'verified' as const,
};

const guitarAssets = (['Akustik', 'Elektro'] as const).flatMap((guitar) => Array.from({ length: 28 }, (_, index): AudioAssetManifestEntry => {
  const midi = index + 40;
  const prefix = guitar === 'Akustik' ? 'acoustic' : 'electric';
  return { id: `${prefix}-${midi}`, filePath: `assets/audio/practice/${prefix}-${midi}.wav`, kind: 'guitar-note', guitar, rootMidi: midi, ...originalMetadata };
}));

export const recordedRootMidi = [40, 44, 48, 52, 56, 60, 65] as const;
export const recordedVelocityLayers = ['soft', 'medium', 'hard'] as const;
const recordedGuitarAssets = (['Akustik', 'Elektro'] as const).flatMap((guitar) => recordedRootMidi.flatMap((rootMidi) => recordedVelocityLayers.map((layer): AudioAssetManifestEntry => {
  const acoustic = guitar === 'Akustik';
  const prefix = acoustic ? 'acoustic' : 'electric';
  return {
    id: `recorded-${prefix}-${rootMidi}-${layer}`,
    filePath: `assets/audio/practice/recorded/${prefix}-${rootMidi}-${layer}.wav`,
    kind: 'guitar-note', guitar, rootMidi, origin: 'third-party',
    originalAuthor: acoustic ? 'Meta Creative Audio team' : 'Karoryfer Samples',
    originalSourceUrl: acoustic
      ? 'https://github.com/facebookincubator/Meta-open-sound/releases/tag/meta-steel-guitar-v1.0.0'
      : 'https://github.com/sfzinstruments/karoryfer.black-and-green-guitars/releases/tag/v1.000',
    licenseType: 'CC0 1.0 Universal',
    licenseUrl: acoustic
      ? 'https://github.com/facebookincubator/Meta-open-sound/blob/main/LICENSE'
      : 'https://github.com/sfzinstruments/karoryfer.black-and-green-guitars/blob/main/LICENSE',
    commercialUseEligible: true, requiredAttribution: null, allowedModifications: true,
    restrictions: ['No additional CC0 restrictions; preserve source and processing provenance in project documentation.'],
    verificationStatus: 'verified',
  };
})));

export const audioAssetManifest: AudioAssetManifestEntry[] = [
  ...guitarAssets,
  ...recordedGuitarAssets,
  { id: 'metronome-high', filePath: 'assets/audio/practice/metronome-high.wav', kind: 'metronome', ...originalMetadata },
  { id: 'metronome-low', filePath: 'assets/audio/practice/metronome-low.wav', kind: 'metronome', ...originalMetadata },
];

export function isProductionAudioAsset(entry: AudioAssetManifestEntry) {
  if (entry.verificationStatus !== 'verified' || !entry.commercialUseEligible) return false;
  if (entry.licenseType.trim().toLocaleLowerCase('en').includes('unknown')) return false;
  if (entry.origin === 'third-party' && (!entry.originalSourceUrl || !entry.licenseUrl)) return false;
  return true;
}

export function validateAudioAssetManifest(entries: AudioAssetManifestEntry[] = audioAssetManifest) {
  const ids = new Set<string>();
  const paths = new Set<string>();
  for (const entry of entries) {
    if (!entry.id || ids.has(entry.id)) throw new Error(`${entry.id || 'empty'}: audio asset ID must be unique.`);
    if (!entry.filePath.startsWith('assets/audio/practice/') || paths.has(entry.filePath)) throw new Error(`${entry.id}: audio asset path is invalid or duplicated.`);
    if (!entry.originalAuthor || !entry.licenseType || !entry.restrictions.length) throw new Error(`${entry.id}: provenance metadata is incomplete.`);
    if (entry.kind === 'guitar-note' && (!entry.guitar || !Number.isInteger(entry.rootMidi))) throw new Error(`${entry.id}: guitar and root MIDI are required.`);
    if (entry.origin === 'third-party' && (!entry.originalSourceUrl || !entry.licenseUrl)) throw new Error(`${entry.id}: third-party assets require source and license URLs.`);
    ids.add(entry.id); paths.add(entry.filePath);
  }
  return true;
}

export const audioAssetManifestById = new Map(audioAssetManifest.map((entry) => [entry.id, entry]));
validateAudioAssetManifest();
