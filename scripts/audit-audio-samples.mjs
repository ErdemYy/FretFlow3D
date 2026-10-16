import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { inspectWav, validateSampleIntake } from './lib/wav-analysis.mjs';

const args = process.argv.slice(2);
const jsonIndex = args.indexOf('--intake');
const intakePath = jsonIndex >= 0 ? args[jsonIndex + 1] : null;
const sourceRootIndex = args.indexOf('--source-root');
const sourceRoot = sourceRootIndex >= 0 ? args[sourceRootIndex + 1] : '.';
const requestedFiles = args.filter((value, index) => value !== '--intake' && value !== '--source-root'
  && (jsonIndex < 0 || index !== jsonIndex + 1) && (sourceRootIndex < 0 || index !== sourceRootIndex + 1));
const intake = intakePath ? JSON.parse(readFileSync(resolve(intakePath), 'utf8')) : null;
const entries = intake?.samples ?? requestedFiles.map((filePath) => ({ filePath }));
if (!entries.length) {
  console.error('Usage: node scripts/audit-audio-samples.mjs <wav...> OR --intake <json> [--source-root <directory>]');
  process.exitCode = 2;
} else {
  const results = entries.map((entry) => {
    const absolutePath = resolve(sourceRoot, entry.filePath);
    if (extname(absolutePath).toLowerCase() !== '.wav') throw new Error(`${entry.filePath}: expected a WAV file.`);
    const buffer = readFileSync(absolutePath);
    const analysis = inspectWav(buffer);
    const errors = intake ? validateSampleIntake(entry, analysis) : [];
    return { ...entry, sha256: createHash('sha256').update(buffer).digest('hex'), analysis, errors };
  });
  console.log(JSON.stringify({ generatedAt: new Date().toISOString(), sourceFilesModified: false, results }, null, 2));
  if (results.some((result) => result.errors.length)) process.exitCode = 1;
}
