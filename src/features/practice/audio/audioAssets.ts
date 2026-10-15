import type { GuitarType } from '@/types';

export const noteAudioSources: Record<GuitarType, Record<number, number>> = {
  Akustik: {
    59: require('../../../../assets/audio/practice/acoustic-59.wav'),
    61: require('../../../../assets/audio/practice/acoustic-61.wav'),
    64: require('../../../../assets/audio/practice/acoustic-64.wav'),
    66: require('../../../../assets/audio/practice/acoustic-66.wav'),
    67: require('../../../../assets/audio/practice/acoustic-67.wav'),
  },
  Elektro: {
    59: require('../../../../assets/audio/practice/electric-59.wav'),
    61: require('../../../../assets/audio/practice/electric-61.wav'),
    64: require('../../../../assets/audio/practice/electric-64.wav'),
    66: require('../../../../assets/audio/practice/electric-66.wav'),
    67: require('../../../../assets/audio/practice/electric-67.wav'),
  },
};

export const metronomeSources = {
  high: require('../../../../assets/audio/practice/metronome-high.wav'),
  low: require('../../../../assets/audio/practice/metronome-low.wav'),
};
