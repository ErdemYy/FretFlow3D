import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const assets = [
  { name: 'Akustik (üretim)', path: 'assets/models/acoustic/acoustic_guitar_realistic_details.glb', strings: 6, frets: 20 },
  { name: 'Akustik (alternatif)', path: 'assets/models/acoustic/acoustic_guitar.glb', strings: 6, frets: 20 },
  { name: 'Elektro (üretim)', path: 'assets/models/electric/electric_guitar.glb', strings: 6, frets: 21 },
];

function parseGlb(path) {
  const buffer = readFileSync(path);
  if (buffer.toString('ascii', 0, 4) !== 'glTF') throw new Error(`${path}: GLB sihirli başlığı geçersiz`);
  const version = buffer.readUInt32LE(4);
  const declaredLength = buffer.readUInt32LE(8);
  if (version !== 2) throw new Error(`${path}: yalnızca GLB 2 destekleniyor`);
  if (declaredLength !== buffer.length) throw new Error(`${path}: bildirilen uzunluk dosya boyutuyla eşleşmiyor`);
  const jsonLength = buffer.readUInt32LE(12);
  const jsonType = buffer.toString('ascii', 16, 20);
  if (jsonType !== 'JSON') throw new Error(`${path}: ilk parça JSON değil`);
  const document = JSON.parse(buffer.toString('utf8', 20, 20 + jsonLength).replace(/\0+$/u, '').trim());
  return { document, bytes: buffer.length, version };
}

for (const asset of assets) {
  const absolutePath = resolve(asset.path);
  statSync(absolutePath);
  const { document, bytes, version } = parseGlb(absolutePath);
  const primitives = (document.meshes ?? []).flatMap((mesh) => mesh.primitives ?? []);
  const externalUris = [...(document.buffers ?? []), ...(document.images ?? [])].map((entry) => entry.uri).filter((uri) => uri && !uri.startsWith('data:'));
  if (externalUris.length) throw new Error(`${asset.path}: gömülü olmayan kaynak bulundu: ${externalUris.join(', ')}`);
  if (!primitives.length) throw new Error(`${asset.path}: çizilebilir mesh primitive bulunamadı`);
  const textureCount = document.textures?.length ?? 0;
  const materialCount = document.materials?.length ?? 0;
  console.log(`${asset.name}: GLB ${version}, ${(bytes / 1024 / 1024).toFixed(2)} MiB, ${document.meshes?.length ?? 0} mesh, ${primitives.length} primitive, ${materialCount} malzeme, ${textureCount} doku, ${asset.strings} tel/${asset.frets} perde kalibrasyonu`);
}

console.log('Guitar asset validation passed.');
