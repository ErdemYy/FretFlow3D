import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const output = resolve('assets/audio/practice');
mkdirSync(output, { recursive: true });
const rate = 22050;

function wav(name, duration, sample) {
  const count = Math.floor(duration * rate);
  const buffer = Buffer.alloc(44 + count * 2);
  buffer.write('RIFF', 0); buffer.writeUInt32LE(36 + count * 2, 4); buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16); buffer.writeUInt16LE(1, 20); buffer.writeUInt16LE(1, 22); buffer.writeUInt32LE(rate, 24);
  buffer.writeUInt32LE(rate * 2, 28); buffer.writeUInt16LE(2, 32); buffer.writeUInt16LE(16, 34); buffer.write('data', 36); buffer.writeUInt32LE(count * 2, 40);
  for (let i = 0; i < count; i += 1) buffer.writeInt16LE(Math.round(Math.max(-1, Math.min(1, sample(i / rate))) * 32767), 44 + i * 2);
  writeFileSync(resolve(output, name), buffer);
}

// Complete chromatic fallback range from low E2 to G4. These are generated
// waveforms, not recordings; see docs/AUDIO_SAMPLE_BANKS.md.
for (let midi = 40; midi <= 67; midi += 1) {
  const frequency = 440 * 2 ** ((midi - 69) / 12);
  wav(`acoustic-${midi}.wav`, 0.82, (time) => {
    const attack = Math.min(1, time / 0.008); const decay = Math.exp(-time * 4.5);
    const body = Math.sin(2 * Math.PI * frequency * time) + 0.38 * Math.sin(2 * Math.PI * frequency * 2 * time) + 0.16 * Math.sin(2 * Math.PI * frequency * 3 * time);
    return body * attack * decay * 0.42;
  });
  wav(`electric-${midi}.wav`, 0.82, (time) => {
    const attack = Math.min(1, time / 0.004); const decay = Math.exp(-time * 3.2);
    const fundamental = Math.sin(2 * Math.PI * frequency * time);
    const warmDrive = Math.tanh((fundamental + 0.3 * Math.sin(2 * Math.PI * frequency * 2 * time)) * 1.8);
    return warmDrive * attack * decay * 0.4;
  });
}

wav('metronome-high.wav', 0.08, (time) => Math.sin(2 * Math.PI * 1500 * time) * Math.exp(-time * 55) * 0.72);
wav('metronome-low.wav', 0.08, (time) => Math.sin(2 * Math.PI * 950 * time) * Math.exp(-time * 48) * 0.62);
console.log('Generated original FretFlow practice sound bank.');
