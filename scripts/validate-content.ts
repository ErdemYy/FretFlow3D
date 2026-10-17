import { catalogItems } from '../src/features/catalog/catalog';
import { chords } from '../src/features/learning/chords';
import { learningPaths, lessonPrerequisites, lessons } from '../src/features/learning/curriculum';
import { practiceExercises } from '../src/features/practice/exercises';
import { assertValidContent } from '../src/features/content/validation';

const exercises = [...practiceExercises, ...catalogItems.map((item) => item.exercise), ...lessons.map((lesson) => lesson.exercise)];
assertValidContent({ exercises, catalog: catalogItems, lessons, learningPaths, prerequisites: lessonPrerequisites, chords });
console.log(`Content validation passed through Phase 13: ${catalogItems.length} catalog items, ${lessons.length} lessons, ${exercises.length} exercises.`);
