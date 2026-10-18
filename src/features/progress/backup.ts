import { migrateAppState, type PersistedState } from '@/store/progressSchema';
import { knownCatalogIds, knownExerciseIds, knownFavoriteIds, knownLessonIds } from './contentReferences';
import type { PracticeSessionRecord } from './types';

export const PROGRESS_BACKUP_VERSION = 1;
export const PROGRESS_BACKUP_SOURCE = 'fretflow-3d-progress';
export const MAX_PROGRESS_BACKUP_JSON_CHARS = 2_000_000;

export interface ProgressBackupPreferences {
  guitarType: PersistedState['guitarType']; leftHanded: boolean; graphicsQuality: PersistedState['graphicsQuality']; reduceMotion: boolean;
  skillLevel?: PersistedState['skillLevel'];
  audioVolume: number; metronome: boolean; notifications: boolean; selectedTempoTier: PersistedState['selectedTempoTier']; completedTempoTiers: PersistedState['completedTempoTiers'];
  dailyPracticeGoalMinutes: number; listeningCalibration: PersistedState['listeningCalibration'];
}

export interface ProgressBackup {
  source: typeof PROGRESS_BACKUP_SOURCE;
  version: typeof PROGRESS_BACKUP_VERSION;
  exportedAt: string;
  data: {
    completedLessons: string[]; startedLessons: string[]; lessonSteps: Record<string, number>; practiceSessions: PracticeSessionRecord[];
    dailyPracticeSummaries: PersistedState['dailyPracticeSummaries']; learningGoals: PersistedState['learningGoals']; achievements: PersistedState['achievements'];
    favorites: string[]; recentCatalogIds: string[]; reviewExerciseIds: string[]; practiceDurationSeconds: number; preferences: ProgressBackupPreferences;
  };
}

export interface ProgressImportPreview {
  backup: ProgressBackup;
  newSessions: number;
  duplicateSessions: number;
  newCompletedLessons: number;
  unknownContentIds: string[];
  preferenceChanges: string[];
  summary: string;
}

export class ProgressBackupError extends Error {
  constructor(public readonly issues: string[]) { super(`İlerleme dosyası geçersiz:\n${issues.map((issue) => `- ${issue}`).join('\n')}`); }
}

const isRecord = (value: unknown): value is Record<string, unknown> => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const isStringArray = (value: unknown) => Array.isArray(value) && value.every((item) => typeof item === 'string');
const validDate = (value: unknown) => {
  if (typeof value !== 'string' || value.length > 40) return false;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString() === value;
};
const finiteNumber = (value: unknown, minimum: number, maximum: number) => typeof value === 'number' && Number.isFinite(value) && value >= minimum && value <= maximum;
const validTempo = (value: unknown) => value === 0.5 || value === 0.6 || value === 0.75 || value === 0.9 || value === 1;
const validStringList = (value: unknown, maximum: number) => isStringArray(value) && value.length <= maximum && value.every((item) => item.length > 0 && item.length <= 200);
const learningGoals = new Set(['temeller', 'akorlar', 'ritim', 'melodi', 'teknik']);
const achievementIds = new Set(['first-session', 'first-lesson', 'five-lessons', 'seven-days', 'first-path']);
const validNullableString = (value: unknown) => value === null || (typeof value === 'string' && value.length > 0 && value.length <= 200);
const validListeningEvidence = (value: unknown) => value === null || (isRecord(value)
  && Number.isInteger(value.confidentObservations) && finiteNumber(value.confidentObservations, 0, 10000)
  && Number.isInteger(value.matchedNotes) && finiteNumber(value.matchedNotes, 0, 10000)
  && Number.isInteger(value.differentNotes) && finiteNumber(value.differentNotes, 0, 10000));

export function createProgressBackup(state: PersistedState, now = new Date()): ProgressBackup {
  return {
    source: PROGRESS_BACKUP_SOURCE, version: PROGRESS_BACKUP_VERSION, exportedAt: now.toISOString(),
    data: {
      completedLessons: [...state.completedLessons], startedLessons: [...state.startedLessons], lessonSteps: { ...state.lessonSteps }, practiceSessions: state.practiceSessions.map((session) => ({ ...session, sectionsCovered: [...session.sectionsCovered], chordIds: [...session.chordIds] })),
      dailyPracticeSummaries: state.dailyPracticeSummaries.map((summary) => ({ ...summary })), learningGoals: [...state.learningGoals], achievements: state.achievements.map((achievement) => ({ ...achievement })), favorites: [...state.favorites], recentCatalogIds: [...state.recentCatalogIds], reviewExerciseIds: [...state.reviewExerciseIds], practiceDurationSeconds: state.practiceDurationSeconds,
      preferences: { guitarType: state.guitarType, skillLevel: state.skillLevel, leftHanded: state.leftHanded, graphicsQuality: state.graphicsQuality, reduceMotion: state.reduceMotion, audioVolume: state.audioVolume, metronome: state.metronome, notifications: state.notifications, selectedTempoTier: state.selectedTempoTier, completedTempoTiers: [...state.completedTempoTiers], dailyPracticeGoalMinutes: state.dailyPracticeGoalMinutes, listeningCalibration: { ...state.listeningCalibration } },
    },
  };
}

export function validateProgressBackup(value: unknown): string[] {
  const issues: string[] = [];
  if (!isRecord(value)) return ['Dosyanın kökü bir JSON nesnesi olmalı.'];
  if (value.source !== PROGRESS_BACKUP_SOURCE) issues.push(`source "${PROGRESS_BACKUP_SOURCE}" olmalı.`);
  if (value.version !== PROGRESS_BACKUP_VERSION) issues.push(`Yedek sürümü desteklenmiyor: ${String(value.version)}. Desteklenen sürüm ${PROGRESS_BACKUP_VERSION}.`);
  if (!validDate(value.exportedAt)) issues.push('exportedAt geçerli bir ISO tarih olmalı.');
  if (!isRecord(value.data)) return [...issues, 'data nesnesi eksik.'];
  const data = value.data;
  for (const key of ['completedLessons', 'startedLessons', 'learningGoals', 'favorites', 'recentCatalogIds', 'reviewExerciseIds'] as const) if (!validStringList(data[key], 500)) issues.push(`data.${key} sınırlı sayıda geçerli metin içermeli.`);
  if (Array.isArray(data.learningGoals) && data.learningGoals.some((goal) => !learningGoals.has(goal))) issues.push('data.learningGoals bilinmeyen hedef içeriyor.');
  if (!isRecord(data.lessonSteps) || Object.values(data.lessonSteps).some((step) => !Number.isInteger(step) || (step as number) < 0)) issues.push('data.lessonSteps negatif olmayan tam sayı değerleri içermeli.');
  if (!Array.isArray(data.practiceSessions) || data.practiceSessions.length > 120) issues.push('data.practiceSessions en fazla 120 kayıt içeren bir dizi olmalı.');
  else data.practiceSessions.forEach((session, index) => {
    if (!isRecord(session) || !validStringList([session.id, session.exerciseId, session.exerciseTitle], 3) || !validNullableString(session.lessonId) || !validNullableString(session.catalogId) || !validDate(session.completedAt) || typeof session.dateKey !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(session.dateKey) || !finiteNumber(session.activeSeconds, 0, 86400) || !validTempo(session.speed) || !validStringList(session.sectionsCovered, 12) || !validStringList(session.chordIds, 12) || typeof session.completed !== 'boolean' || typeof session.requestedReview !== 'boolean' || (session.source !== 'lesson' && session.source !== 'practice') || !validListeningEvidence(session.listeningEvidence)) issues.push(`data.practiceSessions[${index}] zorunlu oturum alanlarını taşımıyor.`);
  });
  if (!Array.isArray(data.dailyPracticeSummaries) || data.dailyPracticeSummaries.length > 90 || data.dailyPracticeSummaries.some((summary) => !isRecord(summary) || typeof summary.dateKey !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(summary.dateKey) || !finiteNumber(summary.activeSeconds, 0, 86400) || !Number.isInteger(summary.sessionCount) || !finiteNumber(summary.sessionCount, 0, 120))) issues.push('data.dailyPracticeSummaries en fazla 90 geçerli kayıt içeren bir dizi olmalı.');
  if (!Array.isArray(data.achievements) || data.achievements.length > 20 || data.achievements.some((item) => !isRecord(item) || typeof item.id !== 'string' || !achievementIds.has(item.id) || !validDate(item.awardedAt))) issues.push('data.achievements geçerli başarım kayıtları içermeli.');
  if (typeof data.practiceDurationSeconds !== 'number' || !Number.isFinite(data.practiceDurationSeconds) || data.practiceDurationSeconds < 0) issues.push('data.practiceDurationSeconds negatif olmayan sonlu bir sayı olmalı.');
  if (!isRecord(data.preferences)) issues.push('data.preferences nesnesi eksik.');
  else {
    const preferences = data.preferences;
    if (preferences.guitarType !== 'Akustik' && preferences.guitarType !== 'Elektro') issues.push('data.preferences.guitarType geçersiz.');
    if (typeof preferences.leftHanded !== 'boolean' || typeof preferences.reduceMotion !== 'boolean' || typeof preferences.metronome !== 'boolean' || typeof preferences.notifications !== 'boolean') issues.push('data.preferences anahtarları geçerli boolean değerler taşımalı.');
    if (preferences.graphicsQuality !== 'Düşük' && preferences.graphicsQuality !== 'Orta' && preferences.graphicsQuality !== 'Yüksek') issues.push('data.preferences.graphicsQuality geçersiz.');
    if (!finiteNumber(preferences.audioVolume, 0, 1) || !finiteNumber(preferences.dailyPracticeGoalMinutes, 1, 240) || !validTempo(preferences.selectedTempoTier)) issues.push('data.preferences sayısal sınırları geçersiz.');
    if (!Array.isArray(preferences.completedTempoTiers) || preferences.completedTempoTiers.some((tier) => !validTempo(tier))) issues.push('data.preferences.completedTempoTiers geçersiz.');
    if (!isRecord(preferences.listeningCalibration)) issues.push('data.preferences.listeningCalibration eksik.');
    else {
      const calibration = preferences.listeningCalibration;
      if (!finiteNumber(calibration.noiseFloor, 0.001, 0.2) || !finiteNumber(calibration.signalThreshold, 0.003, 0.4) || !finiteNumber(calibration.latencyOffsetMs, -500, 1000) || !finiteNumber(calibration.confidenceThreshold, 0.5, 0.99) || !finiteNumber(calibration.timingToleranceMs, 60, 500) || !finiteNumber(calibration.tuningToleranceCents, 2, 20)) issues.push('data.preferences.listeningCalibration sayısal sınırları geçersiz.');
    }
  }
  return issues;
}

export function parseProgressBackup(json: string): ProgressBackup {
  if (json.length > MAX_PROGRESS_BACKUP_JSON_CHARS) throw new ProgressBackupError([`Dosya ${MAX_PROGRESS_BACKUP_JSON_CHARS} karakter sınırını aşıyor.`]);
  let value: unknown;
  try { value = JSON.parse(json); } catch (error) { throw new ProgressBackupError([`JSON okunamadı: ${error instanceof Error ? error.message : 'bilinmeyen hata'}`]); }
  const issues = validateProgressBackup(value); if (issues.length) throw new ProgressBackupError(issues);
  return value as unknown as ProgressBackup;
}

export function previewProgressImport(existing: PersistedState, backup: ProgressBackup): ProgressImportPreview {
  const existingSessions = new Set(existing.practiceSessions.map((session) => session.id));
  const importSessionIds = new Set<string>();
  const unknown = new Set<string>();
  backup.data.completedLessons.forEach((id) => { if (!knownLessonIds.has(id)) unknown.add(id); });
  backup.data.startedLessons.forEach((id) => { if (!knownLessonIds.has(id)) unknown.add(id); });
  backup.data.favorites.forEach((id) => { if (!knownFavoriteIds.has(id)) unknown.add(id); });
  backup.data.recentCatalogIds.forEach((id) => { if (!knownCatalogIds.has(id)) unknown.add(id); });
  backup.data.practiceSessions.forEach((session) => { if (!knownExerciseIds.has(session.exerciseId)) unknown.add(session.exerciseId); if (session.lessonId && !knownLessonIds.has(session.lessonId)) unknown.add(session.lessonId); if (session.catalogId && !knownCatalogIds.has(session.catalogId)) unknown.add(session.catalogId); });
  const preferenceChanges = (['guitarType', 'skillLevel', 'leftHanded', 'graphicsQuality', 'reduceMotion', 'audioVolume', 'metronome', 'notifications', 'selectedTempoTier', 'dailyPracticeGoalMinutes'] as const).filter((key) => backup.data.preferences[key] !== undefined && JSON.stringify(existing[key]) !== JSON.stringify(backup.data.preferences[key]));
  const newSessions = backup.data.practiceSessions.filter((session) => knownExerciseIds.has(session.exerciseId) && !existingSessions.has(session.id) && !importSessionIds.has(session.id) && Boolean(importSessionIds.add(session.id))).length;
  const duplicateSessions = backup.data.practiceSessions.filter((session, index, all) => existingSessions.has(session.id) || all.findIndex((candidate) => candidate.id === session.id) !== index).length;
  const newCompletedLessons = backup.data.completedLessons.filter((id) => knownLessonIds.has(id) && !existing.completedLessons.includes(id)).length;
  return { backup, newSessions, duplicateSessions, newCompletedLessons, unknownContentIds: [...unknown].sort(), preferenceChanges, summary: `${newSessions} yeni oturum, ${duplicateSessions} yinelenen oturum atlanacak, ${newCompletedLessons} yeni ders tamamlaması, ${preferenceChanges.length} tercih değişikliği.` };
}

export function mergeProgressBackup(existing: PersistedState, preview: ProgressImportPreview): PersistedState {
  const { data } = preview.backup; const existingSessionIds = new Set(existing.practiceSessions.map((session) => session.id));
  const importedSessions = data.practiceSessions.filter((session) => {
    if (!knownExerciseIds.has(session.exerciseId) || existingSessionIds.has(session.id)) return false;
    existingSessionIds.add(session.id);
    return true;
  }).map((session) => ({ ...session, lessonId: session.lessonId && knownLessonIds.has(session.lessonId) ? session.lessonId : null, catalogId: session.catalogId && knownCatalogIds.has(session.catalogId) ? session.catalogId : null }));
  const preferences = data.preferences;
  return migrateAppState({ ...existing, ...preferences, skillLevel: preferences.skillLevel ?? existing.skillLevel,
    completedLessons: [...new Set([...existing.completedLessons, ...data.completedLessons.filter((id) => knownLessonIds.has(id))])],
    startedLessons: [...new Set([...existing.startedLessons, ...data.startedLessons.filter((id) => knownLessonIds.has(id))])],
    lessonSteps: { ...Object.fromEntries(Object.entries(data.lessonSteps).filter(([id]) => knownLessonIds.has(id))), ...existing.lessonSteps },
    practiceSessions: [...existing.practiceSessions, ...importedSessions],
    learningGoals: [...new Set([...existing.learningGoals, ...data.learningGoals])], achievements: [...existing.achievements, ...data.achievements],
    favorites: [...new Set([...existing.favorites, ...data.favorites.filter((id) => knownFavoriteIds.has(id))])], recentCatalogIds: [...new Set([...data.recentCatalogIds.filter((id) => knownCatalogIds.has(id)), ...existing.recentCatalogIds])], reviewExerciseIds: [...new Set([...existing.reviewExerciseIds, ...data.reviewExerciseIds.filter((id) => knownExerciseIds.has(id))])],
    completedTempoTiers: [...new Set([...existing.completedTempoTiers, ...preferences.completedTempoTiers])],
    practiceDurationSeconds: Math.max(data.practiceDurationSeconds, existing.practiceDurationSeconds + importedSessions.reduce((total, session) => total + session.activeSeconds, 0)),
  });
}
