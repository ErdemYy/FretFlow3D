import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { chordEvents, createNoteExercise } from '@/features/learning/exerciseFactory';
import { chords, getChord } from '@/features/learning/chords';
import { lessons } from '@/features/learning/curriculum';
import { validateExercise } from '@/features/practice/engine/validation';
import { SYNTH_MIDI_MAX, SYNTH_MIDI_MIN } from '@/features/practice/audio/sampleBankModel';
import type { PracticeExercise } from '@/features/practice/types';
import type { CatalogFilters, CatalogItem, StrumEvent } from './types';
import { hasChronologicalEvents, staggerStrumNotes } from './performance';
import { phase13CatalogItems } from '@/features/content/phase13Exercises';
import { recognizableSongItems } from './recognizableSongs';
import { FRETFLOW_ORIGINAL_RIGHTS, getPublicationIssues, isPlayableCatalogItem } from './rights';

const beat = (bpm: number) => 60000 / bpm;

function strumExercise(id: string, title: string, guitar: PracticeExercise['guitar'], bpm: number, sequence: { chord: string; direction: 'aşağı' | 'yukarı' }[]): { exercise: PracticeExercise; strums: StrumEvent[] } {
  const beatMs = beat(bpm);
  const strums = sequence.map((item, index) => ({ startMs: Math.round(index * beatMs), direction: item.direction, chordId: item.chord }));
  const notes = strums.flatMap((strum, strumIndex) => {
    const events = chordEvents(getChord(strum.chordId), strum.startMs, `${id}-${strumIndex}`, Math.round(beatMs * 0.8));
    return staggerStrumNotes(events, strum.direction, strum.startMs).map((event, noteIndex) => ({ ...event, velocity: Math.max(0.56, 0.9 - noteIndex * 0.045) }));
  });
  return { exercise: { id, title, subtitle: 'Aşağı/yukarı vuruş · eşzamanlı akor altyapısı', bpm, guitar, durationMs: Math.ceil(sequence.length * beatMs + 500), notes }, strums };
}

function arpeggio(id: string, title: string, guitar: PracticeExercise['guitar'], bpm: number, pattern: [number, number][]) {
  const base = createNoteExercise(id, title, pattern, bpm);
  return { ...base, guitar, subtitle: 'Arpej · tellere dengeli geçiş' };
}

function scale(id: string, title: string, guitar: PracticeExercise['guitar'], bpm: number, positions: [number, number][]) {
  const base = createNoteExercise(id, title, positions, bpm);
  return { ...base, guitar, subtitle: 'Gam · alternatif pena ve temiz geçiş' };
}

const gece = strumExercise('catalog-gece-rotasi', 'Gece Rotası', 'Akustik', 92, [
  { chord: 'am', direction: 'aşağı' }, { chord: 'am', direction: 'yukarı' }, { chord: 'c', direction: 'aşağı' }, { chord: 'c', direction: 'yukarı' },
  { chord: 'g', direction: 'aşağı' }, { chord: 'g', direction: 'yukarı' }, { chord: 'e', direction: 'aşağı' }, { chord: 'e', direction: 'yukarı' },
]);
const gunbatimi = strumExercise('catalog-gunbatimi', 'Günbatımı Döngüsü', 'Akustik', 84, [
  { chord: 'c', direction: 'aşağı' }, { chord: 'g', direction: 'aşağı' }, { chord: 'am', direction: 'yukarı' }, { chord: 'e', direction: 'aşağı' },
  { chord: 'c', direction: 'aşağı' }, { chord: 'g', direction: 'yukarı' }, { chord: 'am', direction: 'aşağı' }, { chord: 'e', direction: 'yukarı' },
]);

const legacyCatalogItems: CatalogItem[] = ([
  { id: 'gece-rotasi', title: 'Gece Rotası', collection: 'Özgün FretFlow çalışması', description: 'Dört açık akorla düzenli aşağı/yukarı vuruş pratiği.', difficulty: 'Başlangıç', compatibleGuitars: ['Akustik', 'Elektro'], bpm: 92, durationMs: gece.exercise.durationMs, musicalKey: 'La minör', category: 'Şarkı', tags: ['Akorlar', 'Ritim', 'Vuruş'], accent: 'gold', suggestedSpeed: 0.6, lessonId: 'four-four-strum', chordIds: ['am', 'c', 'g', 'e'], strums: gece.strums, exercise: gece.exercise },
  { id: 'mavi-saat', title: 'Mavi Saat Arpeji', collection: 'Özgün FretFlow çalışması', description: 'İki tel arasında kontrollü elektro arpej çizgisi.', difficulty: 'Orta', compatibleGuitars: ['Elektro', 'Akustik'], bpm: 108, durationMs: 0, musicalKey: 'Mi minör', category: 'Melodi', tags: ['TAB', 'Arpej', 'Alternatif pena'], accent: 'cyan', suggestedSpeed: 0.5, exercise: arpeggio('catalog-mavi-saat', 'Mavi Saat Arpeji', 'Elektro', 108, [[6, 0], [5, 2], [4, 2], [3, 0], [2, 0], [1, 0], [2, 3], [1, 3]]) },
  { id: 'sessiz-yol', title: 'Sessiz Yol', collection: 'Özgün FretFlow çalışması', description: 'Açık teller üzerinde nefes alan başlangıç melodisi.', difficulty: 'Başlangıç', compatibleGuitars: ['Akustik', 'Elektro'], bpm: 72, durationMs: 0, musicalKey: 'Do majör', category: 'Melodi', tags: ['Tek nota', 'Legato'], accent: 'violet', suggestedSpeed: 0.75, exercise: arpeggio('catalog-sessiz-yol', 'Sessiz Yol', 'Akustik', 72, [[2, 1], [2, 3], [1, 0], [1, 1], [1, 3], [1, 1], [1, 0]]) },
  { id: 'gunbatimi', title: 'Günbatımı Döngüsü', collection: 'Özgün FretFlow çalışması', description: 'Akor değişimi ve ters vuruş dengesi için kısa bir döngü.', difficulty: 'Orta', compatibleGuitars: ['Akustik'], bpm: 84, durationMs: gunbatimi.exercise.durationMs, musicalKey: 'Do majör', category: 'Akor', tags: ['Akorlar', 'Ters vuruş'], accent: 'gold', suggestedSpeed: 0.5, chordIds: ['c', 'g', 'am', 'e'], strums: gunbatimi.strums, exercise: gunbatimi.exercise },
  { id: 'do-major-yolu', title: 'Do Majör Yolu', collection: 'Gam Atölyesi', description: 'Birinci pozisyonda çıkan ve geri dönen Do majör dizisi.', difficulty: 'Başlangıç', compatibleGuitars: ['Akustik', 'Elektro'], bpm: 76, durationMs: 0, musicalKey: 'Do majör', category: 'Gam', tags: ['Gam', 'Alternatif pena'], accent: 'violet', suggestedSpeed: 0.5, exercise: scale('catalog-do-major-yolu', 'Do Majör Yolu', 'Akustik', 76, [[5, 3], [4, 0], [4, 2], [4, 3], [3, 0], [3, 2], [2, 0], [2, 1], [2, 0], [3, 2], [3, 0], [4, 3], [4, 2], [4, 0], [5, 3]]) },
  { id: 'la-minor-adimlari', title: 'La Minör Adımları', collection: 'Gam Atölyesi', description: 'Açık pozisyonda La doğal minör iniş ve çıkışı.', difficulty: 'Orta', compatibleGuitars: ['Elektro', 'Akustik'], bpm: 96, durationMs: 0, musicalKey: 'La minör', category: 'Gam', tags: ['Gam', 'Senkron'], accent: 'cyan', suggestedSpeed: 0.6, exercise: scale('catalog-la-minor-adimlari', 'La Minör Adımları', 'Elektro', 96, [[5, 0], [5, 2], [5, 3], [4, 0], [4, 2], [4, 3], [3, 0], [3, 2], [2, 0]]) },
  { id: 'sekizlik-motor', title: 'Sekizlik Motor', collection: 'Ritim Laboratuvarı', description: 'Sabit sekizlik vuruş ve vurgu kontrolü.', difficulty: 'Başlangıç', compatibleGuitars: ['Elektro'], bpm: 112, durationMs: 0, musicalKey: 'Mi minör', category: 'Ritim', tags: ['Sekizlik', 'Metronom'], accent: 'cyan', suggestedSpeed: 0.5, exercise: scale('catalog-sekizlik-motor', 'Sekizlik Motor', 'Elektro', 112, [[6, 0], [6, 0], [6, 3], [6, 0], [5, 2], [6, 0], [6, 3], [5, 2]]) },
  { id: 'ilk-on-dakika', title: 'İlk 10 Dakika', collection: 'Yapılandırılmış Program', description: 'Isınma, iki tel koordinasyonu ve kısa melodi akışı.', difficulty: 'Başlangıç', compatibleGuitars: ['Akustik', 'Elektro'], bpm: 80, durationMs: 0, musicalKey: 'Mi minör', category: 'Program', tags: ['Isınma', 'Koordinasyon'], accent: 'violet', suggestedSpeed: 0.5, lessonId: 'first-fretboard-notes', exercise: arpeggio('catalog-ilk-on-dakika', 'İlk 10 Dakika', 'Akustik', 80, [[6, 0], [5, 0], [4, 0], [3, 0], [2, 0], [1, 0], [1, 2], [1, 3], [1, 2], [1, 0]]) },
] as const).map((item) => ({ ...item, compatibleGuitars: [...item.compatibleGuitars], tags: [...item.tags], chordIds: 'chordIds' in item ? [...item.chordIds] : undefined, composer: 'FretFlow 3D', durationMs: item.exercise.durationMs, publicationState: 'published' as const, availableContent: ['metadata', 'tab', 'timeline', 'sample-playback'] as CatalogItem['availableContent'], rights: FRETFLOW_ORIGINAL_RIGHTS }) as CatalogItem);

export const catalogItems: CatalogItem[] = [...recognizableSongItems, ...legacyCatalogItems, ...phase13CatalogItems].filter(isPlayableCatalogItem);

const normalize = (value: string) => value.toLocaleLowerCase('tr-TR').normalize('NFKD').replace(/[\u0300-\u036f]/g, '');

export function validateCatalog(items: CatalogItem[] = catalogItems) {
  const ids = new Set<string>();
  const exerciseIds = new Set<string>();
  const lessonIds = new Set(lessons.map((lesson) => lesson.id));
  const chordIds = new Set(chords.map((chord) => chord.id));
  const validDifficulties = new Set(['Başlangıç', 'Orta', 'İleri']);
  const validSpeeds = new Set([0.5, 0.6, 0.75, 0.9, 1]);
  for (const item of items) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id) || ids.has(item.id)) throw new Error(`${item.id || 'boş'}: katalog kimliği sabit ve benzersiz bir slug olmalı.`);
    if (exerciseIds.has(item.exercise.id)) throw new Error(`${item.exercise.id}: egzersiz kimliği benzersiz olmalı.`);
    ids.add(item.id); exerciseIds.add(item.exercise.id);
    if (!item.title || !item.description || !item.musicalKey || !item.tags.length || !item.compatibleGuitars.length) throw new Error(`${item.id}: zorunlu katalog alanı eksik.`);
    const publicationIssues = getPublicationIssues(item); if (publicationIssues.length) throw new Error(`${item.id}: ${publicationIssues.join(', ')}.`);
    if (!validDifficulties.has(item.difficulty) || item.bpm < 40 || item.bpm > 220 || !validSpeeds.has(item.suggestedSpeed)) throw new Error(`${item.id}: zorluk, BPM veya önerilen hız geçersiz.`);
    if (item.durationMs !== item.exercise.durationMs || item.bpm !== item.exercise.bpm) throw new Error(`${item.id}: katalog ve egzersiz zaman bilgisi eşleşmiyor.`);
    if (!item.compatibleGuitars.includes(item.exercise.guitar)) throw new Error(`${item.id}: egzersiz gitarı uyumluluk listesinde değil.`);
    if (!hasChronologicalEvents(item.exercise.notes)) throw new Error(`${item.id}: nota olayları kronolojik değil.`);
    if (item.exercise.notes.some((note) => note.midi < SYNTH_MIDI_MIN || note.midi > SYNTH_MIDI_MAX)) throw new Error(`${item.id}: çevrimdışı ses bankasının dışında nota var.`);
    if (item.lessonId && !lessonIds.has(item.lessonId)) throw new Error(`${item.id}: bilinmeyen ders bağlantısı ${item.lessonId}.`);
    if (item.chordIds?.some((id) => !chordIds.has(id))) throw new Error(`${item.id}: bilinmeyen akor bağlantısı.`);
    if (item.strums?.some((strum) => strum.startMs < 0 || strum.startMs >= item.durationMs || !item.chordIds?.includes(strum.chordId))) throw new Error(`${item.id}: vuruş metadata'sı egzersizle eşleşmiyor.`);
    validateExercise(item.exercise, guitarCalibrations[item.exercise.guitar]);
  }
  return true;
}

export function filterCatalog(items: CatalogItem[], filters: CatalogFilters) {
  const query = normalize(filters.query?.trim() ?? '');
  const favoriteSet = filters.favoriteIds ? new Set(filters.favoriteIds) : null;
  return items.filter((item) => (!query || normalize([item.title, item.composer, item.collection, item.category, item.musicalKey, ...item.tags].join(' ')).includes(query))
    && (!filters.difficulty || item.difficulty === filters.difficulty)
    && (!filters.guitar || item.compatibleGuitars.includes(filters.guitar))
    && (!filters.category || item.category === filters.category)
    && (!favoriteSet || favoriteSet.has(item.id)));
}

export const catalogById = new Map(catalogItems.map((item) => [item.id, item]));
export const catalogExerciseById = new Map(catalogItems.map((item) => [item.exercise.id, item.exercise]));
validateCatalog();
