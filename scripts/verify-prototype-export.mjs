import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const directory = process.argv[2];
if (!directory) throw new Error('Usage: node scripts/verify-prototype-export.mjs <fresh-export-directory>');
function walk(root) { return readdirSync(root).flatMap((name) => { const path = join(root, name); return statSync(path).isDirectory() ? walk(path) : [path]; }); }
const hash = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');
const forbidden = [
  'assets/models/acoustic/prototype/acoustic-candidate.glb',
  'assets/models/electric/prototype/electric-candidate.glb',
  'assets/models/lighting/prototype/studio-small-09-1k.hdr',
].map(hash);
const files = walk(directory);
for (const path of files) assert.ok(!forbidden.includes(hash(path)), `Prototype binary leaked into export: ${path}`);
assert.equal(files.filter((path) => path.endsWith('.glb')).length, 2, 'Both production GLBs must remain bundled');
assert.equal(files.filter((path) => path.endsWith('.wav')).length, 100, 'Practice WAVs must remain bundled');
console.log('Release export verified: 2 production GLBs, 100 practice WAVs, no candidate GLB/HDR binaries.');
