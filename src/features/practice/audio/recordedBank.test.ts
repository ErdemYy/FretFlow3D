import { audioAssetManifest, isProductionAudioAsset, recordedRootMidi, recordedVelocityLayers } from './audioAssetManifest';
import { resolveSampleZone, synthesizedFallbackZones, type SampleZoneDescriptor } from './sampleBankModel';

const assert = (condition: unknown, message: string) => { if (!condition) throw new Error(message); };
const recorded = audioAssetManifest.filter((asset) => asset.origin === 'third-party');
assert(recorded.length === 42, 'Expected 42 recorded assets.');
assert(recorded.every((asset) => asset.licenseType === 'CC0 1.0 Universal' && isProductionAudioAsset(asset)), 'Every recording must pass the production license gate.');
assert(recorded.every((asset) => asset.originalSourceUrl?.startsWith('https://github.com/') && asset.licenseUrl?.startsWith('https://github.com/')), 'Every recording must have source and license evidence.');

const zones: SampleZoneDescriptor[] = recorded.flatMap((asset) => {
  if (!asset.guitar || asset.rootMidi === undefined) return [];
  const layer = recordedVelocityLayers.find((candidate) => asset.id.endsWith(`-${candidate}`));
  if (!layer) return [];
  return [{ assetId: asset.id, guitar: asset.guitar, rootMidi: asset.rootMidi, minimumMidi: Math.max(40, asset.rootMidi - 2), maximumMidi: Math.min(67, asset.rootMidi + 2), maximumPitchShiftSemitones: 2,
    layer, sourceKind: 'recorded', attackMs: 5, sustainMs: 2200, releaseMs: 180, naturalDurationMs: 2600, gainDb: -3, licenseId: asset.id, productionEligible: true }];
});
assert(recordedRootMidi.length === 7 && zones.length === 42, 'Root and layer count mismatch.');
const combined = [...zones, ...synthesizedFallbackZones];
for (const guitar of ['Akustik', 'Elektro'] as const) {
  for (let midi = 40; midi <= 67; midi += 1) {
    for (const velocity of [0.2, 0.55, 0.9]) {
      const preferred = resolveSampleZone(combined, guitar, midi, velocity);
      assert(preferred?.sourceKind === 'recorded', `Recorded selection failed: ${guitar} MIDI ${midi}.`);
      if (!preferred) throw new Error('Recorded sample unexpectedly missing.');
      assert(Math.abs(preferred.pitchShiftSemitones) <= 2, 'Recorded pitch shift exceeds policy.');
      const fallback = resolveSampleZone([...zones.filter((zone) => zone.rootMidi !== preferred.rootMidi), ...synthesizedFallbackZones], guitar, midi, velocity);
      assert(Boolean(fallback), 'Missing fallback coverage.');
    }
  }
}
assert(resolveSampleZone(combined, 'Akustik', 68, 0.5) === null, 'Out-of-range note must be silent.');
console.log('Recorded bank selection, licensing, velocity, pitch zones, and fallback tests passed.');
