import { createExerciseFromPositions, type PositionEvent } from '@/features/content/authoring';
import type { CatalogItem } from './types';

type ScoreEvent = readonly [pitch: 'G4' | 'A4' | 'B4' | 'C5' | 'D5', beats: number];
const positions = { G4: [3, 0], A4: [3, 2], B4: [2, 0], C5: [2, 1], D5: [2, 3] } as const;
const score: ScoreEvent[] = [
  ['B4',1],['B4',1],['C5',1],['D5',1], ['D5',1],['C5',1],['B4',1],['A4',1], ['G4',1],['G4',1],['A4',1],['B4',1],['B4',1.5],['A4',.5],['A4',2],
  ['B4',1],['B4',1],['C5',1],['D5',1], ['D5',1],['C5',1],['B4',1],['A4',1], ['G4',1],['G4',1],['A4',1],['B4',1],['A4',1.5],['G4',.5],['G4',2],
  ['A4',1],['A4',1],['B4',1],['G4',1], ['A4',1],['B4',.5],['C5',.5],['B4',1],['G4',1], ['A4',1],['B4',.5],['C5',.5],['B4',1],['A4',1], ['G4',1],['A4',1],['D5',2],
  ['B4',1],['B4',1],['C5',1],['D5',1], ['D5',1],['C5',1],['B4',1],['A4',1], ['G4',1],['G4',1],['A4',1],['B4',1],['A4',1.5],['G4',.5],['G4',2],
];

let beatCursor = 0;
const events: PositionEvent[] = score.map(([pitch, durationBeats]) => {
  const [string, fret] = positions[pitch];
  const event = { string, fret, beats: beatCursor, durationBeats: Math.max(.28, durationBeats * .86), velocity: beatCursor % 4 === 0 ? .9 : .78 };
  beatCursor += durationBeats;
  return event;
});

const odeToJoyExercise = createExerciseFromPositions({
  id: 'song-ode-to-joy-beginner', title: 'Neşeye Övgü', subtitle: 'Beethoven · başlangıç melodisi · özgün FretFlow TAB', bpm: 100, guitar: 'Akustik', events,
});

export const recognizableSongItems: CatalogItem[] = [{
  id: 'ode-to-joy-beginner', title: 'Neşeye Övgü (Ode to Joy)', composer: 'Ludwig van Beethoven', collection: 'Tanınabilir Klasikler',
  description: '9. Senfoni temasının Sol majörde, iki tel üzerinde çalınan özgün başlangıç düzenlemesi.', difficulty: 'Başlangıç', compatibleGuitars: ['Akustik', 'Elektro'],
  bpm: odeToJoyExercise.bpm, durationMs: odeToJoyExercise.durationMs, musicalKey: 'Sol majör', category: 'Şarkı', tags: ['Klasik', 'Melodi', 'İki tel', 'Kamu malı'], accent: 'gold', suggestedSpeed: .5, featured: true,
  publicationState: 'published', availableContent: ['metadata', 'tab', 'timeline', 'sample-playback'],
  rights: {
    composition: { status: 'public-domain', owner: 'Public domain — Ludwig van Beethoven (1770–1827)', licenseReference: 'Türkiye Law No. 5846 Articles 26–27; US Copyright Office pre-1931 rule; UK life+70 rule; Mutopia 2009/08/05-528', territories: ['Türkiye', 'United States', 'European Union', 'United Kingdom'], expiresAt: null, sourceUrl: 'https://www.ibiblio.org/mutopia/cgibin/piece-info.cgi?id=528', attribution: 'Ludwig van Beethoven — Ode to Joy' },
    arrangement: { status: 'original', owner: 'FretFlow 3D', licenseReference: 'Original educational single-note guitar arrangement, 2026-10-22', territories: ['Worldwide'], expiresAt: null, attribution: 'FretFlow 3D educational arrangement' },
    recording: { status: 'pending', owner: 'No recording bundled', licenseReference: 'not-included', territories: [], expiresAt: null },
    reviewedAt: '2026-10-22', notes: 'Source score is marked Public Domain by Mutopia. No source scan, lyrics, third-party arrangement, recording, or artwork is bundled.',
  },
  exercise: odeToJoyExercise,
}];
