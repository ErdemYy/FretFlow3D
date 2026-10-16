import type { AudioInputBuffer } from './types';

export class PcmNormalizer {
  private mono = new Float32Array(0);

  toMono(buffer: AudioInputBuffer): Float32Array {
    const bytesPerSample = buffer.encoding === 'float32' ? 4 : 2;
    const sampleCount = Math.floor(buffer.data.byteLength / bytesPerSample);
    const frameCount = Math.floor(sampleCount / Math.max(1, buffer.channels));
    if (this.mono.length < frameCount) this.mono = new Float32Array(frameCount);

    if (buffer.encoding === 'float32') {
      const source = new Float32Array(buffer.data, 0, sampleCount);
      this.mix(source, buffer.channels, frameCount, 1);
    } else {
      const source = new Int16Array(buffer.data, 0, sampleCount);
      this.mix(source, buffer.channels, frameCount, 1 / 32768);
    }
    return this.mono.subarray(0, frameCount);
  }

  private mix(source: Float32Array | Int16Array, channels: number, frames: number, scale: number) {
    const safeChannels = Math.max(1, channels);
    for (let frame = 0; frame < frames; frame += 1) {
      let sum = 0;
      const offset = frame * safeChannels;
      for (let channel = 0; channel < safeChannels; channel += 1) sum += source[offset + channel] ?? 0;
      this.mono[frame] = Math.max(-1, Math.min(1, sum * scale / safeChannels));
    }
  }
}

export function calculateRms(samples: Float32Array) {
  if (!samples.length) return 0;
  let energy = 0;
  for (let index = 0; index < samples.length; index += 1) energy += samples[index] * samples[index];
  return Math.sqrt(energy / samples.length);
}
