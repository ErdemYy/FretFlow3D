import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { ListeningSessionController } from './ListeningSessionController';
import { useExpoMicrophoneInput } from './useExpoMicrophoneInput';
import type { CalibrationSettings, ListeningSessionState } from './types';

const idleState: ListeningSessionState = { status: 'idle', observation: null, onset: null, inputRms: 0, droppedBuffers: 0, errorMessage: null, onsetSequence: 0 };

export function useListeningSession(calibration: CalibrationSettings) {
  const adapter = useExpoMicrophoneInput();
  const [state, setState] = useState(idleState);
  const [controller] = useState(() => new ListeningSessionController(adapter, calibration, setState));

  useEffect(() => { controller.setCalibration(calibration); }, [calibration, controller]);
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => { if (nextState !== 'active') void controller.stop(); });
    return () => { subscription.remove(); void controller.stop(); };
  }, [controller]);

  return {
    ...state,
    start: useCallback(() => controller.start(), [controller]),
    stop: useCallback(() => controller.stop(), [controller]),
  };
}
