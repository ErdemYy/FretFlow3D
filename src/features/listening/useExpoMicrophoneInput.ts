import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Platform } from 'react-native';
import {
  getRecordingPermissionsAsync,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioStream,
  type AudioStreamBuffer,
} from 'expo-audio';
import type { AudioInputBuffer, MicrophoneInputAdapter, MicrophonePermissionState } from './types';

function permissionState(granted: boolean, canAskAgain: boolean): MicrophonePermissionState {
  if (granted) return 'granted';
  return canAskAgain ? 'undetermined' : 'denied';
}

export function useExpoMicrophoneInput(): MicrophoneInputAdapter {
  const listener = useRef<((buffer: AudioInputBuffer) => void) | null>(null);
  const onBuffer = useCallback((buffer: AudioStreamBuffer) => listener.current?.({ ...buffer, encoding: 'float32' }), []);
  const interruptionListener = useRef<(() => void) | null>(null);
  const wasStreaming = useRef(false);
  const { stream, isStreaming } = useAudioStream({ sampleRate: 48000, channels: 1, encoding: 'float32', onBuffer });
  useEffect(() => {
    if (wasStreaming.current && !isStreaming) interruptionListener.current?.();
    wasStreaming.current = isStreaming;
  }, [isStreaming]);

  return useMemo(() => ({
    async getPermission() {
      if (Platform.OS === 'web' || !stream) return 'unavailable';
      const result = await getRecordingPermissionsAsync();
      return permissionState(result.granted, result.canAskAgain);
    },
    async requestPermission() {
      if (Platform.OS === 'web' || !stream) return 'unavailable';
      const result = await requestRecordingPermissionsAsync();
      return permissionState(result.granted, result.canAskAgain);
    },
    async start(nextListener, onInterruption) {
      if (Platform.OS === 'web' || !stream) throw new Error('Canlı mikrofon akışı bu platformda kullanılamıyor.');
      listener.current = nextListener;
      interruptionListener.current = onInterruption ?? null;
      await setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false, allowsRecording: true, allowsBackgroundRecording: false, interruptionMode: 'mixWithOthers' });
      await stream.start();
    },
    async stop() {
      listener.current = null;
      interruptionListener.current = null;
      try { stream?.stop(); }
      finally { await setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false, allowsRecording: false, allowsBackgroundRecording: false, interruptionMode: 'mixWithOthers' }); }
    },
  }), [stream]);
}
