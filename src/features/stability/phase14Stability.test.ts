import { catalogItems } from '@/features/catalog/catalog';
import { validateContentBundle } from '@/features/content/validation';
import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import { addCompletedLesson, getLessonAccess } from '@/features/learning/access';
import { chords, validateChord } from '@/features/learning/chords';
import { learningPaths, lessonPrerequisites, lessons } from '@/features/learning/curriculum';
import { practiceExercises } from '@/features/practice/exercises';
import { PracticeTimeline } from '@/features/practice/engine/PracticeTimeline';
import { getTabState } from '@/features/practice/engine/tabModel';
import { appendPracticeSession, deriveAchievements, recommendLessons, toDateKey } from '@/features/progress/learningIntelligence';
import type { PracticeSessionRecord } from '@/features/progress/types';
import { migrateAppState } from '@/store/progressSchema';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  deepEqual(actual: unknown, expected: unknown, message = `${JSON.stringify(actual)} !== ${JSON.stringify(expected)}`) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

const exercises = [...practiceExercises, ...catalogItems.map((item) => item.exercise), ...lessons.map((lesson) => lesson.exercise)];
assert.equal(lessons.length, 33); assert.equal(catalogItems.length, 28); assert.equal(exercises.length, 63);
assert.equal(validateContentBundle({ exercises, catalog: catalogItems, lessons, learningPaths, prerequisites: lessonPrerequisites, chords }).length, 0);
assert.ok(chords.every(validateChord), 'Üretim akor parmakları geçerli kalmalı');
assert.ok(lessons.every((lesson) => lesson.description.length >= 20 && lesson.objectives.length >= 2 && lesson.steps.every((step) => step.instruction.length >= 20)), 'Her ders anlamlı eğitim açıklaması taşımalı');

let completed: string[] = [];
assert.ok(getLessonAccess('guitar-anatomy', completed).allowed);
assert.ok(!getLessonAccess('standard-tuning', completed).allowed, 'Doğrudan bağlantı ön koşulu atlamamalı');
assert.equal(addCompletedLesson('standard-tuning', completed), completed, 'Kilitli ders state sınırında da tamamlanmamalı');
completed = addCompletedLesson('guitar-anatomy', completed);
assert.ok(getLessonAccess('standard-tuning', completed).allowed);
const completedAgain = addCompletedLesson('guitar-anatomy', completed);
assert.equal(completedAgain, completed, 'Aynı ders tamamlaması ikinci kez state üretmemeli');

const beforeRecommendation = recommendLessons({ completedLessons: [], startedLessons: [], learningGoals: ['temeller'], practiceSessions: [], reviewExerciseIds: [] }, 1)[0].lesson.id;
const afterRecommendation = recommendLessons({ completedLessons: [...completed], startedLessons: [], learningGoals: ['temeller'], practiceSessions: [], reviewExerciseIds: [] }, 1)[0].lesson.id;
assert.equal(beforeRecommendation, 'guitar-anatomy'); assert.ok(afterRecommendation !== beforeRecommendation, 'İlerleme bir sonraki öneriyi değiştirmeli');

for (const exercise of exercises) {
  const tab = getTabState(exercise.notes, exercise.notes[0].startMs);
  assert.ok(tab.activeIds.includes(exercise.notes[0].id), `${exercise.id}: ilk üretim notası TAB verisinde bulunmalı`);
  for (const guitar of ['Akustik', 'Elektro'] as const) for (const note of exercise.notes) {
    const mapped = mapFretboardPosition(guitarCalibrations[guitar], note.string, note.fret, false);
    assert.ok(mapped.position.every(Number.isFinite), `${exercise.id}: ${guitar} seçimi sonlu 3D konum üretmeli`);
  }
}

let now = 0;
const timeline = new PracticeTimeline(10_000, exercises[0].notes, () => now);
timeline.play(); now = 3_000; timeline.tick(); now = 5_000; timeline.tick(); timeline.pause(); now = 20_000; timeline.tick();
assert.equal(timeline.getSnapshot().activeElapsedMs, 2_000, 'Geri sayım ve duraklatılmış süre aktif çalışmaya eklenmemeli');

const session: PracticeSessionRecord = { id: 'phase14-session', exerciseId: lessons[0].exercise.id, exerciseTitle: lessons[0].exercise.title, lessonId: lessons[0].id, catalogId: null, completedAt: '2026-10-18T10:00:00.000Z', dateKey: toDateKey(new Date(2026, 9, 18)), activeSeconds: 42, speed: 0.75, sectionsCovered: ['1. tel'], chordIds: [], completed: true, requestedReview: false, source: 'lesson', listeningEvidence: null };
const firstWrite = appendPracticeSession([], [], 0, session);
const secondWrite = appendPracticeSession(firstWrite.sessions, firstWrite.daily, firstWrite.totalSeconds, session);
assert.ok(firstWrite.added); assert.equal(secondWrite.added, false); assert.equal(secondWrite.totalSeconds, 42);
const firstAchievements = deriveAchievements([lessons[0].id], firstWrite.sessions, [], session.completedAt);
assert.equal(deriveAchievements([lessons[0].id], firstWrite.sessions, firstAchievements, session.completedAt).length, firstAchievements.length, 'Başarımlar tekrar verilmemeli');

const persisted = migrateAppState({ onboardingCompleted: true, guitarType: 'Elektro', learningGoals: ['ritim'], completedLessons: [lessons[0].id, 'unknown-lesson'], startedLessons: [lessons[0].id, 'unknown-lesson'], practiceSessions: [session, { ...session, id: 'unknown-session', exerciseId: 'unknown-exercise' }], reviewExerciseIds: [lessons[0].exercise.id, 'unknown-exercise'] });
assert.equal(persisted.guitarType, 'Elektro'); assert.deepEqual(persisted.learningGoals, ['ritim']);
assert.deepEqual(persisted.completedLessons, [lessons[0].id]); assert.equal(persisted.practiceSessions.length, 1); assert.deepEqual(persisted.reviewExerciseIds, [lessons[0].exercise.id]);
assert.deepEqual(migrateAppState(JSON.parse(JSON.stringify(persisted))), persisted, 'Tamamlanan dersler yeniden başlatma ve göç turunda korunmalı');
const legacy = migrateAppState({ recentGuidedPractice: [{ id: 'old', lessonId: lessons[0].id, completedAt: session.completedAt, durationSeconds: 20 }] });
assert.equal(legacy.practiceSessions[0].exerciseId, lessons[0].exercise.id, 'Eski rehberli pratik gerçek üretim egzersizine göçmeli');

console.log('Phase 14 production learning journey, musical integrity, persistence, and idempotency tests passed.');
