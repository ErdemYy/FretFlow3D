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
  symbol: string;
  name: string;
  turkishName: string;
  family: 'Majör' | 'Minör' | "7'li";
  difficulty: Difficulty;
  notes: string[];
  strings: ChordString[];
  instructions: string[];
  mistakes: string[];
  tips: string[];
}

export interface ChordString {
  string: 1 | 2 | 3 | 4 | 5 | 6;
  fret: number | null;
  finger: 0 | 1 | 2 | 3 | 4;
}
