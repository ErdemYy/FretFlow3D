import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const readJson = async (...segments) => JSON.parse(await readFile(path.join(root, ...segments), 'utf8'));
const app = await readJson('package.json');
const expo = await readJson('node_modules', 'expo', 'package.json');
const react = await readJson('node_modules', 'react', 'package.json');
const reactNative = await readJson('node_modules', 'react-native', 'package.json');
const fiber = await readJson('node_modules', '@react-three', 'fiber', 'package.json');

const expected = {
  expo: '57.0.30',
  react: '19.2.3',
  reactNative: '0.86.3',
  fiber: '9.7.0',
};

const actual = { expo: expo.version, react: react.version, reactNative: reactNative.version, fiber: fiber.version };
for (const [name, version] of Object.entries(expected)) {
  if (actual[name] !== version) throw new Error(`${name}: expected ${version}, installed ${actual[name]}`);
}
if (app.dependencies['@react-three/fiber'] !== expected.fiber) {
  throw new Error('@react-three/fiber must remain exactly pinned; a caret can resolve the React 19.3 reconciler.');
}

const dist = path.join(root, 'node_modules', '@react-three', 'fiber', 'dist');
const eventFiles = (await readdir(dist)).filter((name) => /^events-.*\.js$/.test(name));
const eventSources = await Promise.all(eventFiles.map((name) => readFile(path.join(dist, name), 'utf8')));
if (!eventSources.some((source) => source.includes('reconcilerVersion: "19.2.0"'))) {
  throw new Error('Installed R3F bundle does not contain the React 19.2 reconciler.');
}
if (eventSources.some((source) => source.includes('reconcilerVersion: "19.3.0"'))) {
  throw new Error('Installed R3F bundle contains the incompatible React 19.3 reconciler.');
}

console.log('Expo 57 / React 19.2 / React Native 0.86 / R3F 9.7 runtime matrix is compatible.');
