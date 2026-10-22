import { catalogById, catalogItems, filterCatalog, getPublicationIssues, isPlayableCatalogItem, validateCatalog } from './index';
import { validateExercise } from '@/features/practice/engine/validation';
import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { routeInventory } from '@/features/navigation/routeInventory';

function assert(condition: unknown, message: string): asserts condition { if (!condition) throw new Error(message); }
const equal = (actual: unknown, expected: unknown, message: string) => assert(Object.is(actual, expected), `${message}: expected ${String(expected)}, received ${String(actual)}`);

equal(validateCatalog(), true, 'published catalog must pass structural and rights validation');
equal(new Set(catalogItems.map((item) => item.id)).size, catalogItems.length, 'catalog IDs must be stable and unique');
for (const item of catalogItems) {
  equal(item.publicationState, 'published', `${item.id} must be published`);
  equal(isPlayableCatalogItem(item), true, `${item.id} must be genuinely playable`);
  equal(getPublicationIssues(item).length, 0, `${item.id} must not bypass rights gating`);
}

const ode = catalogById.get('ode-to-joy-beginner');
assert(ode, 'Ode to Joy must be in the public catalog');
equal(ode.composer, 'Ludwig van Beethoven', 'composer attribution');
equal(ode.rights.composition.status, 'public-domain', 'composition status');
equal(ode.rights.arrangement.status, 'original', 'arrangement status');
equal(ode.availableContent.includes('recording'), false, 'no unlicensed recording may be advertised');
equal(ode.exercise.notes.length, 62, 'the arrangement must contain the complete 16-bar melody');
equal(ode.exercise.notes.at(-1)?.startMs, 37200, 'final phrase timing must remain intact at 100 BPM');
validateExercise(ode.exercise, guitarCalibrations[ode.exercise.guitar]);
assert(filterCatalog(catalogItems, { query: 'Beethoven' }).some((item) => item.id === ode.id), 'composer search must bind to real metadata');
assert(filterCatalog(catalogItems, { difficulty: 'Başlangıç', category: 'Şarkı' }).some((item) => item.id === ode.id), 'song filters must preserve recognizable content');
const pendingComposition = { ...ode, id: 'pending-composition-test', rights: { ...ode.rights, composition: { ...ode.rights.composition, status: 'pending' as const } } };
equal(isPlayableCatalogItem(pendingComposition), false, 'pending composition rights must fail closed');
assert(getPublicationIssues(pendingComposition).some((issue) => issue.includes('composition')), 'pending composition must explain its publication block');
const unclearedRecording = { ...ode, id: 'uncleared-recording-test', availableContent: [...ode.availableContent, 'recording' as const], rights: { ...ode.rights, recording: { ...ode.rights.recording, status: 'pending' as const } } };
equal(isPlayableCatalogItem(unclearedRecording), false, 'advertised recording without a grant must fail closed');
assert(getPublicationIssues(unclearedRecording).some((issue) => issue.includes('recording')), 'uncleared recording must explain its publication block');

const productionRoutes = routeInventory.filter((entry) => entry.audience === 'production');
assert(productionRoutes.length >= 11, 'all production routes must be inventoried');
equal(new Set(productionRoutes.map((entry) => entry.route)).size, productionRoutes.length, 'route inventory must not duplicate routes');
for (const entry of productionRoutes) {
  assert(entry.primaryAction.length > 0 && entry.destination.length > 0, `${entry.route} must document a working primary action`);
  assert(entry.states.includes('populated') || entry.states.includes('invalid-route'), `${entry.route} must document a meaningful render state`);
}

console.log(`Phase 16 product tests passed: ${catalogItems.length} playable items, ${productionRoutes.length} production routes, 1 rights-cleared recognizable song.`);
