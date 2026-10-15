import { getChord } from './chords';

export interface ChordTransition {
  id: string;
  fromId: string;
  toId: string;
  bpm: number;
  repetitions: number;
  anchorFingers: number[];
  guidance: string[];
}

export function findAnchorFingers(fromId: string, toId: string) {
  const from = getChord(fromId); const to = getChord(toId);
  return from.strings.flatMap((source) => {
    if (!source.finger || source.fret === null) return [];
    return to.strings.some((target) => target.string === source.string && target.fret === source.fret && target.finger === source.finger) ? [source.finger] : [];
  });
}

const make = (fromId: string, toId: string, guidance: string[]): ChordTransition => ({
  id: `${fromId}-${toId}`, fromId, toId, bpm: 60, repetitions: 4, anchorFingers: findAnchorFingers(fromId, toId), guidance,
});

export const chordTransitions = [
  make('em', 'am', ['Tüm parmakları birlikte gevşet.', 'El şeklini küçültüp 1. parmağı ekle.']),
  make('am', 'c', ['1. ve 2. parmakları yerinde sabit tut.', 'Yalnız 3. parmağı 3. tel 2. perdeden 5. tel 3. perdeye taşı.']),
  make('c', 'g', ['Ortak sabit parmak yok; elini tek bir birim gibi taşı.', 'Önce bas tellerini, sonra 1. teli yerleştir.']),
  make('g', 'd', ['Ortak sabit parmak yok; önce tüm basıncı bırak.', 'D şeklini küçük bir üçgen olarak kur.']),
];

export function getTransition(id: string) { return chordTransitions.find((item) => item.id === id); }
