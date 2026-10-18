import { catalogById, catalogItems, validateCatalog } from '@/features/catalog/catalog';
import { hasChronologicalEvents, orderStrumNotes, staggerStrumNotes } from '@/features/catalog/performance';
import type { NoteEvent } from '@/features/practice/types';
import { PlayerPool } from './PlayerPool';
import { audioAssetManifest, isProductionAudioAsset, validateAudioAssetManifest, type AudioAssetManifestEntry } from './audioAssetManifest';
import { gainDbToLinear, resolveSampleZone, synthesizedFallbackZones, velocityLayerFor, type SampleZoneDescriptor } from './sampleBankModel';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  deepEqual(actual: unknown, expected: unknown, message = `${JSON.stringify(actual)} !== ${JSON.stringify(expected)}`) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
  throws(run: () => unknown, message = 'İşlemin hata vermesi bekleniyordu') { try { run(); } catch { return; } throw new Error(message); },
};

assert.ok(validateAudioAssetManifest());
assert.equal(audioAssetManifest.length, 100, '58 özgün ve 42 doğrulanmış kayıt varlığı kaydedilmeli.');
assert.equal(audioAssetManifest.filter((entry) => entry.origin === 'third-party').length, 42);
assert.ok(audioAssetManifest.every((entry) => isProductionAudioAsset(entry)));
assert.ok(audioAssetManifest.every((entry) => entry.filePath.endsWith('.wav')), 'Manifest yalnızca paketlenebilir WAV yolları içermeli.');
const manifestIds = new Set(audioAssetManifest.map((entry) => entry.id));
assert.ok(synthesizedFallbackZones.every((zone) => manifestIds.has(zone.licenseId)), 'Her fallback bölgesi lisans manifestine bağlanmalı.');

const externalBase: AudioAssetManifestEntry = {
  id: 'future-recording', filePath: 'assets/audio/practice/future.wav', kind: 'guitar-note', guitar: 'Akustik', rootMidi: 52,
  origin: 'third-party', originalAuthor: 'Example artist', originalSourceUrl: 'https://example.com/source', licenseType: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', commercialUseEligible: true, requiredAttribution: 'Example artist',
  allowedModifications: true, restrictions: ['Attribution required'], verificationStatus: 'verified',
};
assert.ok(isProductionAudioAsset(externalBase));
assert.equal(isProductionAudioAsset({ ...externalBase, licenseType: 'unknown' }), false, 'Bilinmeyen lisans prodüksiyona giremez.');
assert.equal(isProductionAudioAsset({ ...externalBase, commercialUseEligible: false }), false, 'Ticari kullanıma uygun olmayan varlık reddedilmeli.');
assert.equal(isProductionAudioAsset({ ...externalBase, verificationStatus: 'pending' }), false, 'Doğrulanmamış varlık reddedilmeli.');
assert.throws(() => validateAudioAssetManifest([{ ...externalBase, originalSourceUrl: null }]), 'Harici varlık kaynak URL olmadan doğrulanmamalı.');

assert.equal(velocityLayerFor(0.2), 'soft');
assert.equal(velocityLayerFor(0.6), 'medium');
assert.equal(velocityLayerFor(0.9), 'hard');
assert.ok(Math.abs(gainDbToLinear(-6) - 0.501187) < 0.00001, 'dB kazanç dönüşümü doğrulanmalı.');

const zone = (overrides: Partial<SampleZoneDescriptor> = {}): SampleZoneDescriptor => ({
  assetId: 'recorded-52-medium', guitar: 'Akustik', rootMidi: 52, minimumMidi: 50, maximumMidi: 54, maximumPitchShiftSemitones: 2,
  layer: 'medium', sourceKind: 'recorded', attackMs: 5, sustainMs: 300, releaseMs: 450, naturalDurationMs: 900, gainDb: -1,
  licenseId: 'future-recording', productionEligible: true, ...overrides,
});
const shifted = resolveSampleZone([zone()], 'Akustik', 54, 0.6)!;
assert.equal(shifted.pitchShiftSemitones, 2);
assert.ok(Math.abs(shifted.playbackRate - 2 ** (2 / 12)) < 0.000001);
assert.equal(resolveSampleZone([zone()], 'Akustik', 55, 0.6), null, '±2 yarım ses dışına pitch shift yapılmamalı.');
assert.equal(resolveSampleZone([zone({ productionEligible: false }), zone({ assetId: 'fallback', sourceKind: 'synthesized-fallback' })], 'Akustik', 52, 0.6)?.assetId, 'fallback');
assert.equal(resolveSampleZone([zone({ assetId: 'synth', sourceKind: 'synthesized-fallback' }), zone()], 'Akustik', 52, 0.6)?.sourceKind, 'recorded');

let created = 0;
let removed = 0;
const entries = ['a', 'b', 'c'].map((key) => ({ key, voices: 1, create: () => { created += 1; return { remove: () => { removed += 1; } }; } }));
const pool = new PlayerPool(entries, { maximumActiveVoices: 2, minimumRetriggerMs: 28 });
assert.equal(created, 0, 'Oynatıcılar ihtiyaç olana kadar oluşturulmamalı.');
assert.ok(pool.acquire('a', 0, 100));
assert.equal(pool.acquire('a', 10, 100), null, 'Retrigger koruması çalışmalı.');
assert.ok(pool.acquire('b', 0, 100));
assert.equal(pool.acquire('c', 0, 100), null, 'Global aktif ses sınırı aşılmamalı.');
assert.equal(pool.cachedKeyCount, 2, 'Reddedilen ses gereksiz kaynak oluşturmamalı.');
assert.equal(created, 2);
pool.resetActivity();
assert.ok(pool.acquire('c', 120, 50));
pool.dispose(); pool.dispose();
assert.equal(removed, 3, 'Oluşturulan her oynatıcı yalnızca bir kez temizlenmeli.');

const layerPool = new PlayerPool(['soft', 'hard'].map((key) => ({ key, voices: 1, create: () => ({ remove: () => {} }) })));
assert.ok(layerPool.acquire('soft', 0, 100, 'midi-52'));
assert.equal(layerPool.acquire('hard', 10, 100, 'midi-52'), null, 'Katman değişimi aynı notanın retrigger korumasını aşmamalı.');
layerPool.dispose();

let resilientRemovals = 0;
const resilientPool = new PlayerPool([
  { key: 'throws', voices: 1, create: () => ({ remove: () => { resilientRemovals += 1; throw new Error('native cleanup failed'); } }) },
  { key: 'continues', voices: 1, create: () => ({ remove: () => { resilientRemovals += 1; } }) },
]);
resilientPool.acquire('throws', 0, 1);
resilientPool.acquire('continues', 0, 1);
resilientPool.dispose();
assert.equal(resilientRemovals, 2, 'Bir native temizleme hatası kalan oynatıcıların serbest bırakılmasını engellememeli.');

const notes: NoteEvent[] = [
  { id: 's1', startMs: 0, durationMs: 200, string: 1, fret: 0, midi: 64, velocity: 0.8 },
  { id: 's3', startMs: 0, durationMs: 200, string: 3, fret: 0, midi: 55, velocity: 0.8 },
  { id: 's6', startMs: 0, durationMs: 200, string: 6, fret: 0, midi: 40, velocity: 0.8 },
];
assert.deepEqual(orderStrumNotes(notes, 'aşağı').map((note) => note.string), [6, 3, 1]);
assert.deepEqual(orderStrumNotes(notes, 'yukarı').map((note) => note.string), [1, 3, 6]);
assert.deepEqual(staggerStrumNotes(notes, 'aşağı', 100, 18).map((note) => note.startMs), [100, 118, 136]);

assert.ok(validateCatalog());
assert.ok(catalogItems.length >= 8, 'Phase 8A katalog denetimi sekiz tarihsel içeriği ve sonraki genişletmeleri kapsamalı.');
assert.ok(catalogItems.every((item) => hasChronologicalEvents(item.exercise.notes)));
assert.ok(catalogItems.filter((item) => item.lessonId).every((item) => item.lessonId && item.exercise.notes.length > 0));
assert.ok(catalogById.get('mavi-saat')?.exercise.notes.map((note) => note.startMs).every((time, index, times) => index === 0 || time >= times[index - 1]), 'Arpej sırası kronolojik kalmalı.');

console.log('Phase 8A audio foundation, catalog, lifecycle, and licensing tests passed.');
