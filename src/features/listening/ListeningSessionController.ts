import { OnsetDetectionEngine } from './onsetDetection';
import { PcmNormalizer, calculateRms } from './pcm';
import { PitchDetectionEngine } from './pitchDetection';
import type { CalibrationSettings, ListeningSessionState, MicrophoneInputAdapter } from './types';

const initialState: ListeningSessionState = {
  status: 'idle', observation: null, onset: null, inputRms: 0, droppedBuffers: 0, errorMessage: null, onsetSequence: 0,
};

export class ListeningSessionController {
  private normalizer = new PcmNormalizer();
  private pitch = new PitchDetectionEngine();
  private onset = new OnsetDetectionEngine();
  private state = initialState;
  private running = false;
  private processing = false;

  constructor(
    private adapter: MicrophoneInputAdapter,
    private calibration: CalibrationSettings,
    private onState: (state: ListeningSessionState) => void,
  ) {}

  setCalibration(calibration: CalibrationSettings) { this.calibration = calibration; }

  async start() {
    if (this.running || this.state.status === 'requesting-permission') return;
    this.publish({ ...initialState, status: 'requesting-permission' });
    try {
      let permission = await this.adapter.getPermission();
      if (permission === 'undetermined') permission = await this.adapter.requestPermission();
      if (permission !== 'granted') {
        this.publish({ ...initialState, status: permission === 'unavailable' ? 'unavailable' : 'denied', errorMessage: permission === 'unavailable' ? 'Bu cihazda canlı mikrofon akışı kullanılamıyor.' : 'Mikrofon izni verilmedi. Özelliği Ayarlar’dan etkinleştirebilirsin.' });
        return;
      }
      this.running = true;
      this.onset.reset();
      await this.adapter.start((buffer) => this.consume(buffer), () => this.interrupted());
      this.publish({ ...initialState, status: 'listening' });
    } catch (error) {
      this.running = false;
      try { await this.adapter.stop(); } catch { /* Preserve the original start error. */ }
      this.publish({ ...initialState, status: 'error', errorMessage: error instanceof Error ? error.message : 'Mikrofon başlatılamadı.' });
    }
  }

  async stop() {
    this.running = false;
    this.processing = false;
    this.onset.reset();
    try {
      await this.adapter.stop();
      this.publish(initialState);
    } catch {
      this.publish({ ...initialState, status: 'error', errorMessage: 'Mikrofon güvenli biçimde kapatılamadı. Uygulamayı yeniden açmadan önce sistem mikrofon göstergesini kontrol et.' });
    }
  }

  private consume(buffer: Parameters<MicrophoneInputAdapter['start']>[0] extends (value: infer T) => void ? T : never) {
    if (!this.running) return;
    if (this.processing) {
      this.publish({ ...this.state, droppedBuffers: this.state.droppedBuffers + 1 });
      return;
    }
    this.processing = true;
    try {
      const mono = this.normalizer.toMono(buffer);
      const inputRms = calculateRms(mono);
      const observation = this.pitch.detect(mono, buffer.sampleRate, buffer.timestamp, this.calibration);
      const onset = this.onset.process(observation, inputRms, buffer.timestamp, this.calibration);
      this.publish({
        ...this.state,
        status: 'listening',
        observation,
        onset: onset ?? this.state.onset,
        inputRms,
        errorMessage: null,
        onsetSequence: onset ? this.state.onsetSequence + 1 : this.state.onsetSequence,
      });
    } finally {
      this.processing = false;
    }
  }

  private interrupted() {
    if (!this.running) return;
    this.running = false;
    void Promise.resolve(this.adapter.stop()).catch(() => undefined);
    this.publish({ ...initialState, status: 'error', errorMessage: 'Mikrofon akışı durdu. İzin ve giriş aygıtını kontrol edip yeniden deneyebilirsin.' });
  }

  private publish(state: ListeningSessionState) {
    this.state = state;
    this.onState(state);
  }
}
