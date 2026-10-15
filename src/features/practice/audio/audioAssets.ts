import type { GuitarType } from '@/types';

export const noteAudioSources: Record<GuitarType, Record<number, number>> = {
  Akustik: {
    40: require('../../../../assets/audio/practice/acoustic-40.wav'),
    43: require('../../../../assets/audio/practice/acoustic-43.wav'),
    45: require('../../../../assets/audio/practice/acoustic-45.wav'),
    47: require('../../../../assets/audio/practice/acoustic-47.wav'),
    48: require('../../../../assets/audio/practice/acoustic-48.wav'),
    50: require('../../../../assets/audio/practice/acoustic-50.wav'),
    52: require('../../../../assets/audio/practice/acoustic-52.wav'),
    55: require('../../../../assets/audio/practice/acoustic-55.wav'),
    56: require('../../../../assets/audio/practice/acoustic-56.wav'),
    57: require('../../../../assets/audio/practice/acoustic-57.wav'),
    59: require('../../../../assets/audio/practice/acoustic-59.wav'),
    60: require('../../../../assets/audio/practice/acoustic-60.wav'),
    61: require('../../../../assets/audio/practice/acoustic-61.wav'),
    62: require('../../../../assets/audio/practice/acoustic-62.wav'),
    64: require('../../../../assets/audio/practice/acoustic-64.wav'),
    65: require('../../../../assets/audio/practice/acoustic-65.wav'),
    66: require('../../../../assets/audio/practice/acoustic-66.wav'),
    67: require('../../../../assets/audio/practice/acoustic-67.wav'),
  },
  Elektro: {
    40: require('../../../../assets/audio/practice/electric-40.wav'),
    43: require('../../../../assets/audio/practice/electric-43.wav'),
    45: require('../../../../assets/audio/practice/electric-45.wav'),
    47: require('../../../../assets/audio/practice/electric-47.wav'),
    48: require('../../../../assets/audio/practice/electric-48.wav'),
    50: require('../../../../assets/audio/practice/electric-50.wav'),
    52: require('../../../../assets/audio/practice/electric-52.wav'),
    55: require('../../../../assets/audio/practice/electric-55.wav'),
    56: require('../../../../assets/audio/practice/electric-56.wav'),
    57: require('../../../../assets/audio/practice/electric-57.wav'),
    59: require('../../../../assets/audio/practice/electric-59.wav'),
    60: require('../../../../assets/audio/practice/electric-60.wav'),
    61: require('../../../../assets/audio/practice/electric-61.wav'),
    62: require('../../../../assets/audio/practice/electric-62.wav'),
    64: require('../../../../assets/audio/practice/electric-64.wav'),
    65: require('../../../../assets/audio/practice/electric-65.wav'),
    66: require('../../../../assets/audio/practice/electric-66.wav'),
    67: require('../../../../assets/audio/practice/electric-67.wav'),
  },
};

export const metronomeSources = {
  high: require('../../../../assets/audio/practice/metronome-high.wav'),
  low: require('../../../../assets/audio/practice/metronome-low.wav'),
};
