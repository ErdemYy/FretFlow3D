import { catalogById, catalogItems, filterCatalog, validateCatalog } from './catalog';
import { PlayerPool } from '@/features/practice/audio/PlayerPool';
import { availableMidiRange, resolveSampleDescriptor, velocityLayerFor } from '@/features/practice/audio/sampleBankModel';
import { migrateAppState } from '@/store/progressSchema';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  deepEqual(actual: unknown, expected: unknown, message = `${JSON.stringify(actual)} !== ${JSON.stringify(expected)}`) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

assert.ok(validateCatalog());
assert.ok(catalogItems.length >= 8, 'Çevrimdışı katalog en az 8 özgün çalışma içermeli.');
assert.equal(catalogById.size, catalogItems.length, 'Kimlik indeksi tüm içerikleri kapsamalı.');
for (const item of catalogItems) {
  assert.ok(item.title && item.musicalKey && item.category && item.tags.length > 0, `${item.id}: metadata eksik.`);
  assert.equal(item.durationMs, item.exercise.durationMs);
  assert.ok(item.exercise.notes.length > 0, `${item.id}: nota olayı gerekli.`);
}

assert.deepEqual(filterCatalog(catalogItems, { query: 'arpej' }).map((item) => item.id), ['mavi-saat']);
assert.ok(filterCatalog(catalogItems, { guitar: 'Elektro' }).every((item) => item.compatibleGuitars.includes('Elektro')));
assert.deepEqual(filterCatalog(catalogItems, { favoriteIds: ['gece-rotasi', 'do-major-yolu'] }).map((item) => item.id), ['gece-rotasi', 'do-major-yolu']);

const migrated = migrateAppState({ favorites: ['gece-rotasi', 'gece-rotasi'], recentCatalogIds: ['mavi-saat', 'gece-rotasi', 'mavi-saat'] });
assert.deepEqual(migrated.favorites, ['gece-rotasi']);
assert.deepEqual(migrated.recentCatalogIds, ['mavi-saat', 'gece-rotasi']);

assert.equal(velocityLayerFor(0.2), 'soft');
assert.equal(velocityLayerFor(0.6), 'medium');
assert.equal(velocityLayerFor(0.95), 'hard');
assert.deepEqual(availableMidiRange('Akustik'), { minimum: 40, maximum: 67 });
assert.equal(resolveSampleDescriptor('Elektro', 52, 0.95)?.sourceKind, 'synthesized-fallback', 'Kayıt yokken yerel sentez fallback kullanılmalı.');
assert.equal(resolveSampleDescriptor('Akustik', 90, 0.8), null, 'Banka dışındaki perde yanlış sesle eşlenmemeli.');

let removed = 0;
const pool = new PlayerPool([{ key: 'sample', voices: 3, create: () => ({ remove: () => { removed += 1; } }) }]);
assert.ok(pool.acquire('sample', 0, 100));
assert.equal(pool.acquire('sample', 10, 100), null, 'Çok hızlı aynı nota tetiklemesi engellenmeli.');
assert.ok(pool.acquire('sample', 30, 100));
pool.dispose(); pool.dispose();
assert.equal(removed, 3, 'Her oynatıcı tam bir kez serbest bırakılmalı.');
assert.equal(pool.acquire('sample', 200, 100), null, 'Kapatılan havuz tekrar kullanılamamalı.');

const strum = catalogById.get('gece-rotasi')!;
assert.ok(strum.strums?.some((event) => event.direction === 'aşağı') && strum.strums?.some((event) => event.direction === 'yukarı'));
assert.ok(strum.exercise.notes.some((note, index, notes) => index > 0 && note.startMs - notes[index - 1].startMs === 18), 'Vuruşta teller sırayla açılmalı.');

console.log('Phase 7 catalog and audio architecture tests passed.');
