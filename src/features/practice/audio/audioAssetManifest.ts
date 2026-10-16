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

export const audioAssetManifest: AudioAssetManifestEntry[] = [
  ...guitarAssets,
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
