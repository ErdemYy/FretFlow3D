import { describeGuitarViewport } from '@/features/accessibility/descriptions';
import { getChord } from '@/features/learning/chords';
import { mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { migrateAppState } from '@/store/progressSchema';
import { createProgressBackup, MAX_PROGRESS_BACKUP_JSON_CHARS, mergeProgressBackup, parseProgressBackup, previewProgressImport, ProgressBackupError, validateProgressBackup } from './backup';
import type { PracticeSessionRecord } from './types';

const assert = {
  equal(actual: unknown, expected: unknown, message = `${String(actual)} !== ${String(expected)}`) { if (actual !== expected) throw new Error(message); },
  deepEqual(actual: unknown, expected: unknown, message = `${JSON.stringify(actual)} !== ${JSON.stringify(expected)}`) { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(message); },
  ok(value: unknown, message = 'Beklenen koşul sağlanmadı') { if (!value) throw new Error(message); },
  throws(fn: () => unknown, type: new (...args: never[]) => Error) { try { fn(); } catch (error) { if (error instanceof type) return; throw error; } throw new Error('Hata bekleniyordu'); },
};

const session: PracticeSessionRecord = { id: 'backup-session-1', exerciseId: 'first-melody', exerciseTitle: 'İlk Melodi', lessonId: null, catalogId: null, completedAt: '2026-10-17T10:00:00.000Z', dateKey: '2026-10-17', activeSeconds: 90, speed: 0.75, sectionsCovered: ['1. tel'], chordIds: [], completed: true, requestedReview: false, source: 'practice', listeningEvidence: null };
const state = migrateAppState({ completedLessons: ['guitar-anatomy'], startedLessons: ['guitar-anatomy'], practiceSessions: [session], favorites: ['c'], learningGoals: ['temeller'], reduceMotion: true });
const backup = createProgressBackup(state, new Date('2026-10-17T12:00:00.000Z'));
const json = JSON.stringify(backup);
assert.equal(validateProgressBackup(backup).length, 0); assert.deepEqual(parseProgressBackup(json), backup);
for (const forbidden of ['rawPcm', 'recording', 'password', 'credential', 'deviceId']) assert.ok(!json.includes(forbidden), `Yedek ${forbidden} içermemeli`);

const preview = previewProgressImport(state, backup);
assert.equal(preview.newSessions, 0); assert.equal(preview.duplicateSessions, 1);
const merged = mergeProgressBackup(state, preview);
assert.equal(merged.practiceSessions.length, 1, 'Aynı oturum kimliği ikinci kez eklenmemeli'); assert.equal(merged.reduceMotion, true);

const unknownBackup = { ...backup, data: { ...backup.data, completedLessons: ['missing-lesson'], favorites: ['missing-favorite'], practiceSessions: [{ ...session, id: 'backup-session-2', exerciseId: 'retired-exercise', lessonId: 'missing-lesson' }] } };
const unknownPreview = previewProgressImport(state, unknownBackup);
assert.ok(unknownPreview.unknownContentIds.includes('missing-lesson')); assert.ok(unknownPreview.unknownContentIds.includes('retired-exercise'));
const unknownMerged = mergeProgressBackup(state, unknownPreview);
assert.ok(!unknownMerged.completedLessons.includes('missing-lesson')); assert.ok(!unknownMerged.practiceSessions.some((item) => item.id === 'backup-session-2'), 'Bilinmeyen egzersiz oturumu içe alınmamalı');

assert.throws(() => parseProgressBackup('{broken'), ProgressBackupError);
assert.ok(validateProgressBackup({ ...backup, version: 999 }).some((issue) => issue.includes('desteklenmiyor')));
assert.ok(validateProgressBackup({ ...backup, data: { ...backup.data, preferences: {} } }).some((issue) => issue.includes('preferences')), 'Eksik tercihler birleşme aşamasından önce reddedilmeli');
assert.ok(validateProgressBackup({ ...backup, data: { ...backup.data, learningGoals: ['sahte-hedef'] } }).some((issue) => issue.includes('learningGoals')));
assert.ok(validateProgressBackup({ ...backup, data: { ...backup.data, dailyPracticeSummaries: [{ dateKey: '2026-10-17', activeSeconds: -1, sessionCount: 1 }] } }).some((issue) => issue.includes('dailyPracticeSummaries')));
assert.ok(validateProgressBackup({ ...backup, data: { ...backup.data, achievements: [{ id: 'sahte-başarım', awardedAt: backup.exportedAt }] } }).some((issue) => issue.includes('achievements')));
assert.ok(validateProgressBackup({ ...backup, data: { ...backup.data, preferences: { ...backup.data.preferences, listeningCalibration: { ...backup.data.preferences.listeningCalibration, latencyOffsetMs: Number.NaN } } } }).some((issue) => issue.includes('listeningCalibration')));
assert.ok(validateProgressBackup({ ...backup, data: { ...backup.data, practiceSessions: [{ ...session, listeningEvidence: { confidentObservations: -1, matchedNotes: 0, differentNotes: 0 } }] } }).some((issue) => issue.includes('practiceSessions')));
assert.throws(() => parseProgressBackup(' '.repeat(MAX_PROGRESS_BACKUP_JSON_CHARS + 1)), ProgressBackupError);
const before = JSON.stringify(state); try { parseProgressBackup('{broken'); } catch { /* current state remains untouched */ } assert.equal(JSON.stringify(state), before, 'Geçersiz dosya mevcut durumu değiştirmemeli');

const secondSession = { ...session, id: 'backup-session-2', activeSeconds: 45 };
const successiveBackup = createProgressBackup(migrateAppState({ ...state, practiceSessions: [session, secondSession], practiceDurationSeconds: 135 }));
const mergedOnce = mergeProgressBackup(state, previewProgressImport(state, successiveBackup));
const mergedTwice = mergeProgressBackup(mergedOnce, previewProgressImport(mergedOnce, successiveBackup));
assert.equal(mergedOnce.practiceSessions.length, 2); assert.equal(mergedTwice.practiceSessions.length, 2, 'Ardışık içe aktarımlar oturumları çoğaltmamalı');
assert.equal(mergedTwice.practiceDurationSeconds, mergedOnce.practiceDurationSeconds, 'Ardışık içe aktarımlar toplam süreyi şişirmemeli');

const migrationFixtures = [
  { guitarType: 'Elektro', audioVolume: 0.4 },
  { completedLessons: ['guitar-anatomy'], lessonSteps: { 'guitar-anatomy': 2 } },
  { listeningCalibration: { latencyOffsetMs: 140 } },
  { recentCatalogIds: ['gece-rotasi'] },
  { practiceSessions: [session], dailyPracticeGoalMinutes: 20, learningGoals: ['ritim'] },
];
for (const [index, fixture] of migrationFixtures.entries()) {
  const migrated = migrateAppState(fixture); assert.equal(migrateAppState(JSON.parse(JSON.stringify(migrated))).reduceMotion, false, `Sürüm ${index + 1} benzeri veri güvenle göçmeli`);
}

const selected = mapFretboardPosition(guitarCalibrations.Akustik, 1, 3, false);
assert.equal(describeGuitarViewport('Akustik', selected), 'Akustik gitar, tel 1, perde 3, Sol4');
assert.ok(describeGuitarViewport('Akustik', selected, getChord('c')).includes('C Majör'));

console.log('Phase 10 progress backup, migration, corrupt recovery, and accessibility description tests passed.');
