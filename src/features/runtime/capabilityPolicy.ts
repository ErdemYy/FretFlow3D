export interface RuntimeCapabilities {
  expoGoPreview: boolean;
  fullThreeRenderer: boolean;
  rendererType: 'expo-go-preview' | 'native-development-or-production' | 'web-preview';
  rendererImplementation: 'static-preview' | 'r3f-expo-gl' | 'r3f-webgl';
  audioPlayback: boolean;
  livePcmInput: boolean;
  progressFiles: boolean;
}

export function capabilityPolicy(expoGoPreview: boolean, platform: 'native' | 'web' = 'native'): RuntimeCapabilities {
  return {
    expoGoPreview,
    // Keep the R3F/native module graph out of Expo Go's route initialization.
    // Production and development builds still use the complete renderer.
    fullThreeRenderer: !expoGoPreview,
    rendererType: expoGoPreview ? 'expo-go-preview' : platform === 'web' ? 'web-preview' : 'native-development-or-production',
    rendererImplementation: expoGoPreview ? 'static-preview' : platform === 'web' ? 'r3f-webgl' : 'r3f-expo-gl',
    audioPlayback: true,
    livePcmInput: true,
    progressFiles: true,
  };
}
