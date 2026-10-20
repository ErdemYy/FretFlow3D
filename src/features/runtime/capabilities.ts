import { isRunningInExpoGo } from 'expo';
import { Platform } from 'react-native';
import { capabilityPolicy } from './capabilityPolicy';

export const runtimeCapabilities = capabilityPolicy(isRunningInExpoGo(), Platform.OS === 'web' ? 'web' : 'native');
