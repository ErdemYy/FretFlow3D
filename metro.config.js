const { getDefaultConfig } = require('expo/metro-config');
const { createReadStream, existsSync } = require('node:fs');
const { join } = require('node:path');

const config = getDefaultConfig(__dirname);

config.resolver.assetExts = Array.from(new Set([...config.resolver.assetExts, 'glb', 'gltf', 'bin', 'hdr']));

// Local review endpoint. No static require/public asset registration: these
// candidates must never enter release exports before distribution approval.
const prototypeFiles = {
  'acoustic.glb': 'assets/models/acoustic/prototype/acoustic-candidate.glb',
  'electric.glb': 'assets/models/electric/prototype/electric-candidate.glb',
  'studio.hdr': 'assets/models/lighting/prototype/studio-small-09-1k.hdr',
};
config.server.enhanceMiddleware = (middleware) => (req, res, next) => {
  const pathname = (req.url ?? '').split('?')[0];
  if (!pathname.startsWith('/__prototype-assets/')) return middleware(req, res, next);
  const name = pathname.slice('/__prototype-assets/'.length);
  const relative = Object.hasOwn(prototypeFiles, name) ? prototypeFiles[name] : null;
  const file = relative && join(__dirname, relative);
  if (!file || !existsSync(file)) { res.writeHead(404); res.end('Local candidate missing; run the Blender conversion.'); return; }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); res.end(); return; }
  res.setHeader('Content-Type', name.endsWith('.glb') ? 'model/gltf-binary' : 'application/octet-stream');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'HEAD') { res.end(); return; }
  createReadStream(file).on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); }).pipe(res);
};

module.exports = config;
