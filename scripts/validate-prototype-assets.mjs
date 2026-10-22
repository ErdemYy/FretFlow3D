import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { delimiter, join } from 'node:path';

// npm exec supplies the validator's temporary .bin directory; no runtime dependency.
const bin = process.env.PATH.split(delimiter).find((entry) => existsSync(join(entry, '..', 'gltf-validator', 'package.json')));
if (!bin) throw new Error('Run: npm exec --yes --package=gltf-validator -- node scripts/validate-prototype-assets.mjs');
const validator = createRequire(import.meta.url)(join(bin, '..', 'gltf-validator'));
const results = [];
for (const kind of ['acoustic', 'electric']) {
  const path = `assets/models/${kind}/prototype/${kind}-candidate.glb`;
  const bytes = readFileSync(path);
  const report = await validator.validateBytes(new Uint8Array(bytes), { uri: path, maxIssues: 100 });
  const length = bytes.readUInt32LE(12);
  const gltf = JSON.parse(bytes.toString('utf8', 20, 20 + length));
  const primitives = gltf.meshes.flatMap((mesh) => mesh.primitives);
  const triangles = primitives.reduce((sum, primitive) => sum + gltf.accessors[primitive.indices].count / 3, 0);
  const vertices = primitives.reduce((sum, primitive) => sum + gltf.accessors[primitive.attributes.POSITION].count, 0);
  const images = (gltf.images ?? []).map((image) => {
    const view = gltf.bufferViews[image.bufferView];
    const start = 20 + length + 8 + (view.byteOffset ?? 0);
    const png = bytes.subarray(start, start + view.byteLength);
    return { mimeType: image.mimeType, bytes: view.byteLength, width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
  });
  if (gltf.images.some((image) => image.uri)) throw new Error('External image reference');
  const result = { path, bytes: bytes.length, triangles, vertices, meshes: gltf.meshes.length, materials: gltf.materials.length, images, issues: report.issues };
  results.push(result);
  console.log(`${kind}: ${bytes.length} bytes, ${triangles} triangles, ${vertices} exported vertices, ${report.issues.numErrors} errors, ${report.issues.numWarnings} warnings`);
  if (report.issues.numErrors) process.exitCode = 1;
}
writeFileSync('docs/new-guitar-assets/glb-validation.json', JSON.stringify(results, null, 2) + '\n');
