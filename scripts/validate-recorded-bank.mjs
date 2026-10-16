import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { inspectWav, validateSampleIntake } from './lib/wav-analysis.mjs';

const { samples } = JSON.parse(readFileSync(resolve('scripts/phase8b-recorded-intake.json'), 'utf8'));
const provenance = JSON.parse(readFileSync(resolve('docs/PHASE8B_AUDIO_PROVENANCE.json'), 'utf8'));
const registry = readFileSync(resolve('src/features/practice/audio/recordedAudioAssets.ts'), 'utf8');
assert.equal(samples.length, 42);
assert.equal(provenance.samples.length, samples.length);
const paths = new Set();
for (const entry of samples) {
  assert.ok(!paths.has(entry.outputPath), `Duplicate output: ${entry.outputPath}`);
  paths.add(entry.outputPath);
  const expectedId = `recorded-${entry.guitar === 'Akustik' ? 'acoustic' : 'electric'}-${entry.rootMidi}-${entry.velocityLayer}`;
  assert.ok(registry.includes(`'${expectedId}': require('../../../../${entry.outputPath}')`), `${entry.outputPath}: missing static Metro registration.`);
  const bytes = readFileSync(resolve(entry.outputPath));
  const evidence = provenance.samples.find((sample) => sample.outputPath === entry.outputPath);
  assert.equal(evidence?.sourcePath, entry.filePath, `${entry.outputPath}: source provenance mismatch.`);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), evidence?.outputSha256, `${entry.outputPath}: output hash mismatch.`);
  const analysis = inspectWav(bytes);
  assert.deepEqual(validateSampleIntake(entry, analysis), [], `${entry.outputPath} intake is invalid.`);
  assert.equal(analysis.audioFormat, 'pcm');
  assert.equal(analysis.bitsPerSample, 16);
  assert.ok(analysis.durationMs <= 2601 && analysis.durationMs > 100, `${entry.outputPath}: duration out of range.`);
  assert.ok(analysis.peakDbfs <= -5.9, `${entry.outputPath}: peak exceeds -6 dBFS.`);
  assert.ok(analysis.rmsLinear > 0, `${entry.outputPath}: silent file.`);
}
for (const guitar of ['Akustik', 'Elektro']) {
  for (const layer of ['soft', 'medium', 'hard']) {
    const zones = samples.filter((entry) => entry.guitar === guitar && entry.velocityLayer === layer);
    for (let midi = 40; midi <= 67; midi += 1) {
      assert.ok(zones.some((entry) => midi >= entry.minimumMidi && midi <= entry.maximumMidi && Math.abs(midi - entry.rootMidi) <= 2), `${guitar} ${layer} MIDI ${midi}: missing recorded coverage.`);
    }
  }
}
console.log('42 recorded assets: PCM metadata, rate, peak, velocity layers, and ±2 MIDI coverage passed.');
