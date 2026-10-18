import { ListeningSessionController } from './ListeningSessionController';
import { OnsetDetectionEngine } from './onsetDetection';
import { PcmNormalizer } from './pcm';
import { PitchDetectionEngine } from './pitchDetection';
import { ListeningPracticeMatcher } from './practiceMatching';
import { DEFAULT_CALIBRATION, type AudioInputBuffer, type MicrophoneInputAdapter, type PitchObservation } from './types';
import { migrateAppState, STORAGE_VERSION } from '@/store/progressSchema';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

const sampleRate = 48000;
const calibration = { ...DEFAULT_CALIBRATION, confidenceThreshold: 0.72, signalThreshold: 0.01 };

function guitarSignal(frequency: number, seconds = 0.1, phase = 0) {
  const result = new Float32Array(Math.round(sampleRate * seconds));
  for (let index = 0; index < result.length; index += 1) {
    const time = index / sampleRate;
    const attack = Math.min(1, index / 120);
    const decay = Math.exp(-time * 1.8);
    result[index] = attack * decay * (
      0.62 * Math.sin(2 * Math.PI * frequency * time + phase)
      + 0.24 * Math.sin(4 * Math.PI * frequency * time + 0.3)
      + 0.12 * Math.sin(6 * Math.PI * frequency * time + 0.8)
    );
  }
  return result;
}

function observation(midi: number, timestamp = 1): PitchObservation {
  return { frequency: 440 * 2 ** ((midi - 69) / 12), midi, noteName: `M${midi}`, cents: 0, confidence: 0.95, timestamp, rms: 0.1 };
}

const detector = new PitchDetectionEngine();
for (const [name, midi] of [['E2', 40], ['A2', 45], ['D3', 50], ['G3', 55], ['B3', 59], ['E4', 64], ['A4', 69]] as const) {
  const frequency = 440 * 2 ** ((midi - 69) / 12);
  const detected = detector.detect(guitarSignal(frequency), sampleRate, 0.1, calibration);
  assert.equal(detected?.midi, midi, `${name} harmonik içerikli sinyalde algılanmalı`);
  assert.ok((detected?.confidence ?? 0) >= calibration.confidenceThreshold, `${name} güven eşiğini geçmeli`);
}

assert.equal(detector.detect(new Float32Array(4800), sampleRate, 0, calibration), null, 'Sessizlik nota üretmemeli');
let seed = 7;
const noise = new Float32Array(4800);
for (let index = 0; index < noise.length; index += 1) { seed = (seed * 16807) % 2147483647; noise[index] = ((seed / 2147483647) * 2 - 1) * 0.025; }
assert.equal(detector.detect(noise, sampleRate, 0, calibration), null, 'Beyaz gürültü güvenilir nota üretmemeli');
const harmonicHeavy = guitarSignal(82.4069);
for (let index = 0; index < harmonicHeavy.length; index += 1) harmonicHeavy[index] += 0.55 * Math.sin(2 * Math.PI * 164.8138 * index / sampleRate);
assert.equal(detector.detect(harmonicHeavy, sampleRate, 0, calibration)?.midi, 40, 'Güçlü ikinci harmonik E2 temelini oktava taşımamalı');
assert.equal(detector.detect(guitarSignal(110), sampleRate, 0, { ...calibration, confidenceThreshold: 0.9999 }), null, 'Güven filtresi şüpheli sonucu reddetmeli');

const onset = new OnsetDetectionEngine(200);
assert.equal(onset.process(null, 0.001, 0, calibration), null);
assert.equal(onset.process(observation(45, 0.1), 0.08, 0.1, calibration), null, 'İlk kare kararlı pencereyi doldurmalı');
assert.equal(onset.process(observation(45, 0.2), 0.07, 0.2, calibration)?.midi, 45, 'İkinci kararlı kare onset üretmeli');
assert.equal(onset.process(observation(45, 0.3), 0.06, 0.3, calibration), null, 'Sürdürülen nota ikinci kez ödüllendirilmemeli');
onset.process(null, 0.001, 0.45, calibration);
assert.equal(onset.process(observation(45, 0.6), 0.08, 0.6, calibration), null);
assert.equal(onset.process(observation(45, 0.7), 0.07, 0.7, calibration)?.midi, 45, 'Aynı perde yeniden çekildiğinde yeni onset üretilmeli');

const int16 = new Int16Array([32767, -32768, 16384, 16384]);
const normalized = new PcmNormalizer().toMono({ data: int16.buffer, sampleRate, channels: 2, encoding: 'int16', timestamp: 0 });
assert.ok(Math.abs(normalized[0]) < 0.001, 'Stereo int16 kanallar mono olarak ortalanmalı');
assert.ok(Math.abs(normalized[1] - 0.5) < 0.001, 'int16 ölçekleme doğru olmalı');

const notes = [{ id: 'n1', midi: 45, string: 5, fret: 0, startMs: 1000, durationMs: 200, velocity: 1 }];
const matcher = new ListeningPracticeMatcher();
const offsetMatch = matcher.match(observation(45), { notes, musicalTimeMs: 1100, speed: 1, calibration: { ...calibration, latencyOffsetMs: 100 } });
assert.equal(offsetMatch.kind, 'correct', 'Gecikme ofseti zaman eşlemesine uygulanmalı');
matcher.reset();
const speedMatch = matcher.match(observation(46), { notes, musicalTimeMs: 1100, speed: 1.5, calibration: { ...calibration, latencyOffsetMs: 66.6667 } });
assert.equal(speedMatch.kind, 'different', 'Oynatma hızı ve yanlış perde birlikte değerlendirilmelidir');
matcher.reset();
assert.equal(matcher.match(observation(45), { notes, musicalTimeMs: 1000, speed: 1, calibration }).kind, 'correct', 'Seek veya loop sıfırlamasından sonra olay yeniden eşleşebilmeli');
assert.equal(new ListeningPracticeMatcher().match(observation(45), { notes, musicalTimeMs: 1600, speed: 1, calibration }).kind, 'timing-unverified');

const migrated = migrateAppState({ guitarType: 'Elektro', audioVolume: 0.35, listeningCalibration: { ...DEFAULT_CALIBRATION, latencyOffsetMs: 140, confidenceThreshold: 0.9 } });
assert.equal(STORAGE_VERSION, 7, 'Dinleme kalibrasyonu Phase 12 ilerleme alanlarıyla birlikte sürümlü şemada saklanmalı');
assert.equal(migrated.guitarType, 'Elektro', 'Şema geçişi mevcut gitar tercihini korumalı');
assert.equal(migrated.audioVolume, 0.35, 'Şema geçişi mevcut ses tercihini korumalı');
assert.equal(migrated.listeningCalibration.latencyOffsetMs, 140, 'Güvenli kalibrasyon ayarı korunmalı');

class FakeAdapter implements MicrophoneInputAdapter {
  stopped = 0;
  listener: ((buffer: AudioInputBuffer) => void) | null = null;
  interruption: (() => void) | null = null;
  constructor(private permission: 'granted' | 'denied') {}
  async getPermission() { return this.permission; }
  async requestPermission() { return this.permission; }
  async start(listener: (buffer: AudioInputBuffer) => void, onInterruption?: () => void) { this.listener = listener; this.interruption = onInterruption ?? null; }
  stop() { this.stopped += 1; this.listener = null; this.interruption = null; }
}

async function controllerTests() {
  const denied = new FakeAdapter('denied');
  let deniedStatus = '';
  const deniedController = new ListeningSessionController(denied, calibration, (state) => { deniedStatus = state.status; });
  await deniedController.start();
  assert.equal(deniedStatus, 'denied', 'Reddedilen izin açık bir duruma dönüşmeli');
  assert.equal(denied.listener, null, 'İzin reddedildiğinde akış başlamamalı');

  const granted = new FakeAdapter('granted');
  let grantedStatus = '';
  const controller = new ListeningSessionController(granted, calibration, (state) => { grantedStatus = state.status; });
  await controller.start();
  assert.equal(grantedStatus, 'listening');
  const interrupt = granted.interruption;
  interrupt?.();
  assert.equal(grantedStatus, 'error', 'İzin iptali veya giriş kesintisi oturumu hata durumuna almalı');
  assert.equal(granted.stopped, 1, 'Kesinti yerel ses modunu da temizlemeli');
  await controller.start();
  await controller.stop();
  assert.equal(granted.stopped, 2, 'Oturum temizliği adaptörü durdurmalı');
  assert.equal(granted.listener, null, 'Temizlik PCM dinleyicisini bırakmalı');

  const failingStop = new FakeAdapter('granted');
  failingStop.stop = () => { throw new Error('native stop failed'); };
  let stopError = '';
  const failingController = new ListeningSessionController(failingStop, calibration, (state) => { stopError = state.errorMessage ?? ''; });
  await failingController.start();
  await failingController.stop();
  assert.ok(stopError.includes('Mikrofon güvenli biçimde kapatılamadı'), 'Native stop hatası reddedilen Promise yerine güvenli Türkçe durum üretmeli');
}

void controllerTests().then(() => console.log('Listening engine tests passed.'));
