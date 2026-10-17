import { isRunningInExpoGo } from 'expo';
import { capabilityPolicy } from './capabilityPolicy';

export const runtimeCapabilities = capabilityPolicy(isRunningInExpoGo());
