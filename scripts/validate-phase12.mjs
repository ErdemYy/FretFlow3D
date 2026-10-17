import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../src/app/onboarding.tsx', import.meta.url), 'utf8');
for (const forbidden of ['requestRecordingPermissionsAsync', 'requestPermission', 'useAudioStream', 'Recording']) {
  if (source.includes(forbidden)) throw new Error(`Onboarding izin/ham ses API'si içermemeli: ${forbidden}`);
}
for (const required of ['İzin şimdi istenmez', 'kaydedilmez', 'Atla', 'Geri']) {
  if (!source.includes(required)) throw new Error(`Onboarding zorunlu ürün metni eksik: ${required}`);
}
const settingsSource = readFileSync(new URL('../src/app/(tabs)/settings.tsx', import.meta.url), 'utf8');
for (const required of ["Alert.alert('Öğrenme verilerini temizle?'", "style: 'destructive'", 'clearLearningData']) {
  if (!settingsSource.includes(required)) throw new Error(`Veri temizleme onay sınırı eksik: ${required}`);
}
const practiceSource = readFileSync(new URL('../src/app/(tabs)/practice.tsx', import.meta.url), 'utf8');
if (!practiceSource.includes('<PracticeContent key={initialExerciseId}')) throw new Error('Route egzersizi değiştiğinde pratik oturumu yenilenmeli.');
console.log('Phase 12 onboarding source privacy boundary passed.');
