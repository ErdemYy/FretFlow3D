/* eslint-disable react-hooks/immutability */
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { createAudioPlayer, setAudioModeAsync, setIsAudioActiveAsync, type AudioPlayer } from 'expo-audio';
import type { GuitarType } from '@/types';
import { metronomeSources } from './audioAssets';
import { PlayerPool } from './PlayerPool';
import { gainDbToLinear, resolveGuitarSample, sampleBank } from './sampleBank';

export function usePracticeAudio(profile: GuitarType, volume: number) {
  const notePlayers = useRef<PlayerPool<AudioPlayer> | null>(null);
  const clickPlayers = useRef<{ high: AudioPlayer; low: AudioPlayer } | null>(null);
  const volumeRef = useRef(volume);
  const generation = useRef(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  useEffect(() => { volumeRef.current = volume; }, [volume]);

  useEffect(() => {
    const currentGeneration = ++generation.current;
    void setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false, interruptionMode: 'mixWithOthers' }).catch(() => setErrorMessage('Ses sistemi hazırlanamadı. Cihaz ses ayarlarını kontrol edip yeniden deneyebilirsin.'));
    const sources = [...new Map(sampleBank.filter((sample) => sample.guitar === profile && sample.productionEligible).map((sample) => [sample.assetId, sample.source])).entries()];
    notePlayers.current = new PlayerPool(sources.map(([key, source]) => ({ key, create: () => createAudioPlayer(source), voices: 2 })), { maximumActiveVoices: 12, minimumRetriggerMs: 28 });
    clickPlayers.current = { high: createAudioPlayer(metronomeSources.high), low: createAudioPlayer(metronomeSources.low) };
    return () => {
      if (generation.current === currentGeneration) generation.current += 1;
      notePlayers.current?.dispose();
      clickPlayers.current?.high.remove(); clickPlayers.current?.low.remove();
      notePlayers.current = null; clickPlayers.current = null;
    };
  }, [profile]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') notePlayers.current?.resetActivity();
      void setIsAudioActiveAsync(state === 'active').catch(() => setErrorMessage('Ses oturumu geri yüklenemedi. Oynatmayı yeniden başlatabilirsin.'));
    });
    return () => subscription.remove();
  }, []);

  const playNote = useCallback((midi: number, velocity: number) => {
    const sample = resolveGuitarSample(profile, midi, velocity);
    if (!sample) { setErrorMessage('Bu nota için kullanılabilir gitar sesi bulunamadı. Görsel ve TAB akışı güvenle devam ediyor.'); return; }
    const now = performance.now(); const holdMs = Math.min(sample.naturalDurationMs, sample.attackMs + sample.sustainMs + sample.releaseMs) / sample.playbackRate;
    const player = notePlayers.current?.acquire(sample.assetId, now, holdMs, `${profile}-${midi}`); if (!player) return;
    setErrorMessage(null);
    const currentGeneration = generation.current;
    player.shouldCorrectPitch = false;
    player.playbackRate = sample.playbackRate;
    player.volume = Math.min(1, Math.max(0, volumeRef.current * velocity * gainDbToLinear(sample.gainDb)));
    void player.seekTo(0).then(() => { if (generation.current === currentGeneration) player.play(); }).catch((error: unknown) => { console.warn('Nota sesi oynatılamadı.', error); setErrorMessage('Gitar sesi oynatılamadı. Görsel ve TAB akışı güvenle devam ediyor.'); });
  }, [profile]);

  const playMetronome = useCallback((accent: boolean) => {
    const player = accent ? clickPlayers.current?.high : clickPlayers.current?.low; if (!player) return;
    setErrorMessage(null);
    const currentGeneration = generation.current;
    player.volume = volumeRef.current * 0.58; void player.seekTo(0).then(() => { if (generation.current === currentGeneration) player.play(); }).catch((error: unknown) => { console.warn('Metronom sesi oynatılamadı.', error); setErrorMessage('Metronom sesi oynatılamadı. Zaman çizgisi durdurulmadı.'); });
  }, []);

  return { playNote, playMetronome, errorMessage };
}
