import { lessonPrerequisites, lessons } from './curriculum';

const lessonIds = new Set(lessons.map((lesson) => lesson.id));

export interface LessonAccess {
  allowed: boolean;
  missingPrerequisiteIds: string[];
}

export function getLessonAccess(lessonId: string, completedLessons: readonly string[]): LessonAccess {
  if (!lessonIds.has(lessonId)) return { allowed: false, missingPrerequisiteIds: [] };
  if (completedLessons.includes(lessonId)) return { allowed: true, missingPrerequisiteIds: [] };
  const completed = new Set(completedLessons);
  const missingPrerequisiteIds = (lessonPrerequisites[lessonId] ?? []).filter((id) => !completed.has(id));
  return { allowed: missingPrerequisiteIds.length === 0, missingPrerequisiteIds };
}

export function addCompletedLesson(lessonId: string, completedLessons: string[]): string[] {
  if (!getLessonAccess(lessonId, completedLessons).allowed || completedLessons.includes(lessonId)) return completedLessons;
  return [...completedLessons, lessonId];
}
