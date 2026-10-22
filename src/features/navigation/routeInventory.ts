export interface RouteAuditEntry {
  route: string;
  title: string;
  audience: 'production' | 'development';
  primaryAction: string;
  destination: string;
  states: ('loading' | 'populated' | 'empty' | 'error' | 'offline' | 'invalid-route')[];
}

export const routeInventory: RouteAuditEntry[] = [
  { route: '/', title: 'Ana Sayfa', audience: 'production', primaryAction: 'Önerilen dersi aç', destination: '/lesson?id=:lessonId', states: ['loading', 'populated', 'error'] },
  { route: '/onboarding', title: 'Onboarding', audience: 'production', primaryAction: 'FretFlow’u Keşfet', destination: '/', states: ['loading', 'populated'] },
  { route: '/songs', title: 'Şarkılar & Çalışmalar', audience: 'production', primaryAction: 'İçerik detayını aç', destination: '/song-detail?id=:catalogId', states: ['loading', 'populated', 'empty', 'offline'] },
  { route: '/song-detail', title: 'Şarkı Detayı', audience: 'production', primaryAction: 'Pratiği başlat', destination: '/practice?exerciseId=:exerciseId', states: ['populated', 'invalid-route'] },
  { route: '/practice', title: 'Pratik', audience: 'production', primaryAction: 'Oynat / duraklat', destination: 'PracticeTimeline', states: ['loading', 'populated', 'error', 'invalid-route'] },
  { route: '/studio', title: 'Stüdyo', audience: 'production', primaryAction: 'Nota hedefi seç', destination: 'GuitarViewport', states: ['loading', 'populated', 'error'] },
  { route: '/chords', title: 'Akorlar', audience: 'production', primaryAction: 'Akoru dinle', destination: 'local-sample-playback', states: ['loading', 'populated', 'empty', 'error'] },
  { route: '/lesson', title: 'Ders Oyuncusu', audience: 'production', primaryAction: 'Sonraki adım / dersi tamamla', destination: '/practice?exerciseId=:exerciseId', states: ['populated', 'error', 'invalid-route'] },
  { route: '/profile', title: 'İlerleme ve Profil', audience: 'production', primaryAction: 'Önerilen dersi aç', destination: '/lesson?id=:lessonId', states: ['loading', 'populated', 'empty', 'error'] },
  { route: '/settings', title: 'Ayarlar ve Yedekleme', audience: 'production', primaryAction: 'Tercihi değiştir / yedekle', destination: 'persisted-settings', states: ['populated', 'error'] },
  { route: '/+not-found', title: 'Bulunamayan Sayfa', audience: 'production', primaryAction: 'Ana sayfaya dön', destination: '/', states: ['invalid-route'] },
  { route: '/performance-lab', title: 'Performance Lab', audience: 'development', primaryAction: 'Aday modeli incele', destination: 'development-only', states: ['loading', 'populated', 'error'] },
];
