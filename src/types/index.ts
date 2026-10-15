export type Difficulty = 'Başlangıç' | 'Orta' | 'İleri';
export type GuitarType = 'Akustik' | 'Elektro';

export interface Song {
  id: string;
  title: string;
  collection: string;
  difficulty: Difficulty;
  bpm: number;
  duration: string;
  tags: string[];
  guitar: GuitarType;
  accent: 'violet' | 'cyan' | 'gold';
}

export interface Chord {
  id: string;
  name: string;
  family: 'Majör' | 'Minör' | "7'li";
  fingers: number[];
  muted?: number[];
}
