const PCM = 1;
const IEEE_FLOAT = 3;

const toDb = (value) => value > 0 ? 20 * Math.log10(value) : Number.NEGATIVE_INFINITY;
const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));

function readChunk(buffer, id) {
  let offset = 12;
  while (offset + 8 <= buffer.length) {
    const chunkId = buffer.toString('ascii', offset, offset + 4);
    const size = buffer.readUInt32LE(offset + 4);
    const dataOffset = offset + 8;
    if (chunkId === id) return { dataOffset, size };
    offset = dataOffset + size + (size % 2);
  }
  return null;
}

export function inspectWav(buffer, options = {}) {
  if (buffer.length < 44 || buffer.toString('ascii', 0, 4) !== 'RIFF' || buffer.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error('Only RIFF/WAVE files are supported.');
  }
  const formatChunk = readChunk(buffer, 'fmt ');
  const dataChunk = readChunk(buffer, 'data');
  const samplerChunk = readChunk(buffer, 'smpl');
  if (!formatChunk || formatChunk.size < 16 || !dataChunk) throw new Error('WAV is missing fmt or data chunk.');

  const containerFormat = buffer.readUInt16LE(formatChunk.dataOffset);
  const audioFormat = containerFormat === 0xfffe && formatChunk.size >= 40
    ? buffer.readUInt32LE(formatChunk.dataOffset + 24) : containerFormat;
  const channels = buffer.readUInt16LE(formatChunk.dataOffset + 2);
  const sampleRate = buffer.readUInt32LE(formatChunk.dataOffset + 4);
  const byteRate = buffer.readUInt32LE(formatChunk.dataOffset + 8);
  const blockAlign = buffer.readUInt16LE(formatChunk.dataOffset + 12);
  const bitsPerSample = buffer.readUInt16LE(formatChunk.dataOffset + 14);
  if (![PCM, IEEE_FLOAT].includes(audioFormat)) throw new Error(`Unsupported WAV format ${audioFormat}.`);
  if (audioFormat === IEEE_FLOAT && bitsPerSample !== 32) throw new Error('Only 32-bit IEEE float WAV is supported.');
  if (audioFormat === PCM && ![8, 16, 24, 32].includes(bitsPerSample)) throw new Error(`Unsupported PCM bit depth ${bitsPerSample}.`);
  if (!channels || !sampleRate || blockAlign !== channels * bitsPerSample / 8) throw new Error('WAV format fields are inconsistent.');
  if (dataChunk.dataOffset + dataChunk.size > buffer.length || dataChunk.size % blockAlign !== 0) throw new Error('WAV data chunk is truncated or misaligned.');

  const frameCount = dataChunk.size / blockAlign;
  const embeddedLoops = [];
  if (samplerChunk && samplerChunk.size >= 36) {
    const loopCount = buffer.readUInt32LE(samplerChunk.dataOffset + 28);
    for (let index = 0; index < loopCount && 36 + (index + 1) * 24 <= samplerChunk.size; index += 1) {
      const loopOffset = samplerChunk.dataOffset + 36 + index * 24;
      embeddedLoops.push({ type: buffer.readUInt32LE(loopOffset + 4), startFrame: buffer.readUInt32LE(loopOffset + 8),
        endFrameInclusive: buffer.readUInt32LE(loopOffset + 12), playCount: buffer.readUInt32LE(loopOffset + 20) });
    }
  }
  const thresholdDb = options.silenceThresholdDb ?? -60;
  const threshold = 10 ** (thresholdDb / 20);
  let peak = 0;
  let sumSquares = 0;
  let sampleCount = 0;
  let firstAudibleFrame = null;
  let lastAudibleFrame = null;

  const readSample = (offset) => {
    if (audioFormat === IEEE_FLOAT) return clamp(buffer.readFloatLE(offset), -1, 1);
    if (bitsPerSample === 8) return (buffer.readUInt8(offset) - 128) / 128;
    if (bitsPerSample === 16) return buffer.readInt16LE(offset) / 32768;
    if (bitsPerSample === 24) {
      let value = buffer.readUIntLE(offset, 3);
      if (value & 0x800000) value -= 0x1000000;
      return value / 8388608;
    }
    return buffer.readInt32LE(offset) / 2147483648;
  };

  const bytesPerSample = bitsPerSample / 8;
  for (let frame = 0; frame < frameCount; frame += 1) {
    let framePeak = 0;
    for (let channel = 0; channel < channels; channel += 1) {
      const value = readSample(dataChunk.dataOffset + frame * blockAlign + channel * bytesPerSample);
      const magnitude = Math.abs(value);
      framePeak = Math.max(framePeak, magnitude);
      peak = Math.max(peak, magnitude);
      sumSquares += value * value;
      sampleCount += 1;
    }
    if (framePeak >= threshold) {
      if (firstAudibleFrame === null) firstAudibleFrame = frame;
      lastAudibleFrame = frame;
    }
  }

  const rms = sampleCount ? Math.sqrt(sumSquares / sampleCount) : 0;
  const leadingSilenceFrames = firstAudibleFrame ?? frameCount;
  const trailingSilenceFrames = lastAudibleFrame === null ? frameCount : frameCount - lastAudibleFrame - 1;
  const targetPeakDb = options.targetPeakDb ?? -1;
  const targetRmsDb = options.targetRmsDb ?? -18;
  const peakGainDb = peak > 0 ? targetPeakDb - toDb(peak) : 0;
  const rmsGainDb = rms > 0 ? targetRmsDb - toDb(rms) : 0;
  const recommendedGainDb = clamp(Math.min(peakGainDb, rmsGainDb), -24, 24);
  const headFrames = Math.round(sampleRate * (options.preserveAttackMs ?? 3) / 1000);
  const tailFrames = Math.round(sampleRate * (options.preserveReleaseMs ?? 80) / 1000);

  return {
    audioFormat: audioFormat === PCM ? 'pcm' : 'ieee-float', channels, sampleRate, byteRate, blockAlign, bitsPerSample,
    frameCount, durationMs: frameCount / sampleRate * 1000, dataOffset: dataChunk.dataOffset, dataSize: dataChunk.size, embeddedLoops,
    peakLinear: peak, peakDbfs: toDb(peak), rmsLinear: rms, rmsDbfs: toDb(rms), silenceThresholdDb: thresholdDb,
    leadingSilenceMs: leadingSilenceFrames / sampleRate * 1000,
    trailingSilenceMs: trailingSilenceFrames / sampleRate * 1000,
    trimRecommendation: {
      startFrame: Math.max(0, leadingSilenceFrames - headFrames),
      endFrameExclusive: Math.min(frameCount, (lastAudibleFrame ?? 0) + 1 + tailFrames),
      destructive: false,
    },
    normalizationRecommendation: { targetPeakDb, targetRmsDb, gainDb: recommendedGainDb, destructive: false },
  };
}

export function validateSampleIntake(entry, analysis) {
  const errors = [];
  if (!Number.isInteger(entry.rootMidi) || entry.rootMidi < 0 || entry.rootMidi > 127) errors.push('rootMidi must be an integer from 0 to 127.');
  if (!['soft', 'medium', 'hard'].includes(entry.velocityLayer)) errors.push('velocityLayer must be soft, medium, or hard.');
  if (!Number.isInteger(entry.minimumMidi) || !Number.isInteger(entry.maximumMidi) || entry.minimumMidi > entry.rootMidi || entry.maximumMidi < entry.rootMidi) errors.push('Pitch zone must contain rootMidi.');
  if (Math.abs(entry.minimumMidi - entry.rootMidi) > 2 || Math.abs(entry.maximumMidi - entry.rootMidi) > 2) errors.push('Pitch zone exceeds the ±2 semitone policy.');
  if (!Number.isFinite(entry.releaseMs) || entry.releaseMs < 0) errors.push('releaseMs must be non-negative.');
  if (entry.loopStartFrame !== null || entry.loopEndFrame !== null) {
    if (!Number.isInteger(entry.loopStartFrame) || !Number.isInteger(entry.loopEndFrame) || entry.loopStartFrame < 0 || entry.loopEndFrame <= entry.loopStartFrame || entry.loopEndFrame > analysis.frameCount) errors.push('Loop points are outside the WAV frame range.');
  }
  if (entry.expectedSampleRate && entry.expectedSampleRate !== analysis.sampleRate) errors.push(`Expected ${entry.expectedSampleRate} Hz but found ${analysis.sampleRate} Hz.`);
  if (entry.sourceNotation) {
    const inferred = inferRootMidiFromSourcePath(entry.filePath, entry.sourceNotation);
    if (inferred === null || inferred !== entry.rootMidi) errors.push(`Source note label does not match rootMidi ${entry.rootMidi}.`);
  }
  return errors;
}

export function inferRootMidiFromSourcePath(filePath, notation) {
  const match = notation === 'meta-scientific'
    ? filePath.match(/_([A-G](?:s)?)(-?\d+)_\d+\.wav$/i)
    : notation === 'karoryfer-octave-up'
      ? filePath.match(/twang_([a-g]b?)(-?\d+)_(?:p|mf|f)_rr\d+\.wav$/i)
      : null;
  if (!match) return null;
  const note = match[1].toUpperCase();
  const offsets = { C: 0, CS: 1, D: 2, DS: 3, E: 4, F: 5, FS: 6, G: 7, GS: 8, A: 9, AS: 10, B: 11, AB: 8, BB: 10, DB: 1, EB: 3, GB: 6 };
  const semitone = offsets[note];
  if (semitone === undefined) return null;
  return 12 * (Number(match[2]) + 1) + semitone - (notation === 'karoryfer-octave-up' ? 12 : 0);
}

export function renderPackagedWav(buffer, options = {}) {
  const analysis = inspectWav(buffer);
  if (analysis.audioFormat !== 'pcm') throw new Error('Packaged WAV renderer requires PCM source audio.');
  const startFrame = Math.max(0, Math.min(analysis.trimRecommendation.startFrame, analysis.frameCount));
  const maximumFrames = Math.round(analysis.sampleRate * (options.maximumDurationMs ?? 2600) / 1000);
  const frameCount = Math.min(maximumFrames, analysis.frameCount - startFrame);
  if (frameCount <= 0) throw new Error('Source WAV has no playable frames.');
  const fadeFrames = Math.min(frameCount, Math.round(analysis.sampleRate * (options.fadeMs ?? 180) / 1000));
  const targetPeakDb = options.targetPeakDb ?? -6;
  const targetRmsDb = options.targetRmsDb ?? -24;
  const gainDb = Math.min(targetPeakDb - analysis.peakDbfs, targetRmsDb - analysis.rmsDbfs, 24);
  const gain = Number.isFinite(gainDb) ? 10 ** (gainDb / 20) : 1;
  const output = Buffer.alloc(44 + frameCount * analysis.channels * 2);
  output.write('RIFF', 0); output.writeUInt32LE(output.length - 8, 4); output.write('WAVEfmt ', 8);
  output.writeUInt32LE(16, 16); output.writeUInt16LE(1, 20); output.writeUInt16LE(analysis.channels, 22);
  output.writeUInt32LE(analysis.sampleRate, 24); output.writeUInt32LE(analysis.sampleRate * analysis.channels * 2, 28);
  output.writeUInt16LE(analysis.channels * 2, 32); output.writeUInt16LE(16, 34);
  output.write('data', 36); output.writeUInt32LE(output.length - 44, 40);
  const bytesPerSample = analysis.bitsPerSample / 8;
  for (let frame = 0; frame < frameCount; frame += 1) {
    const fade = fadeFrames && frame >= frameCount - fadeFrames ? (frameCount - frame - 1) / fadeFrames : 1;
    for (let channel = 0; channel < analysis.channels; channel += 1) {
      const inputOffset = analysis.dataOffset + (startFrame + frame) * analysis.blockAlign + channel * bytesPerSample;
      let value;
      if (analysis.bitsPerSample === 8) value = (buffer.readUInt8(inputOffset) - 128) / 128;
      else if (analysis.bitsPerSample === 16) value = buffer.readInt16LE(inputOffset) / 32768;
      else if (analysis.bitsPerSample === 24) {
        let sample = buffer.readUIntLE(inputOffset, 3);
        if (sample & 0x800000) sample -= 0x1000000;
        value = sample / 8388608;
      } else value = buffer.readInt32LE(inputOffset) / 2147483648;
      output.writeInt16LE(Math.round(clamp(value * gain * fade, -1, 1) * 32767), 44 + (frame * analysis.channels + channel) * 2);
    }
  }
  return { buffer: output, processing: { startFrame, frameCount, fadeMs: options.fadeMs ?? 180, gainDb, targetPeakDb, targetRmsDb } };
}
