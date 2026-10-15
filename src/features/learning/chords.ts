import { midiToTurkishNoteName } from '@/features/guitar3d/fretboardMapping';
import type { Chord, ChordString } from '@/types';

export const STANDARD_TUNING_MIDI = [64, 59, 55, 50, 45, 40] as const;

const shape = (...values: [number | null, number][]): ChordString[] => values.map(([fret, finger], index) => ({
  string: (index + 1) as ChordString['string'], fret, finger: finger as ChordString['finger'],
}));

export const chords: Chord[] = [
  { id: 'c', symbol: 'C', name: 'C Majör', turkishName: 'Do Majör', family: 'Majör', difficulty: 'Başlangıç', notes: ['Do', 'Mi', 'Sol'], strings: shape([0, 0], [1, 1], [0, 0], [2, 2], [3, 3], [null, 0]), instructions: ['1. parmağı 2. tel 1. perdeye koy.', '2. ve 3. parmakları kavisli tut.', '6. teli susturup 5. telden aşağı vur.'], mistakes: ['6. telin istemeden çalması', '1. telin avuçla boğulması'], tips: ['Başparmağı sapın arkasında, orta hizada tut.'] },
  { id: 'd', symbol: 'D', name: 'D Majör', turkishName: 'Re Majör', family: 'Majör', difficulty: 'Başlangıç', notes: ['Re', 'Fa♯', 'La'], strings: shape([2, 2], [3, 3], [2, 1], [0, 0], [null, 0], [null, 0]), instructions: ['1. parmağı 3. tel 2. perdeye koy.', 'Parmak uçlarıyla küçük bir üçgen kur.', '4. telden başlayarak çal.'], mistakes: ['5. ve 6. tellerin çalması', '1. telin 3. parmak altında boğulması'], tips: ['Bileği hafifçe öne getir.'] },
  { id: 'e', symbol: 'E', name: 'E Majör', turkishName: 'Mi Majör', family: 'Majör', difficulty: 'Başlangıç', notes: ['Mi', 'Sol♯', 'Si'], strings: shape([0, 0], [0, 0], [1, 1], [2, 3], [2, 2], [0, 0]), instructions: ['1. parmağı 3. tel 1. perdeye yerleştir.', '2. ve 3. parmakları 2. perdeye diz.', 'Altı teli de açıkça tınlat.'], mistakes: ['3. telin cızırdaması', 'Parmakların perde demirinin üstüne gelmesi'], tips: ['Parmakları perde demirinin hemen arkasına bas.'] },
  { id: 'g', symbol: 'G', name: 'G Majör', turkishName: 'Sol Majör', family: 'Majör', difficulty: 'Başlangıç', notes: ['Sol', 'Si', 'Re'], strings: shape([3, 4], [0, 0], [0, 0], [0, 0], [2, 2], [3, 3]), instructions: ['2. parmağı 5. tel 2. perdeye koy.', '3. ve 4. parmaklarla dıştaki Mi tellerini bas.', 'Altı teli geniş ve kontrollü vur.'], mistakes: ['5. telin 3. parmakla boğulması', '1. telde zayıf basınç'], tips: ['Dirseği gövdene yaklaştırarak parmak açıklığını rahatlat.'] },
  { id: 'a', symbol: 'A', name: 'A Majör', turkishName: 'La Majör', family: 'Majör', difficulty: 'Başlangıç', notes: ['La', 'Do♯', 'Mi'], strings: shape([0, 0], [2, 3], [2, 2], [2, 1], [0, 0], [null, 0]), instructions: ['1–3. parmakları 2. perdede sıkı bir sıra yap.', '5. telden başlayarak çal.', 'Her teli tek tek kontrol et.'], mistakes: ['1. telin 3. parmakla boğulması', '6. telin çalması'], tips: ['Parmakları hafif çapraz dizmek alan kazandırır.'] },
  { id: 'am', symbol: 'Am', name: 'A Minör', turkishName: 'La Minör', family: 'Minör', difficulty: 'Başlangıç', notes: ['La', 'Do', 'Mi'], strings: shape([0, 0], [1, 1], [2, 3], [2, 2], [0, 0], [null, 0]), instructions: ['1. parmağı 2. tel 1. perdeye koy.', '2. ve 3. parmakları 4. ve 3. tellere yerleştir.', '5. telden başlayarak çal.'], mistakes: ['6. telin çalması', '1. telin boğuk kalması'], tips: ['C Majöre geçerken 1. parmağı yerinde tut.'] },
  { id: 'dm', symbol: 'Dm', name: 'D Minör', turkishName: 'Re Minör', family: 'Minör', difficulty: 'Başlangıç', notes: ['Re', 'Fa', 'La'], strings: shape([1, 1], [3, 3], [2, 2], [0, 0], [null, 0], [null, 0]), instructions: ['1. parmağı 1. tel 1. perdeye koy.', '2. parmak 3. telde, 3. parmak 2. telde olsun.', '4. telden başlayarak çal.'], mistakes: ['5. telin çalması', '3. parmağın 1. teli boğması'], tips: ['Parmak eklemlerini yuvarlak tut.'] },
  { id: 'em', symbol: 'Em', name: 'E Minör', turkishName: 'Mi Minör', family: 'Minör', difficulty: 'Başlangıç', notes: ['Mi', 'Sol', 'Si'], strings: shape([0, 0], [0, 0], [0, 0], [2, 3], [2, 2], [0, 0]), instructions: ['2. ve 3. parmakları 5. ve 4. tel 2. perdeye koy.', 'Kalan dört teli açık bırak.', 'Altı teli de rahatça çal.'], mistakes: ['Parmakların komşu telleri boğması', 'Gereğinden fazla el sıkmak'], tips: ['En kolay açık akorlardan biridir; temiz ses kontrolüne odaklan.'] },
  { id: 'e7', symbol: 'E7', name: 'E7', turkishName: 'Mi Yedili', family: "7'li", difficulty: 'Başlangıç', notes: ['Mi', 'Sol♯', 'Si', 'Re'], strings: shape([0, 0], [0, 0], [1, 1], [0, 0], [2, 2], [0, 0]), instructions: ['E Majör şeklinden 3. parmağı kaldır.', '3. ve 4. tellerin ayrı ayrı tınladığını kontrol et.', 'Altı teli de çal.'], mistakes: ['4. telin yanlışlıkla basılması', '3. telde zayıf basınç'], tips: ['E Majör ile dönüşümlü çalış.'] },
  { id: 'a7', symbol: 'A7', name: 'A7', turkishName: 'La Yedili', family: "7'li", difficulty: 'Başlangıç', notes: ['La', 'Do♯', 'Mi', 'Sol'], strings: shape([0, 0], [2, 3], [0, 0], [2, 1], [0, 0], [null, 0]), instructions: ['1. parmağı 4. tel 2. perdeye koy.', '3. parmağı 2. tel 2. perdeye koy.', '5. telden başlayarak çal.'], mistakes: ['3. telin boğulması', '6. telin çalması'], tips: ['İki parmak arasındaki 3. teli açık bırak.'] },
];

export function getChord(id: string) { return chords.find((chord) => chord.id === id) ?? chords[0]; }
export function getSoundingStrings(chord: Chord) { return chord.strings.filter((item) => item.fret !== null); }
export function getChordMidi(chord: Chord) { return getSoundingStrings(chord).map((item) => STANDARD_TUNING_MIDI[item.string - 1] + (item.fret ?? 0)); }
export function getChordPitchNames(chord: Chord) { return getChordMidi(chord).map(midiToTurkishNoteName); }

export function validateChord(chord: Chord) {
  if (chord.strings.length !== 6 || chord.strings.some((item, index) => item.string !== index + 1)) throw new Error(`${chord.symbol}: teller 1–6 sırasını izlemeli.`);
  for (const item of chord.strings) {
    if (item.fret === null && item.finger !== 0) throw new Error(`${chord.symbol}: susturulan telde parmak olamaz.`);
    if (item.fret === 0 && item.finger !== 0) throw new Error(`${chord.symbol}: açık telde parmak olamaz.`);
    if (item.fret !== null && item.fret > 0 && item.finger === 0) throw new Error(`${chord.symbol}: perdeli tel parmak numarası ister.`);
  }
  const allowed = new Set(chord.notes);
  const actual = new Set(getChordMidi(chord).map((midi) => midiToTurkishNoteName(midi).replace(/\d+$/u, '')));
  if ([...actual].some((note) => !allowed.has(note)) || chord.notes.some((note) => !actual.has(note))) throw new Error(`${chord.symbol}: duyulan sesler akor notalarıyla eşleşmiyor.`);
  return true;
}

chords.forEach(validateChord);
