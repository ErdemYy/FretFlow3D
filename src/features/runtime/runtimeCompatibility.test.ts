import { capabilityPolicy } from './capabilityPolicy';
import { parseRouteId, resolveKnownRouteId } from '@/features/navigation/routeParams';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) {
    if (actual !== expected) throw new Error(message);
  },
};

const expoGo = capabilityPolicy(true);
assert.equal(expoGo.expoGoPreview, true);
assert.equal(expoGo.fullThreeRenderer, false, 'Expo Go must not initialize the native R3F renderer.');
assert.equal(expoGo.audioPlayback, true);
assert.equal(expoGo.livePcmInput, true);
assert.equal(expoGo.progressFiles, true);

const nativeBuild = capabilityPolicy(false);
assert.equal(nativeBuild.fullThreeRenderer, true, 'Development and production builds must retain real 3D.');
assert.equal(nativeBuild.rendererType, 'native-development-or-production', 'Native builds must be identified for diagnostics.');
assert.equal(nativeBuild.rendererImplementation, 'r3f-expo-gl', 'Native builds must report the Expo GL implementation.');
const webPreview = capabilityPolicy(false, 'web');
assert.equal(webPreview.rendererType, 'web-preview', 'Web inspection must not be reported as native renderer validation.');
assert.equal(webPreview.rendererImplementation, 'r3f-webgl', 'Web must report the real WebGL implementation.');
assert.equal(capabilityPolicy(true, 'web').rendererImplementation, 'static-preview', 'Expo Go must report its static preview implementation.');

const known = new Set(['baslangic-1', 'ritim-2']);
assert.equal(parseRouteId(undefined).status, 'missing');
assert.equal(parseRouteId(['baslangic-1']).status, 'invalid');
assert.equal(parseRouteId('%2F').status, 'invalid');
assert.equal(parseRouteId('Baslangic-1').status, 'invalid');
assert.equal(parseRouteId('a'.repeat(81)).status, 'invalid');
assert.equal(resolveKnownRouteId('baslangic-1', known).status, 'valid');
assert.equal(resolveKnownRouteId('silinmis-ders', known).status, 'invalid');

console.log('Phase 11 runtime capability and route-boundary tests passed.');
