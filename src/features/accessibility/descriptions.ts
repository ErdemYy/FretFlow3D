import type { SelectedNote } from '@/features/guitar3d/types';
import type { Chord, GuitarType } from '@/types';

export function describeGuitarViewport(type: GuitarType, note: SelectedNote, chord?: Chord) {
  return chord ? `${type} gitar üzerinde ${chord.name} akor konumu` : `${type} gitar, tel ${note.string}, perde ${note.fret}, ${note.noteName}`;
}
