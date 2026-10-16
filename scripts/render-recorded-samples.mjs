import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { inspectWav, renderPackagedWav, validateSampleIntake } from './lib/wav-analysis.mjs';

const intake = process.argv[2];
const sourceRoot = process.argv[3];
const outputRoot = process.argv[4];
if (!intake || !sourceRoot || !outputRoot) throw new Error('Usage: node scripts/render-recorded-samples.mjs <intake.json> <source-root> <output-root>');
const document = JSON.parse(readFileSync(resolve(intake), 'utf8'));
const results = [];
for (const entry of document.samples) {
  const source = readFileSync(resolve(sourceRoot, entry.filePath));
  const analysis = inspectWav(source);
  const errors = validateSampleIntake(entry, analysis);
  if (errors.length) throw new Error(`${entry.filePath}: ${errors.join(' ')}`);
  const rendered = renderPackagedWav(source, entry.processing);
  const target = resolve(outputRoot, entry.outputPath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, rendered.buffer);
  results.push({ outputPath: entry.outputPath, rootMidi: entry.rootMidi, velocityLayer: entry.velocityLayer,
    sourceSha256: createHash('sha256').update(source).digest('hex'), outputSha256: createHash('sha256').update(rendered.buffer).digest('hex'),
    original: { sampleRate: analysis.sampleRate, channels: analysis.channels, bitsPerSample: analysis.bitsPerSample, durationMs: analysis.durationMs },
    output: { sampleRate: analysis.sampleRate, channels: analysis.channels, bitsPerSample: 16, durationMs: rendered.processing.frameCount / analysis.sampleRate * 1000 },
    processing: rendered.processing });
}
console.log(JSON.stringify({ sourceFilesModified: false, results }, null, 2));
