/* eslint-disable react-hooks/immutability */
import { useCallback, useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import { createAudioPlayer, setAudioModeAsync, setIsAudioActiveAsync, type AudioPlayer } from 'expo-audio';
import type { GuitarType } from '@/types';
import { metronomeSources, noteAudioSources } from './audioAssets';

interface PlayerSlot { player: AudioPlayer; busyUntil: number }

export function usePracticeAudio(profile: GuitarType, volume: number) {
  const notePlayers = useRef(new Map<number, PlayerSlot[]>());
  const clickPlayers = useRef<{ high: AudioPlayer; low: AudioPlayer } | null>(null);
  const volumeRef = useRef(volume);
  const generation = useRef(0);
  useEffect(() => { volumeRef.current = volume; }, [volume]);

  useEffect(() => {
    const currentGeneration = ++generation.current;
    void setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false, interruptionMode: 'mixWithOthers' });
    const bank = noteAudioSources[profile];
    notePlayers.current = new Map(Object.entries(bank).map(([midi, source]) => [Number(midi), [0, 1].map(() => ({ player: createAudioPlayer(source), busyUntil: 0 }))]));
    clickPlayers.current = { high: createAudioPlayer(metronomeSources.high), low: createAudioPlayer(metronomeSources.low) };
    return () => {
      if (generation.current === currentGeneration) generation.current += 1;
      notePlayers.current.forEach((slots) => slots.forEach(({ player }) => player.remove()));
      clickPlayers.current?.high.remove(); clickPlayers.current?.low.remove();
      notePlayers.current.clear(); clickPlayers.current = null;
    };
  }, [profile]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => { void setIsAudioActiveAsync(state === 'active'); });
    return () => subscription.remove();
  }, []);

  const playNote = useCallback((midi: number, velocity: number) => {
    const slots = notePlayers.current.get(midi); if (!slots?.length) return;
    const now = performance.now(); const slot = slots.find((candidate) => candidate.busyUntil <= now) ?? slots[0];
    const currentGeneration = generation.current;
    slot.busyUntil = now + 180; slot.player.volume = Math.min(1, Math.max(0, volumeRef.current * velocity));
    void slot.player.seekTo(0).then(() => { if (generation.current === currentGeneration) slot.player.play(); }).catch((error: unknown) => console.warn('Nota sesi oynatılamadı.', error));
  }, []);

  const playMetronome = useCallback((accent: boolean) => {
    const player = accent ? clickPlayers.current?.high : clickPlayers.current?.low; if (!player) return;
    const currentGeneration = generation.current;
    player.volume = volumeRef.current * 0.58; void player.seekTo(0).then(() => { if (generation.current === currentGeneration) player.play(); }).catch((error: unknown) => console.warn('Metronom sesi oynatılamadı.', error));
  }, []);

  return { playNote, playMetronome };
}
