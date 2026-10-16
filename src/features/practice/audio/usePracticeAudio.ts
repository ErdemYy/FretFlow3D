/* eslint-disable react-hooks/immutability */
import { useCallback, useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import { createAudioPlayer, setAudioModeAsync, setIsAudioActiveAsync, type AudioPlayer } from 'expo-audio';
import type { GuitarType } from '@/types';
import { metronomeSources } from './audioAssets';
import { PlayerPool } from './PlayerPool';
import { resolveGuitarSample, sampleBank } from './sampleBank';

export function usePracticeAudio(profile: GuitarType, volume: number) {
  const notePlayers = useRef<PlayerPool<AudioPlayer> | null>(null);
  const clickPlayers = useRef<{ high: AudioPlayer; low: AudioPlayer } | null>(null);
  const volumeRef = useRef(volume);
  const generation = useRef(0);
  useEffect(() => { volumeRef.current = volume; }, [volume]);

  useEffect(() => {
    const currentGeneration = ++generation.current;
    void setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false, interruptionMode: 'mixWithOthers' });
    const sources = [...new Set(sampleBank.filter((sample) => sample.guitar === profile).map((sample) => sample.source))];
    notePlayers.current = new PlayerPool(sources.map((source) => ({ key: String(source), create: () => createAudioPlayer(source), voices: 2 })));
    clickPlayers.current = { high: createAudioPlayer(metronomeSources.high), low: createAudioPlayer(metronomeSources.low) };
    return () => {
      if (generation.current === currentGeneration) generation.current += 1;
      notePlayers.current?.dispose();
      clickPlayers.current?.high.remove(); clickPlayers.current?.low.remove();
      notePlayers.current = null; clickPlayers.current = null;
    };
  }, [profile]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => { void setIsAudioActiveAsync(state === 'active'); });
    return () => subscription.remove();
  }, []);

  const playNote = useCallback((midi: number, velocity: number) => {
    const sample = resolveGuitarSample(profile, midi, velocity); if (!sample) return;
    const now = performance.now(); const player = notePlayers.current?.acquire(String(sample.source), now, Math.max(120, sample.attackMs + sample.releaseMs)); if (!player) return;
    const currentGeneration = generation.current;
    player.volume = Math.min(1, Math.max(0, volumeRef.current * velocity));
    void player.seekTo(0).then(() => { if (generation.current === currentGeneration) player.play(); }).catch((error: unknown) => console.warn('Nota sesi oynatılamadı.', error));
  }, [profile]);

  const playMetronome = useCallback((accent: boolean) => {
    const player = accent ? clickPlayers.current?.high : clickPlayers.current?.low; if (!player) return;
    const currentGeneration = generation.current;
    player.volume = volumeRef.current * 0.58; void player.seekTo(0).then(() => { if (generation.current === currentGeneration) player.play(); }).catch((error: unknown) => console.warn('Metronom sesi oynatılamadı.', error));
  }, []);

  return { playNote, playMetronome };
}
