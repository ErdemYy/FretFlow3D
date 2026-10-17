export interface RuntimeCapabilities {
  expoGoPreview: boolean;
  fullThreeRenderer: boolean;
  audioPlayback: boolean;
  livePcmInput: boolean;
  progressFiles: boolean;
}

export function capabilityPolicy(expoGoPreview: boolean): RuntimeCapabilities {
  return {
    expoGoPreview,
    // Keep the R3F/native module graph out of Expo Go's route initialization.
    // Production and development builds still use the complete renderer.
    fullThreeRenderer: !expoGoPreview,
    audioPlayback: true,
    livePcmInput: true,
    progressFiles: true,
  };
}
