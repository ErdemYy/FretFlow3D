import { catalogItems } from '@/features/catalog/catalog';
import { chords } from '@/features/learning/chords';
import { lessons } from '@/features/learning/curriculum';
import { practiceExercises } from '@/features/practice/exercises';

export const knownLessonIds = new Set(lessons.map((lesson) => lesson.id));
export const lessonExerciseIdByLessonId = new Map(lessons.map((lesson) => [lesson.id, lesson.exercise.id]));
export const knownCatalogIds = new Set(catalogItems.map((item) => item.id));
export const knownChordIds = new Set(chords.map((chord) => chord.id));
export const knownExerciseIds = new Set([
  ...practiceExercises.map((exercise) => exercise.id),
  ...catalogItems.map((item) => item.exercise.id),
  ...lessons.map((lesson) => lesson.exercise.id),
]);
export const knownFavoriteIds = new Set([...knownChordIds, ...knownCatalogIds]);
