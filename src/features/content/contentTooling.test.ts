import { catalogItems } from '@/features/catalog/catalog';
import { chords } from '@/features/learning/chords';
import { learningPaths, lessonPrerequisites, lessons } from '@/features/learning/curriculum';
import { practiceExercises } from '@/features/practice/exercises';
import { createCatalogMetadata, createExerciseFromPositions, createRhythmExercise, createStructuredLesson } from './authoring';
import { collectExerciseIssues, findDependencyCycles, validateContentBundle } from './validation';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
  throws(fn: () => unknown, message = 'Hata bekleniyordu') { try { fn(); } catch { return; } throw new Error(message); },
};

const exercises = [...practiceExercises, ...catalogItems.map((item) => item.exercise), ...lessons.map((lesson) => lesson.exercise)];
assert.equal(validateContentBundle({ exercises, catalog: catalogItems, lessons, learningPaths, prerequisites: lessonPrerequisites, chords }).length, 0, 'Mevcut içerik paketi temiz olmalı');

const melody = createExerciseFromPositions({ id: 'test-original-melody', title: 'Test Melodisi', subtitle: 'Özgün', bpm: 80, guitar: 'Akustik', events: [{ string: 2, fret: 1 }, { string: 1, fret: 0 }, { string: 1, fret: 3 }] });
assert.equal(melody.notes[0].midi, 60); assert.equal(collectExerciseIssues(melody).length, 0);
const rhythm = createRhythmExercise({ id: 'test-chord-rhythm', title: 'Akor Ritmi', subtitle: 'Özgün', bpm: 60, guitar: 'Akustik', chordIds: ['em', 'am'] });
assert.ok(rhythm.notes.length >= 10, 'Ritim aracı gerçek akor NoteEvent dizisi üretmeli');
const lesson = createStructuredLesson({ id: 'test-structured-lesson', pathId: 'melodies', title: 'Test Dersi', description: 'Özgün', objectives: ['Temiz geçiş'], durationMinutes: 5, exercise: melody });
assert.ok(lesson.steps.some((step) => step.interaction === 'practice'));
const metadata = createCatalogMetadata({ id: 'test-catalog-item', title: 'Test', description: 'Özgün', exercise: melody, category: 'Melodi', tags: ['TAB'], musicalKey: 'Do majör' });
assert.equal(metadata.durationMs, melody.durationMs);

const invalid = { ...melody, durationMs: 500, notes: [
  { ...melody.notes[0], id: 'same', string: 7, fret: 99, midi: 200, startMs: -1 },
  { ...melody.notes[1], id: 'same', string: 1, fret: 2, midi: 10, startMs: 0, durationMs: 700 },
] };
const invalidIssues = collectExerciseIssues(invalid);
for (const code of ['duplicate-id', 'invalid-midi', 'invalid-position', 'invalid-timing', 'tuning-mismatch'] as const) assert.ok(invalidIssues.some((issue) => issue.code === code), `${code} raporlanmalı`);
assert.ok(findDependencyCycles({ a: ['b'], b: ['c'], c: ['a'] }).some((cycle) => cycle.join(' → ') === 'a → b → c → a'));
assert.equal(findDependencyCycles({ a: [], b: ['a'] }).length, 0);
assert.throws(() => createExerciseFromPositions({ id: 'bad-fret', title: 'Bad', subtitle: 'Bad', bpm: 80, guitar: 'Akustik', events: [{ string: 1, fret: 99 }] }), 'Geçersiz perde sessizce düzeltilmemeli');

console.log('Phase 10 content authoring and musical validation tests passed.');
