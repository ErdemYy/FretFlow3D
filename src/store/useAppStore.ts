import { create } from 'zustand';
import type { GuitarType } from '@/types';
import type { GraphicsQuality } from '@/features/guitar3d/types';

interface AppState {
  guitarType: GuitarType;
  selectedChordId: string;
  leftHanded: boolean;
  graphicsQuality: GraphicsQuality;
  audioVolume: number;
  metronome: boolean;
  notifications: boolean;
  favorites: string[];
  setGuitarType: (guitarType: GuitarType) => void;
  selectChord: (id: string) => void;
  toggleLeftHanded: () => void;
  cycleGraphicsQuality: () => void;
  cycleAudioVolume: () => void;
  toggleMetronome: () => void;
  toggleNotifications: () => void;
  toggleFavorite: (id: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  guitarType: 'Akustik',
  selectedChordId: 'c',
  leftHanded: false,
  graphicsQuality: 'Yüksek',
  audioVolume: 0.7,
  metronome: true,
  notifications: true,
  favorites: ['c', 'am'],
  setGuitarType: (guitarType) => set({ guitarType }),
  selectChord: (selectedChordId) => set({ selectedChordId }),
  toggleLeftHanded: () => set((state) => ({ leftHanded: !state.leftHanded })),
  cycleGraphicsQuality: () => set((state) => ({ graphicsQuality: state.graphicsQuality === 'Yüksek' ? 'Orta' : state.graphicsQuality === 'Orta' ? 'Düşük' : 'Yüksek' })),
  cycleAudioVolume: () => set((state) => ({ audioVolume: state.audioVolume >= 1 ? 0 : Math.round((state.audioVolume + 0.25) * 100) / 100 })),
  toggleMetronome: () => set((state) => ({ metronome: !state.metronome })),
  toggleNotifications: () => set((state) => ({ notifications: !state.notifications })),
  toggleFavorite: (id) => set((state) => ({ favorites: state.favorites.includes(id) ? state.favorites.filter((item) => item !== id) : [...state.favorites, id] })),
}));
