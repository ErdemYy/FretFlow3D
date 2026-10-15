import type { Song } from '@/types';
export { chords } from '@/features/learning/chords';

export const songs: Song[] = [
  { id: 'gece-rotasi', title: 'Gece Rotası', collection: 'Neon Kıyılar', difficulty: 'Başlangıç', bpm: 92, duration: '4:08', tags: ['Akorlar', 'Ritim'], guitar: 'Akustik', accent: 'gold' },
  { id: 'mavi-saat', title: 'Mavi Saat', collection: 'Kuzey Işıkları', difficulty: 'Orta', bpm: 108, duration: '3:42', tags: ['Tab', 'Arpej'], guitar: 'Elektro', accent: 'cyan' },
  { id: 'sessiz-yol', title: 'Sessiz Yol', collection: 'Kayıp Frekanslar', difficulty: 'Başlangıç', bpm: 78, duration: '3:18', tags: ['Akorlar'], guitar: 'Akustik', accent: 'violet' },
  { id: 'voltaj', title: 'Voltaj', collection: 'Elektrik Atlası', difficulty: 'İleri', bpm: 132, duration: '5:06', tags: ['Tab', 'Solo'], guitar: 'Elektro', accent: 'cyan' },
  { id: 'gunbatimi', title: 'Günbatımı', collection: 'Sıcak Teller', difficulty: 'Orta', bpm: 96, duration: '4:27', tags: ['Ritim', 'Akorlar'], guitar: 'Akustik', accent: 'gold' },
];

export const weekPractice = [42, 74, 38, 91, 58, 46, 16];
export const weekDays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cts', 'Paz'];
