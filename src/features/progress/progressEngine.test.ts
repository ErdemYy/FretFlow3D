import { lessonPrerequisites } from '@/features/learning/curriculum';
import { PracticeTimeline } from '@/features/practice/engine/PracticeTimeline';
import { migrateAppState, STORAGE_VERSION } from '@/store/progressSchema';
import { appendPracticeSession, deriveAchievements, getProgressStats, getReviewRecommendations, recommendLessons, toDateKey } from './learningIntelligence';
import { buildPracticeSessionSummary } from './practiceSummary';
import type { PracticeSessionRecord } from './types';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  deepEqual(actual: unknown, expected: unknown, message = `${JSON.stringify(actual)} !== ${JSON.stringify(expected)}`) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
};

const session = (overrides: Partial<PracticeSessionRecord> = {}): PracticeSessionRecord => ({
  id: 'session-1', exerciseId: 'em-practice', exerciseTitle: 'E Minör Vuruşları', lessonId: 'em-chord', catalogId: null, completedAt: '2026-10-16T10:00:00.000Z', dateKey: '2026-10-16', activeSeconds: 120, speed: 0.75, sectionsCovered: ['6, 5, 4. teller'], chordIds: ['em'], completed: true, requestedReview: false, source: 'practice', listeningEvidence: null, ...overrides,
});

assert.equal(STORAGE_VERSION, 7, 'Phase 12 kalıcılık sürümü 7 olmalı');
assert.deepEqual(lessonPrerequisites['four-four-strum'], ['quarters-eighths', 'em-chord']);
const locked = recommendLessons({ completedLessons: [], startedLessons: [], learningGoals: ['ritim'], practiceSessions: [], reviewExerciseIds: [] }, 10);
assert.deepEqual(locked.map((item) => item.lesson.id), ['guitar-anatomy'], 'Ön koşulu eksik ders önerilmemeli');
const ranked = recommendLessons({ completedLessons: ['guitar-anatomy', 'standard-tuning'], startedLessons: [], learningGoals: ['akorlar'], practiceSessions: [], reviewExerciseIds: [] }, 3);
assert.equal(ranked[0].lesson.id, 'em-chord', 'Seçili hedef erişilebilir ders sıralamasını etkilemeli');
assert.ok(ranked[0].reasons.some((reason) => reason.includes('hedef')), 'Öneri Türkçe açıklama taşımalı');

let now = 0; const timeline = new PracticeTimeline(10000, [], () => now); timeline.play(); now = 3000; timeline.tick(); now = 4000; timeline.tick();
timeline.setSpeed(0.5); now = 6000; timeline.tick(); assert.equal(timeline.getSnapshot().activeElapsedMs, 3000, 'Hız değişimi aktif duvar saatini şişirmemeli');
timeline.pause(); now = 12000; timeline.tick(); assert.equal(timeline.getSnapshot().activeElapsedMs, 3000, 'Duraklatma/arka plan süresi sayılmamalı');
timeline.resume(); now = 12500; timeline.tick(); assert.equal(timeline.getSnapshot().activeElapsedMs, 3500);

const firstAppend = appendPracticeSession([], [], 0, session());
assert.ok(firstAppend.added); assert.equal(firstAppend.totalSeconds, 120); assert.equal(firstAppend.daily[0].sessionCount, 1);
const duplicate = appendPracticeSession(firstAppend.sessions, firstAppend.daily, firstAppend.totalSeconds, session());
assert.equal(duplicate.added, false, 'Aynı oturum olayı iki kez yazılmamalı'); assert.equal(duplicate.totalSeconds, 120);

const achievements = deriveAchievements(['guitar-anatomy', 'standard-tuning', 'first-fretboard-notes', 'em-chord', 'em-am-transition'], Array.from({ length: 7 }, (_, index) => session({ id: `s-${index}`, dateKey: `2026-10-${10 + index}` })), [], '2026-10-16T12:00:00.000Z');
assert.ok(achievements.some((item) => item.id === 'first-session')); assert.ok(achievements.some((item) => item.id === 'five-lessons')); assert.ok(achievements.some((item) => item.id === 'seven-days')); assert.ok(achievements.some((item) => item.id === 'first-path'));
assert.equal(deriveAchievements(['guitar-anatomy'], [session()], achievements, '2026-10-17T00:00:00.000Z').length, achievements.length, 'Başarım tekrar verilmemeli');

const stats = getProgressStats([session(), session({ id: 'session-2', exerciseId: 'other', exerciseTitle: 'Başka', activeSeconds: 60 })], new Date('2026-10-16T12:00:00'));
assert.equal(stats.todaySeconds, 180); assert.equal(stats.weekSeconds, 180); assert.equal(stats.mostPracticed[0].exerciseId, 'em-practice');
const reviews = getReviewRecommendations([session({ id: 'a', completed: false }), session({ id: 'b', completed: false }), session({ id: 'listen', exerciseId: 'listen-ex', exerciseTitle: 'Dinleme', listeningEvidence: { confidentObservations: 4, matchedNotes: 1, differentNotes: 3 } })], [], [], [], new Date('2026-10-16T12:00:00'));
assert.ok(reviews.some((item) => item.exerciseId === 'em-practice' && !item.experimental)); assert.ok(reviews.some((item) => item.exerciseId === 'listen-ex' && item.experimental));
assert.ok(!getReviewRecommendations([session({ listeningEvidence: { confidentObservations: 2, matchedNotes: 0, differentNotes: 2 } })], []).some((item) => item.experimental), 'Yetersiz dinleme gözlemi öneri üretmemeli');

const summary = buildPracticeSessionSummary(session({ listeningEvidence: { confidentObservations: 3, matchedNotes: 2, differentNotes: 1 } }), { completedLessons: ['em-chord'], startedLessons: [], learningGoals: ['akorlar'], practiceSessions: [session()], reviewExerciseIds: [] });
assert.equal(summary.activeSeconds, 120); assert.equal(summary.speedPercent, 75); assert.equal(summary.lessonCompleted, true); assert.ok(summary.listeningCopy?.includes('doğruluk') === false, 'Dinleme özeti garanti doğruluk üretmemeli');

const migrated = migrateAppState({ guitarType: 'Elektro', favorites: ['c'], listeningCalibration: { latencyOffsetMs: 120 }, recentCatalogIds: ['gece-rotasi'], dailyPracticeGoalMinutes: 999, practiceSessions: [session(), session({ id: 'session-2' }), session()] });
assert.equal(migrated.guitarType, 'Elektro'); assert.deepEqual(migrated.favorites, ['c']); assert.equal(migrated.listeningCalibration.latencyOffsetMs, 120); assert.deepEqual(migrated.recentCatalogIds, ['gece-rotasi']); assert.equal(migrated.dailyPracticeGoalMinutes, 240); assert.equal(migrated.practiceSessions.length, 2);
assert.deepEqual(migrateAppState(JSON.parse(JSON.stringify(migrated))), migrated, 'Phase 9 göçü idempotent olmalı');
assert.equal(toDateKey(new Date(2026, 9, 6)), '2026-10-06');

console.log('Phase 9 personalization, progress, session, achievement, and migration tests passed.');
