import { catalogItems } from '@/features/catalog/catalog';
import { chords } from '@/features/learning/chords';
import { learningPaths, lessonPrerequisites, lessons } from '@/features/learning/curriculum';
import { practiceExercises } from '@/features/practice/exercises';
import { validateExercise } from '@/features/practice/engine/validation';
import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { migrateAppState } from '@/store/progressSchema';
import { findDependencyCycles, validateContentBundle } from './validation';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

const exercises = [...practiceExercises, ...catalogItems.map((item) => item.exercise), ...lessons.map((lesson) => lesson.exercise)];
assert.equal(lessons.length, 33, 'Phase 13 sonunda 33 ders olmalı');
assert.equal(catalogItems.length, 29, 'Phase 16 sonunda 29 katalog çalışması olmalı');
assert.equal(exercises.length, 64, 'Phase 16 sonunda 64 çalışma olmalı');
assert.equal(new Set(exercises.map((item) => item.id)).size, exercises.length, 'Tüm egzersiz kimlikleri benzersiz olmalı');
assert.equal(validateContentBundle({ exercises, catalog: catalogItems, lessons, learningPaths, prerequisites: lessonPrerequisites, chords }).length, 0);
assert.equal(findDependencyCycles(lessonPrerequisites).length, 0, 'Ön koşul grafiği döngüsüz olmalı');

for (const lesson of lessons) {
  assert.ok(lesson.objectives.length >= 2, `${lesson.id}: en az iki açık hedef gerekli`);
  assert.ok(lesson.steps.some((step) => step.interaction === 'practice'), `${lesson.id}: anlamlı pratik adımı gerekli`);
  assert.ok(learningPaths.some((path) => path.id === lesson.pathId && path.lessonIds.includes(lesson.id)), `${lesson.id}: öğrenme yoluna bağlı olmalı`);
  assert.ok(validateExercise(lesson.exercise, guitarCalibrations[lesson.exercise.guitar]));
}
for (const item of catalogItems) {
  assert.ok(['original', 'public-domain', 'licensed'].includes(item.rights.composition.status), `${item.id}: yayınlanabilir beste hakkı gerekli`);
  assert.ok(['original', 'licensed'].includes(item.rights.arrangement.status), `${item.id}: yayınlanabilir düzenleme hakkı gerekli`);
  assert.ok(item.lessonId === undefined || lessons.some((lesson) => lesson.id === item.lessonId), `${item.id}: ders bağlantısı geçerli olmalı`);
}

for (const preserved of ['guitar-anatomy', 'em-chord', 'guided-tab', 'legato-coordination']) assert.ok(lessons.some((lesson) => lesson.id === preserved), `${preserved}: tarihsel ders kimliği korunmalı`);
for (const preserved of ['gece-rotasi', 'mavi-saat', 'ilk-on-dakika']) assert.ok(catalogItems.some((item) => item.id === preserved), `${preserved}: tarihsel katalog kimliği korunmalı`);
const migrated = migrateAppState({ completedLessons: ['guitar-anatomy'], startedLessons: ['em-chord'], favorites: ['gece-rotasi'], recentCatalogIds: ['mavi-saat'] });
assert.ok(migrated.completedLessons.includes('guitar-anatomy')); assert.ok(migrated.startedLessons.includes('em-chord')); assert.ok(migrated.favorites.includes('gece-rotasi')); assert.ok(migrated.recentCatalogIds.includes('mavi-saat'));

console.log('Phase 13 curriculum scope, progression, musical correctness, and compatibility tests passed.');
