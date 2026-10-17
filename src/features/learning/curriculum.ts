import { validateExercise } from '@/features/practice/engine/validation';
import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { chordTransitions } from './transitions';
import { createChordExercise, createNoteExercise, createTransitionExercise } from './exerciseFactory';
import { phase13LessonExercises } from '@/features/content/phase13Exercises';
import type { LearningPath, Lesson, LessonInteraction } from './types';

const steps = (subject: string, chordId?: string, note: { string: number; fret: number } = { string: 1, fret: 0 }) => [
  { id: 'inspect', title: 'İncele', instruction: `${subject} konumunu 3D gitarda döndürerek incele.`, interaction: 'inspect' as LessonInteraction, chordId, note },
  { id: 'listen', title: 'Dinle', instruction: 'Örneği dinle; açık, perdeli ve susturulan telleri ayırt et.', interaction: 'listen' as LessonInteraction, chordId, note },
  { id: 'practice', title: 'Yavaş Çalış', instruction: 'Tempo seviyeni seç, TAB oynatma çizgisini izle ve gerektiğinde tekrar et.', interaction: 'practice' as LessonInteraction, chordId, note },
  { id: 'self-check', title: 'Kendini Değerlendir', instruction: 'Bu adım yalnızca kendi beyanına dayalıdır; çalım doğruluğu ölçülmez.', interaction: 'self-check' as LessonInteraction, chordId, note },
];

const lesson = (value: Omit<Lesson, 'steps'> & { subject: string; note?: { string: number; fret: number } }): Lesson => ({ ...value, steps: steps(value.subject, value.chordId, value.note) });
const transitionExercise = (id: string) => createTransitionExercise(chordTransitions.find((item) => item.id === id)!);

export const lessons: Lesson[] = [
  lesson({ id: 'guitar-anatomy', pathId: 'fundamentals', title: 'Gitarın Anatomisi', description: 'Gövde, sap, eşik, köprü ve klavyeyi gerçek 3D model üzerinde tanı.', objectives: ['Temel parçaları adlandır', 'Sap ve gövde yönünü ayırt et'], durationMinutes: 6, subject: 'gitar anatomisi', exercise: createNoteExercise('anatomy-tour', 'Klavye Turu', [[6, 0], [1, 0]]) }),
  lesson({ id: 'standard-tuning', pathId: 'fundamentals', title: 'Standart Akort ve Tel Numaraları', description: '1. telin ince Mi, 6. telin kalın Mi olduğunu öğren.', objectives: ['1–6 tel yönünü bil', 'E A D G B E akordunu tanı'], durationMinutes: 7, subject: 'standart akort', exercise: createNoteExercise('open-strings', 'Açık Teller', [[6, 0], [5, 0], [4, 0], [3, 0], [2, 0], [1, 0]]) }),
  lesson({ id: 'first-fretboard-notes', pathId: 'fundamentals', title: 'İlk Klavye Notaları', description: 'Açık telleri ve ilk üç perdedeki temel sesleri bul.', objectives: ['Perde yönünü tanı', 'İlk notaları haritada bul'], durationMinutes: 8, subject: 'ilk klavye notaları', note: { string: 1, fret: 3 }, exercise: createNoteExercise('first-notes', 'İlk Notalar', [[1, 0], [1, 1], [1, 3], [2, 0], [2, 1], [2, 3]]) }),
  lesson({ id: 'em-chord', pathId: 'beginner-chords', title: 'E Minör Akoru', description: 'İki parmakla ilk tam akorunu kur.', objectives: ['Em şeklini kur', 'Altı teli temiz tınlat'], durationMinutes: 7, chordId: 'em', subject: 'E Minör', exercise: createChordExercise('em-practice', 'E Minör Vuruşları', 'em') }),
  lesson({ id: 'em-am-transition', pathId: 'beginner-chords', title: 'Em → Am Geçişi', description: 'Sabit parmak varsaymadan tüm şekli kontrollü taşı.', objectives: ['Em ve Am şeklini kur', 'Yanlış sabit parmak kullanma'], durationMinutes: 8, chordId: 'em', transitionId: 'em-am', subject: 'Em ve Am geçişi', exercise: transitionExercise('em-am') }),
  lesson({ id: 'am-c-chords', pathId: 'beginner-chords', title: 'A Minör ve C Majör', description: 'Ortak 1. ve 2. parmakları kullanarak iki akoru bağla.', objectives: ['Am ve C şekillerini kur', 'İki sabit parmağı koru'], durationMinutes: 9, chordId: 'am', transitionId: 'am-c', subject: 'A Minör ve C Majör', exercise: transitionExercise('am-c') }),
  lesson({ id: 'c-g-transition', pathId: 'beginner-chords', title: 'C → G Geçişi', description: 'Ortak sabit parmak olmadan geniş şekle geç.', objectives: ['C ve G şeklini kur', 'Elini tek hareketle taşı'], durationMinutes: 9, chordId: 'c', transitionId: 'c-g', subject: 'C ve G geçişi', exercise: transitionExercise('c-g') }),
  lesson({ id: 'g-d-chords', pathId: 'beginner-chords', title: 'G ve D Majör', description: 'İki temel açık akor arasında kontrollü geçiş yap.', objectives: ['G ve D şeklini tanı', 'Sabit parmak olmadığını bil'], durationMinutes: 10, chordId: 'g', transitionId: 'g-d', subject: 'G ve D Majör', exercise: transitionExercise('g-d') }),
  lesson({ id: 'metronome-bpm', pathId: 'rhythm', title: 'Metronom ve BPM', description: 'Vuruşları düzenli bir müzikal saate bağla.', objectives: ['BPM kavramını açıkla', 'Dörtlük vuruşları say'], durationMinutes: 7, subject: 'metronom ve BPM', exercise: createChordExercise('pulse-em', 'Em Dörtlükler', 'em', 60) }),
  lesson({ id: 'quarters-eighths', pathId: 'rhythm', title: 'Dörtlük ve Sekizlikler', description: 'Bir vuruşu iki eşit parçaya böl.', objectives: ['1 ve 2 ve diye say', 'Vuruşları TAB ile izle'], durationMinutes: 8, subject: 'dörtlük ve sekizlik ritim', exercise: createNoteExercise('eighths', 'Sekizlik Akışı', [[1, 0], [1, 0], [2, 0], [2, 0], [3, 0], [3, 0], [2, 0], [2, 0]], 60) }),
  lesson({ id: 'four-four-strum', pathId: 'rhythm', title: 'Basit 4/4 Ritim', description: 'Dört vuruşluk özgün aşağı–yukarı kalıbı uygula.', objectives: ['Dört vuruş say', 'Döngü içinde sabit kal'], durationMinutes: 9, chordId: 'em', subject: '4/4 ritim kalıbı', exercise: createChordExercise('four-four', '4/4 Em Kalıbı', 'em', 72) }),
  lesson({ id: 'single-string-melody', pathId: 'melodies', title: 'Tek Telde Melodi', description: 'İnce Mi telinde özgün kısa bir ezgi çal.', objectives: ['Açık, 2. ve 3. perdeyi bul', 'Yavaş tempoda zamanla'], durationMinutes: 8, subject: 'tek tel melodisi', exercise: createNoteExercise('single-melody', 'Tek Tel Ezgisi', [[1, 0], [1, 2], [1, 3], [1, 2], [1, 0], [1, 3]]) }),
  lesson({ id: 'multi-string-melody', pathId: 'melodies', title: 'Teller Arası Melodi', description: 'İlk iki tel arasında kontrollü geçiş yap.', objectives: ['Tel değişimini izle', 'Notaları eşit sürdür'], durationMinutes: 9, subject: 'çok telli melodi', exercise: createNoteExercise('multi-melody', 'İki Tel Ezgisi', [[2, 0], [2, 1], [1, 0], [1, 2], [2, 3], [1, 0]]) }),
  lesson({ id: 'guided-tab', pathId: 'melodies', title: 'Rehberli TAB ve Tempo', description: 'TAB üzerinde dokunarak ara ve tempoyu kademeli yükselt.', objectives: ['Altı TAB çizgisini oku', '50–100% tempo basamaklarını kullan'], durationMinutes: 10, subject: 'rehberli TAB', exercise: createNoteExercise('guided-tab-run', 'TAB Rotası', [[3, 0], [3, 2], [2, 0], [2, 1], [1, 0], [1, 3]], 80) }),
  lesson({ id: 'em-pentatonic', pathId: 'intermediate', title: 'E Minör Pentatonik', description: 'Açık konumda özgün yükselen ve inen kalıp.', objectives: ['Beş sesli yapıyı tanı', 'İki yönde eşit çal'], durationMinutes: 11, subject: 'E Minör pentatonik', exercise: createNoteExercise('em-pentatonic-run', 'Pentatonik Kalıp', [[6, 0], [6, 3], [5, 0], [5, 2], [4, 0], [4, 2], [5, 2], [5, 0], [6, 3], [6, 0]], 65) }),
  lesson({ id: 'fingerstyle-intro', pathId: 'intermediate', title: 'Basit Fingerstyle', description: 'Başparmak ve üç parmakla özgün arpej kalıbı.', objectives: ['Bas ve tiz telleri ayır', 'Döngüyü sakin sürdür'], durationMinutes: 10, chordId: 'am', subject: 'fingerstyle kalıbı', exercise: createNoteExercise('fingerstyle-pattern', 'Am Arpej', [[5, 0], [3, 2], [2, 1], [1, 0], [2, 1], [3, 2]], 60) }),
  lesson({ id: 'legato-coordination', pathId: 'intermediate', title: 'Hammer-on, Pull-off ve Koordinasyon', description: 'Bağlı çalım hareketlerini önce yavaş, sonra kontrollü çalış.', objectives: ['Hammer-on hareketini tanı', 'Pull-off hareketini tanı', 'İki eli eşleştir'], durationMinutes: 12, subject: 'legato koordinasyonu', exercise: createNoteExercise('legato-pattern', 'Legato Hazırlığı', [[1, 0], [1, 2], [1, 0], [2, 0], [2, 1], [2, 0]], 55) }),
  lesson({ id: 'posture-and-pick', pathId: 'fundamentals', title: 'Rahat Tutuş ve Pena', description: 'Gereksiz kasılmadan oturuşu, gitar açısını ve pena yönünü hazırla.', objectives: ['Rahat başlangıç duruşu kur', 'Açık tellerde pena yönünü izle'], durationMinutes: 7, subject: 'tutuş ve pena', exercise: phase13LessonExercises['posture-pick'] }),
  lesson({ id: 'clean-fretting-pressure', pathId: 'fundamentals', title: 'Temiz Perde Basıncı', description: 'Perde demirinin hemen arkasında yalnız gereken basıncı kullan.', objectives: ['Cızırtı ve boğuk sesi ayırt et', 'Basıncı kontrollü bırak'], durationMinutes: 8, subject: 'perde basıncı', note: { string: 2, fret: 1 }, exercise: phase13LessonExercises['fretting-pressure'] }),
  lesson({ id: 'chromatic-finger-walk', pathId: 'fundamentals', title: 'Kromatik Parmak Yürüyüşü', description: '1–2–3–4 sırasıyla parmak bağımsızlığı ve konum farkındalığı geliştir.', objectives: ['Dört parmağı sırayla kullan', 'Parmakları klavyeye yakın tut'], durationMinutes: 10, subject: 'kromatik parmak yürüyüşü', note: { string: 3, fret: 4 }, exercise: phase13LessonExercises['chromatic-walk'] }),
  lesson({ id: 'a-major-chord', pathId: 'beginner-chords', title: 'A Majör Akoru', description: 'İkinci perdedeki üç parmağı sıkışmadan yerleştir.', objectives: ['A şeklini kur', '6. teli sustur'], durationMinutes: 8, chordId: 'a', subject: 'A Majör', exercise: phase13LessonExercises['a-chord-control'] }),
  lesson({ id: 'd-a-transition', pathId: 'beginner-chords', title: 'D → A Geçişi', description: 'Üç parmaklı şekiller arasında elini küçük ve birlikte hareket ettir.', objectives: ['D ve A başlangıç tellerini koru', 'Şekli tek hareketle taşı'], durationMinutes: 9, chordId: 'd', subject: 'D ve A geçişi', exercise: phase13LessonExercises['d-a-transition'] }),
  lesson({ id: 'e-a-transition', pathId: 'beginner-chords', title: 'E → A Geçişi', description: 'Majör şekiller arasında bilek açısını kontrollü değiştir.', objectives: ['E ve A şekillerini temiz kur', 'Basıncı geçiş anında bırak'], durationMinutes: 9, chordId: 'e', subject: 'E ve A geçişi', exercise: phase13LessonExercises['e-a-transition'] }),
  lesson({ id: 'd-minor-chord', pathId: 'beginner-chords', title: 'D Minör Akoru', description: 'Üç tiz telde parmak kavisini ve doğru başlangıç telini çalış.', objectives: ['Dm şeklini kur', '4. telden kontrollü vur'], durationMinutes: 9, chordId: 'dm', subject: 'D Minör', exercise: phase13LessonExercises['dm-chord-control'] }),
  lesson({ id: 'rests-and-accents', pathId: 'rhythm', title: 'Boşluklar ve Vurgular', description: 'Çalmadığın anları da sayarak güçlü ve hafif vuruşları ayır.', objectives: ['Boşlukta iç sayımı sürdür', 'Birinci vuruşu kontrollü vurgula'], durationMinutes: 9, subject: 'boşluk ve vurgu', exercise: phase13LessonExercises['rests-accents'] }),
  lesson({ id: 'eighth-coordinate', pathId: 'rhythm', title: 'Sekizlik Tel Koordinasyonu', description: 'Sekizlik alt bölümde bas teller arasında düzenli hareket et.', objectives: ['Sekizlikleri eşit böl', 'Tel değişiminde nabzı koru'], durationMinutes: 10, subject: 'sekizlik koordinasyonu', exercise: phase13LessonExercises['eighth-coordinate'] }),
  lesson({ id: 'sixteenth-note-intro', pathId: 'rhythm', title: 'Onaltılığa İlk Adım', description: 'Bir vuruşu dört kısa ve eşit parçaya böl.', objectives: ['Dört alt bölümü say', 'Kısa notaları gevşek çal'], durationMinutes: 11, subject: 'onaltılık hazırlığı', exercise: phase13LessonExercises['sixteenth-prep'] }),
  lesson({ id: 'bass-treble-coordination', pathId: 'melodies', title: 'Bas–Tiz Koordinasyonu', description: 'Bas nota ile üst tel cevabını sırayla birleştir.', objectives: ['Bas ve tiz görevlerini ayır', 'Tel atlamasında zamanı koru'], durationMinutes: 10, subject: 'bas ve tiz koordinasyonu', exercise: phase13LessonExercises['bass-treble'] }),
  lesson({ id: 'c-major-scale', pathId: 'intermediate', title: 'Do Majör Gamı', description: 'Birinci pozisyonda Do majör seslerini çıkıp inerek öğren.', objectives: ['Do majör ses sırasını izle', 'İniş ve çıkışı eşit sürdür'], durationMinutes: 12, subject: 'Do majör gamı', exercise: phase13LessonExercises['c-major-scale-full'] }),
  lesson({ id: 'a-minor-scale', pathId: 'intermediate', title: 'La Doğal Minör Gamı', description: 'La minör seslerini açık pozisyonda iki yönde bağla.', objectives: ['Doğal minör diziyi tanı', 'Tel geçişlerini dengeli yap'], durationMinutes: 12, subject: 'La doğal minör gamı', exercise: phase13LessonExercises['a-minor-scale-full'] }),
  lesson({ id: 'alternate-picking', pathId: 'intermediate', title: 'Alternatif Pena', description: 'Aşağı ve yukarı pena yönlerini her notada sırayla değiştir.', objectives: ['Pena yönünü sırayla değiştir', 'Tel geçişinde küçük hareket kullan'], durationMinutes: 11, subject: 'alternatif pena', exercise: phase13LessonExercises['alternate-picking'] }),
  lesson({ id: 'triad-arpeggio', pathId: 'intermediate', title: 'Üç Sesli Arpej', description: 'Do majör akor seslerini ayrı notalar olarak duy ve bağla.', objectives: ['Kök, üçlü ve beşliyi ayrı duy', 'Arpeji iki yönde sürdür'], durationMinutes: 11, subject: 'üç sesli arpej', exercise: phase13LessonExercises['triad-arpeggio'] }),
  lesson({ id: 'combined-performance', pathId: 'intermediate', title: 'Birleşik Performans Çalışması', description: 'Akor geçişi, iki vuruşluk süre ve düzenli nabzı tek akışta birleştir.', objectives: ['Sekiz akorlu formu takip et', 'Geçişlerde tempoyu koru', 'Tamamlamayı dürüstçe öz bildir'], durationMinutes: 14, chordId: 'c', subject: 'birleşik performans', exercise: phase13LessonExercises['combined-performance'] }),
];

export const learningPaths: LearningPath[] = [
  { id: 'fundamentals', order: 1, title: 'Gitar Temelleri', description: 'Enstrümanı, rahat tutuşu, akordu, perde basıncını ve ilk notaları öğren.', lessonIds: ['guitar-anatomy', 'posture-and-pick', 'standard-tuning', 'clean-fretting-pressure', 'first-fretboard-notes', 'chromatic-finger-walk'] },
  { id: 'beginner-chords', order: 2, title: 'Başlangıç Akorları', description: 'Temel majör/minör açık akorları ve giderek genişleyen geçişleri kur.', lessonIds: ['em-chord', 'em-am-transition', 'am-c-chords', 'c-g-transition', 'g-d-chords', 'a-major-chord', 'd-a-transition', 'e-a-transition', 'd-minor-chord'] },
  { id: 'rhythm', order: 3, title: 'Ritim ve Zamanlama', description: 'Metronom, alt bölümler, boşluk, vurgu ve 4/4 kalıpları çalış.', lessonIds: ['metronome-bpm', 'quarters-eighths', 'four-four-strum', 'rests-and-accents', 'eighth-coordinate', 'sixteenth-note-intro'] },
  { id: 'melodies', order: 4, title: 'Başlangıç Melodileri', description: 'TAB ile tek/çok telli melodiler ve bas–tiz koordinasyonu çal.', lessonIds: ['single-string-melody', 'multi-string-melody', 'guided-tab', 'bass-treble-coordination'] },
  { id: 'intermediate', order: 5, title: 'Erken Orta Seviye', description: 'Gam, pentatonik, arpej, alternatif pena, fingerstyle ve birleşik performans geliştir.', lessonIds: ['em-pentatonic', 'c-major-scale', 'a-minor-scale', 'alternate-picking', 'fingerstyle-intro', 'triad-arpeggio', 'legato-coordination', 'combined-performance'] },
];

export const lessonPrerequisites: Record<string, string[]> = {
  'guitar-anatomy': [],
  'standard-tuning': ['guitar-anatomy'],
  'first-fretboard-notes': ['standard-tuning'],
  'em-chord': ['standard-tuning'],
  'em-am-transition': ['em-chord'],
  'am-c-chords': ['em-am-transition'],
  'c-g-transition': ['am-c-chords'],
  'g-d-chords': ['c-g-transition'],
  'metronome-bpm': ['standard-tuning'],
  'quarters-eighths': ['metronome-bpm'],
  'four-four-strum': ['quarters-eighths', 'em-chord'],
  'single-string-melody': ['first-fretboard-notes'],
  'multi-string-melody': ['single-string-melody'],
  'guided-tab': ['multi-string-melody'],
  'em-pentatonic': ['guided-tab'],
  'fingerstyle-intro': ['am-c-chords', 'guided-tab'],
  'legato-coordination': ['em-pentatonic'],
  'posture-and-pick': ['guitar-anatomy'],
  'clean-fretting-pressure': ['standard-tuning'],
  'chromatic-finger-walk': ['clean-fretting-pressure', 'first-fretboard-notes'],
  'a-major-chord': ['g-d-chords'],
  'd-a-transition': ['a-major-chord'],
  'e-a-transition': ['d-a-transition'],
  'd-minor-chord': ['e-a-transition'],
  'rests-and-accents': ['four-four-strum'],
  'eighth-coordinate': ['rests-and-accents'],
  'sixteenth-note-intro': ['eighth-coordinate'],
  'bass-treble-coordination': ['guided-tab'],
  'c-major-scale': ['em-pentatonic'],
  'a-minor-scale': ['c-major-scale'],
  'alternate-picking': ['a-minor-scale'],
  'triad-arpeggio': ['fingerstyle-intro', 'c-major-scale'],
  'combined-performance': ['legato-coordination', 'triad-arpeggio', 'sixteenth-note-intro', 'd-minor-chord'],
};

export function getLesson(id?: string) { return lessons.find((item) => item.id === id) ?? lessons[0]; }
export function getPath(id?: string) { return learningPaths.find((item) => item.id === id) ?? learningPaths[0]; }
export function validateCurriculum() {
  const ids = new Set(lessons.map((item) => item.id));
  if (ids.size !== lessons.length || learningPaths.length < 5 || lessons.length < 30) throw new Error('Müfredat kimlikleri veya minimum kapsam geçersiz.');
  for (const path of learningPaths) for (const id of path.lessonIds) if (!ids.has(id)) throw new Error(`${path.id}: bilinmeyen ders ${id}`);
  for (const item of lessons) {
    if (item.steps.length < 3 || !item.steps.some((step) => step.interaction === 'practice')) throw new Error(`${item.id}: etkileşimli adım eksik.`);
    if (!(item.id in lessonPrerequisites) || lessonPrerequisites[item.id].some((id) => !ids.has(id) || id === item.id)) throw new Error(`${item.id}: ön koşul ilişkisi geçersiz.`);
    validateExercise(item.exercise, guitarCalibrations[item.exercise.guitar]);
  }
  return true;
}

validateCurriculum();
