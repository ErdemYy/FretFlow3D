import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inspectWav, inferRootMidiFromSourcePath, renderPackagedWav, validateSampleIntake } from './lib/wav-analysis.mjs';

function pcm16Wav(samples, sampleRate = 1000) {
  const buffer = Buffer.alloc(44 + samples.length * 2);
  buffer.write('RIFF', 0); buffer.writeUInt32LE(36 + samples.length * 2, 4); buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16); buffer.writeUInt16LE(1, 20); buffer.writeUInt16LE(1, 22); buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28); buffer.writeUInt16LE(2, 32); buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36); buffer.writeUInt32LE(samples.length * 2, 40);
  samples.forEach((sample, index) => buffer.writeInt16LE(Math.round(sample * 32767), 44 + index * 2));
  return buffer;
}

test('inspects PCM metadata, peak/RMS, silence, and non-destructive recommendations', () => {
  const result = inspectWav(pcm16Wav([0, 0, 0.5, -0.5, 0]), { silenceThresholdDb: -50, preserveAttackMs: 0, preserveReleaseMs: 0 });
  assert.equal(result.sampleRate, 1000); assert.equal(result.bitsPerSample, 16); assert.equal(result.channels, 1);
  assert.equal(result.frameCount, 5); assert.equal(result.durationMs, 5);
  assert.ok(Math.abs(result.peakLinear - 0.5) < 0.001); assert.ok(Math.abs(result.rmsLinear - Math.sqrt(0.1)) < 0.001);
  assert.equal(result.leadingSilenceMs, 2); assert.equal(result.trailingSilenceMs, 1);
  assert.deepEqual(result.trimRecommendation, { startFrame: 2, endFrameExclusive: 4, destructive: false });
});

test('validates root MIDI, velocity, pitch zone, sample rate, loop, and release metadata', () => {
  const analysis = inspectWav(pcm16Wav([0, 0.4, 0]));
  const valid = { rootMidi: 52, minimumMidi: 50, maximumMidi: 54, velocityLayer: 'medium', expectedSampleRate: 1000, releaseMs: 350, loopStartFrame: null, loopEndFrame: null };
  assert.deepEqual(validateSampleIntake(valid, analysis), []);
  assert.equal(validateSampleIntake({ ...valid, maximumMidi: 55 }, analysis).length, 1);
  assert.equal(validateSampleIntake({ ...valid, loopStartFrame: 2, loopEndFrame: 8 }, analysis).length, 1);
  assert.equal(validateSampleIntake({ ...valid, expectedSampleRate: 48000 }, analysis).length, 1);
});

test('recognizes source note labels and Karoryfer octave mapping', () => {
  assert.equal(inferRootMidiFromSourcePath('INSGuitarSteel_StringLowE_Vel01_Gs2_01.wav', 'meta-scientific'), 44);
  assert.equal(inferRootMidiFromSourcePath('Samples/green/ord/twang_ab3_p_rr1.wav', 'karoryfer-octave-up'), 44);
  assert.equal(inferRootMidiFromSourcePath('Samples/green/ord/twang_c5_f_rr1.wav', 'karoryfer-octave-up'), 60);
});

test('renders a separate PCM derivative while preserving source bytes', () => {
  const original = pcm16Wav([0, 0.25, 0.5, 0.25, 0], 1000);
  const snapshot = Buffer.from(original);
  const rendered = renderPackagedWav(original, { maximumDurationMs: 5, fadeMs: 0, targetPeakDb: -6, targetRmsDb: -24 });
  assert.deepEqual(original, snapshot);
  assert.notDeepEqual(rendered.buffer, original);
  const analysis = inspectWav(rendered.buffer);
  assert.equal(analysis.bitsPerSample, 16);
  assert.ok(analysis.peakDbfs <= -5.9);
});

test('reads WAVE_FORMAT_EXTENSIBLE PCM and embedded sampler loop metadata', () => {
  const plain = pcm16Wav([0, 0.25, 0.5, 0], 1000);
  const extensible = Buffer.alloc(plain.length + 24 + 8 + 60);
  plain.copy(extensible, 0, 0, 16);
  extensible.writeUInt32LE(40, 16);
  plain.copy(extensible, 20, 20, 36);
  extensible.writeUInt16LE(0xfffe, 20);
  extensible.writeUInt16LE(22, 36);
  extensible.writeUInt16LE(16, 38);
  extensible.writeUInt32LE(1, 44);
  Buffer.from('00001000800000aa00389b71', 'hex').copy(extensible, 48);
  plain.copy(extensible, 60, 36);
  const smplOffset = plain.length + 24;
  extensible.write('smpl', smplOffset);
  extensible.writeUInt32LE(60, smplOffset + 4);
  extensible.writeUInt32LE(1, smplOffset + 8 + 28);
  extensible.writeUInt32LE(1, smplOffset + 8 + 36 + 8);
  extensible.writeUInt32LE(2, smplOffset + 8 + 36 + 12);
  extensible.writeUInt32LE(extensible.length - 8, 4);
  const analysis = inspectWav(extensible);
  assert.equal(analysis.audioFormat, 'pcm');
  assert.deepEqual(analysis.embeddedLoops, [{ type: 0, startFrame: 1, endFrameInclusive: 2, playCount: 0 }]);
});
