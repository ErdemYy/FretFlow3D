import type { CatalogItem } from '@/features/catalog/types';
import { createExerciseFromPositions, createRhythmExercise, type PositionEvent } from './authoring';
import { FRETFLOW_ORIGINAL_RIGHTS } from '@/features/catalog/rights';

const exercise = (id: string, title: string, subtitle: string, bpm: number, events: PositionEvent[], guitar: 'Akustik' | 'Elektro' = 'Akustik') => createExerciseFromPositions({ id, title, subtitle, bpm, guitar, events });
const positions = (values: [number, number][], durationBeats = 0.72): PositionEvent[] => values.map(([string, fret]) => ({ string, fret, durationBeats }));

export const phase13LessonExercises = {
  'posture-pick': exercise('posture-pick', 'Tutuş ve Pena Akışı', 'Açık tellerde kontrollü yön ve rahatlık', 58, positions([[6, 0], [5, 0], [4, 0], [3, 0], [2, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]])),
  'fretting-pressure': exercise('fretting-pressure', 'Temiz Perde Basıncı', 'Az basınçla temiz ses karşılaştırması', 54, positions([[2, 0], [2, 1], [2, 0], [2, 1], [3, 0], [3, 2], [3, 0], [3, 2]])),
  'chromatic-walk': exercise('chromatic-walk', '1–2–3–4 Parmak Yürüyüşü', 'İlk pozisyonda parmak bağımsızlığı', 62, positions([[3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [2, 0], [2, 1], [2, 2], [2, 3], [2, 4]])),
  'a-chord-control': createRhythmExercise({ id: 'a-chord-control', title: 'La Majör Temiz Vuruş', subtitle: 'Beş tel ve kontrollü başlangıç', bpm: 62, guitar: 'Akustik', chordIds: ['a', 'a', 'a', 'a'] }),
  'd-a-transition': createRhythmExercise({ id: 'd-a-transition', title: 'D → A Geçiş Döngüsü', subtitle: 'Küçük şekilden yatay şekle geçiş', bpm: 58, guitar: 'Akustik', chordIds: ['d', 'a', 'd', 'a', 'd', 'a'] }),
  'e-a-transition': createRhythmExercise({ id: 'e-a-transition', title: 'E → A Geçiş Döngüsü', subtitle: 'Açık majör akor koordinasyonu', bpm: 60, guitar: 'Akustik', chordIds: ['e', 'a', 'e', 'a', 'e', 'a'] }),
  'dm-chord-control': createRhythmExercise({ id: 'dm-chord-control', title: 'Re Minör Temiz Vuruş', subtitle: 'Dört tel ve parmak kavisi', bpm: 56, guitar: 'Akustik', chordIds: ['dm', 'dm', 'dm', 'dm'] }),
  'rests-accents': exercise('rests-accents', 'Boşluk ve Vurgu', 'Sessiz aralıklarla zaman duygusu', 68, [
    { string: 6, fret: 0, beats: 0, velocity: 0.92 }, { string: 6, fret: 0, beats: 1, velocity: 0.62 }, { string: 6, fret: 0, beats: 3, velocity: 0.78 }, { string: 6, fret: 3, beats: 4, velocity: 0.92 }, { string: 6, fret: 3, beats: 6, velocity: 0.68 }, { string: 5, fret: 2, beats: 7, velocity: 0.8 },
  ], 'Elektro'),
  'eighth-coordinate': exercise('eighth-coordinate', 'Sekizlik Koordinasyon', 'İki tel arasında düzenli alt bölüm', 72, positions([[6, 0], [5, 2], [6, 0], [5, 2], [4, 2], [5, 2], [4, 2], [3, 0]], 0.45), 'Elektro'),
  'sixteenth-prep': exercise('sixteenth-prep', 'Onaltılık Hazırlığı', 'Kısa ve eşit nota grupları', 60, [0, .5, 1, 1.5, 2, 2.5, 3, 3.5].map((beats, index) => ({ string: index < 4 ? 3 : 2, fret: index % 4, beats, durationBeats: .32, velocity: index % 4 === 0 ? .92 : .72 })), 'Elektro'),
  'bass-treble': exercise('bass-treble', 'Bas ve Tiz Koordinasyonu', 'Başparmak ve üst teller arasında denge', 64, positions([[6, 0], [3, 0], [2, 0], [1, 0], [5, 2], [3, 0], [2, 0], [1, 0]])),
  'c-major-scale-full': exercise('c-major-scale-full', 'Do Majör Tam Tur', 'Birinci pozisyonda çıkış ve iniş', 66, positions([[5, 3], [4, 0], [4, 2], [4, 3], [3, 0], [3, 2], [2, 0], [2, 1], [2, 0], [3, 2], [3, 0], [4, 3], [4, 2], [4, 0], [5, 3]])),
  'a-minor-scale-full': exercise('a-minor-scale-full', 'La Minör Tam Tur', 'Doğal minör ses dizisi', 68, positions([[5, 0], [5, 2], [5, 3], [4, 0], [4, 2], [4, 3], [3, 0], [3, 2], [2, 0], [3, 2], [3, 0], [4, 3], [4, 2], [4, 0], [5, 3], [5, 2], [5, 0]]), 'Elektro'),
  'alternate-picking': exercise('alternate-picking', 'Alternatif Pena Rotası', 'Her notada yön değiştiren tel geçişi', 76, positions([[4, 0], [4, 2], [3, 0], [3, 2], [2, 0], [2, 1], [1, 0], [2, 1], [2, 0], [3, 2]]), 'Elektro'),
  'triad-arpeggio': exercise('triad-arpeggio', 'Üç Sesli Arpej', 'Do majör seslerini ayrı duy', 70, positions([[5, 3], [4, 2], [3, 0], [2, 1], [1, 0], [2, 1], [3, 0], [4, 2]])),
  'combined-performance': createRhythmExercise({ id: 'combined-performance', title: 'Birleşik Performans', subtitle: 'Akor, ritim ve geçiş finali', bpm: 78, guitar: 'Akustik', chordIds: ['c', 'g', 'am', 'em', 'c', 'g', 'd', 'em'], beatsPerChord: 2 }),
} as const;

const catalogDrafts = [
  ['open-string-compass', 'Açık Tel Pusulası', 'Altı teli iki yönde tanı.', 'Program', 'Başlangıç', 62, 'Akustik', 'Mi minör', [[6,0],[5,0],[4,0],[3,0],[2,0],[1,0],[2,0],[3,0],[4,0],[5,0]], 'standard-tuning'],
  ['first-position-map', 'İlk Pozisyon Haritası', 'İlk üç perdede kontrollü rota.', 'Melodi', 'Başlangıç', 64, 'Akustik', 'Do majör', [[5,3],[4,0],[4,2],[3,0],[3,2],[2,0],[2,1],[1,0]], 'first-fretboard-notes'],
  ['finger-warmup-one', 'Parmak Isınması I', '1–2–3–4 parmak sıralaması.', 'Program', 'Başlangıç', 58, 'Elektro', 'Kromatik', [[4,0],[4,1],[4,2],[4,3],[3,0],[3,1],[3,2],[3,3]], 'chromatic-finger-walk'],
  ['finger-warmup-two', 'Parmak Isınması II', 'Ters yönde parmak kontrolü.', 'Program', 'Orta', 72, 'Elektro', 'Kromatik', [[3,3],[3,2],[3,1],[3,0],[4,3],[4,2],[4,1],[4,0]], 'alternate-picking'],
  ['two-string-question', 'İki Telli Soru', 'Soru-cevap biçimli özgün ezgi.', 'Melodi', 'Başlangıç', 70, 'Akustik', 'Mi minör', [[2,0],[2,1],[1,0],[1,3],[1,0],[2,3],[2,1],[2,0]], 'multi-string-melody'],
  ['morning-steps', 'Sabah Adımları', 'Dengeli sekizlik melodi.', 'Melodi', 'Başlangıç', 76, 'Akustik', 'Do majör', [[5,3],[4,0],[4,2],[3,0],[2,0],[2,1],[1,0],[2,1]], 'guided-tab'],
  ['electric-pulse', 'Elektrik Nabzı', 'Bas tellerde vurgu ve boşluk.', 'Ritim', 'Orta', 88, 'Elektro', 'Mi minör', [[6,0],[6,0],[6,3],[6,0],[5,2],[6,0],[5,0],[5,2]], 'rests-and-accents'],
  ['string-crossing-grid', 'Tel Geçiş Izgarası', 'Komşu teller arasında pena dengesi.', 'Program', 'Orta', 82, 'Elektro', 'Sol majör', [[4,0],[3,0],[4,2],[3,2],[2,0],[3,2],[2,3],[1,0]], 'alternate-picking'],
  ['c-major-thirds', 'Do Majör Üçlüleri', 'Gam seslerinden küçük melodik hücreler.', 'Gam', 'Orta', 74, 'Akustik', 'Do majör', [[5,3],[4,2],[4,0],[4,3],[3,2],[3,0],[2,1],[2,0]], 'c-major-scale'],
  ['a-minor-circle', 'La Minör Çemberi', 'Doğal minör içinde dönüşlü rota.', 'Gam', 'Orta', 80, 'Elektro', 'La minör', [[5,0],[4,0],[3,0],[2,1],[1,0],[2,1],[3,2],[4,2]], 'a-minor-scale'],
  ['pentatonic-answer', 'Pentatonik Cevap', 'Bas tellerde kısa çağrı-cevap.', 'Gam', 'Orta', 84, 'Elektro', 'Mi minör', [[6,0],[6,3],[5,0],[5,2],[4,0],[5,2],[5,0],[6,3]], 'em-pentatonic'],
  ['quiet-arpeggio', 'Sessiz Merdiven', 'Dört telli sakin arpej.', 'Melodi', 'Başlangıç', 60, 'Akustik', 'La minör', [[5,0],[4,2],[3,2],[2,1],[1,0],[2,1],[3,2],[4,2]], 'fingerstyle-intro'],
  ['bass-and-sky', 'Bas ve Gökyüzü', 'Bas-tiz koordinasyon döngüsü.', 'Melodi', 'Orta', 68, 'Akustik', 'Mi minör', [[6,0],[3,0],[1,0],[2,0],[5,2],[3,0],[1,3],[2,0]], 'bass-treble-coordination'],
  ['legato-lantern', 'Legato Feneri', 'Bağlı çalıma hazırlayan kısa hat.', 'Melodi', 'Orta', 66, 'Elektro', 'Mi minör', [[2,0],[2,2],[2,3],[2,2],[3,0],[3,2],[3,0],[2,0]], 'legato-coordination'],
  ['tempo-ladder', 'Tempo Merdiveni', 'Aynı hücreyi hız basamaklarında çalış.', 'Program', 'Orta', 90, 'Elektro', 'Mi minör', [[6,0],[5,2],[4,2],[3,0],[4,2],[5,2],[6,3],[6,0]], 'eighth-coordinate'],
  ['syncopation-window', 'Senkop Penceresi', 'Vurgu yerini değiştiren özgün ritim.', 'Ritim', 'Orta', 86, 'Elektro', 'La minör', [[5,0],[4,2],[5,0],[3,2],[5,3],[4,2],[3,0],[4,2]], 'sixteenth-note-intro'],
  ['three-note-colors', 'Üç Nota Rengi', 'Üç sesle ifade ve dinamik çalışma.', 'Melodi', 'Başlangıç', 64, 'Akustik', 'Sol majör', [[3,0],[2,0],[1,3],[2,0],[3,0],[2,3],[1,0],[2,0]], 'triad-arpeggio'],
  ['minor-major-bridge', 'Minör–Majör Köprüsü', 'Duygu değişimini nota hattında izle.', 'Melodi', 'Orta', 78, 'Akustik', 'Mi minör', [[6,0],[5,2],[4,2],[3,0],[2,1],[1,0],[2,0],[3,0]], 'combined-performance'],
  ['coordination-checkpoint', 'Koordinasyon Kontrol Noktası', 'Tel, perde ve zamanı birleştir.', 'Program', 'Orta', 84, 'Elektro', 'Do majör', [[5,3],[4,2],[3,0],[2,1],[1,0],[2,3],[3,2],[4,3]], 'combined-performance'],
  ['flow-finale', 'Akış Finali', 'Erken orta seviye özgün kapanış ezgisi.', 'Şarkı', 'Orta', 92, 'Elektro', 'Mi minör', [[6,0],[5,2],[4,2],[3,0],[2,0],[1,3],[2,3],[3,2],[4,0],[5,2],[6,3],[6,0]], 'combined-performance'],
] as const;

export const phase13CatalogItems: CatalogItem[] = catalogDrafts.map(([id, title, description, category, difficulty, bpm, guitar, musicalKey, pattern, lessonId], index) => {
  const built = exercise(`catalog-${id}`, title, `${category} · özgün Phase 13 çalışması`, bpm, positions(pattern.map(([string, fret]) => [string, fret] as [number, number])), guitar);
  return { id, title, composer: 'FretFlow 3D', collection: 'FretFlow Özgün Müfredat', description, difficulty, compatibleGuitars: guitar === 'Akustik' ? ['Akustik', 'Elektro'] : ['Elektro', 'Akustik'], bpm, durationMs: built.durationMs, musicalKey, category, tags: [category, 'Özgün', index < 6 ? 'Başlangıç yolu' : 'Koordinasyon'], accent: index % 3 === 0 ? 'gold' : index % 3 === 1 ? 'violet' : 'cyan', suggestedSpeed: difficulty === 'Başlangıç' ? 0.5 : 0.6, lessonId, publicationState: 'published', availableContent: ['metadata', 'tab', 'timeline', 'sample-playback'], rights: FRETFLOW_ORIGINAL_RIGHTS, exercise: built };
});
