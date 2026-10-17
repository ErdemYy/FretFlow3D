import { catalogItems } from '@/features/catalog/catalog';
import { chords } from '@/features/learning/chords';
import { lessons } from '@/features/learning/curriculum';
import { practiceExercises } from '@/features/practice/exercises';
import { migrateAppState, type PersistedState } from '@/store/progressSchema';
import type { PracticeSessionRecord } from './types';

export const PROGRESS_BACKUP_VERSION = 1;
export const PROGRESS_BACKUP_SOURCE = 'fretflow-3d-progress';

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
const validDate = (value: unknown) => typeof value === 'string' && Number.isFinite(Date.parse(value));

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
  for (const key of ['completedLessons', 'startedLessons', 'learningGoals', 'favorites', 'recentCatalogIds', 'reviewExerciseIds'] as const) if (!isStringArray(data[key])) issues.push(`data.${key} yalnızca metinlerden oluşan bir dizi olmalı.`);
  if (!isRecord(data.lessonSteps) || Object.values(data.lessonSteps).some((step) => !Number.isInteger(step) || (step as number) < 0)) issues.push('data.lessonSteps negatif olmayan tam sayı değerleri içermeli.');
  if (!Array.isArray(data.practiceSessions)) issues.push('data.practiceSessions bir dizi olmalı.');
  else data.practiceSessions.forEach((session, index) => {
    if (!isRecord(session) || typeof session.id !== 'string' || typeof session.exerciseId !== 'string' || typeof session.exerciseTitle !== 'string' || !validDate(session.completedAt) || typeof session.activeSeconds !== 'number') issues.push(`data.practiceSessions[${index}] zorunlu oturum alanlarını taşımıyor.`);
  });
  if (!Array.isArray(data.dailyPracticeSummaries)) issues.push('data.dailyPracticeSummaries bir dizi olmalı.');
  if (!Array.isArray(data.achievements)) issues.push('data.achievements bir dizi olmalı.');
  if (typeof data.practiceDurationSeconds !== 'number' || !Number.isFinite(data.practiceDurationSeconds) || data.practiceDurationSeconds < 0) issues.push('data.practiceDurationSeconds negatif olmayan sonlu bir sayı olmalı.');
  if (!isRecord(data.preferences)) issues.push('data.preferences nesnesi eksik.');
  return issues;
}

export function parseProgressBackup(json: string): ProgressBackup {
  let value: unknown;
  try { value = JSON.parse(json); } catch (error) { throw new ProgressBackupError([`JSON okunamadı: ${error instanceof Error ? error.message : 'bilinmeyen hata'}`]); }
  const issues = validateProgressBackup(value); if (issues.length) throw new ProgressBackupError(issues);
  return value as unknown as ProgressBackup;
}

const knownLessons = new Set(lessons.map((lesson) => lesson.id));
const knownCatalog = new Set(catalogItems.map((item) => item.id));
const knownExercises = new Set([...practiceExercises.map((item) => item.id), ...catalogItems.map((item) => item.exercise.id), ...lessons.map((item) => item.exercise.id)]);
const knownFavorites = new Set([...chords.map((chord) => chord.id), ...knownCatalog]);

export function previewProgressImport(existing: PersistedState, backup: ProgressBackup): ProgressImportPreview {
  const existingSessions = new Set(existing.practiceSessions.map((session) => session.id));
  const unknown = new Set<string>();
  backup.data.completedLessons.forEach((id) => { if (!knownLessons.has(id)) unknown.add(id); });
  backup.data.startedLessons.forEach((id) => { if (!knownLessons.has(id)) unknown.add(id); });
  backup.data.favorites.forEach((id) => { if (!knownFavorites.has(id)) unknown.add(id); });
  backup.data.recentCatalogIds.forEach((id) => { if (!knownCatalog.has(id)) unknown.add(id); });
  backup.data.practiceSessions.forEach((session) => { if (!knownExercises.has(session.exerciseId)) unknown.add(session.exerciseId); if (session.lessonId && !knownLessons.has(session.lessonId)) unknown.add(session.lessonId); if (session.catalogId && !knownCatalog.has(session.catalogId)) unknown.add(session.catalogId); });
  const preferenceChanges = (['guitarType', 'skillLevel', 'leftHanded', 'graphicsQuality', 'reduceMotion', 'audioVolume', 'metronome', 'notifications', 'selectedTempoTier', 'dailyPracticeGoalMinutes'] as const).filter((key) => backup.data.preferences[key] !== undefined && JSON.stringify(existing[key]) !== JSON.stringify(backup.data.preferences[key]));
  const newSessions = backup.data.practiceSessions.filter((session) => !existingSessions.has(session.id)).length;
  const duplicateSessions = backup.data.practiceSessions.length - newSessions;
  const newCompletedLessons = backup.data.completedLessons.filter((id) => knownLessons.has(id) && !existing.completedLessons.includes(id)).length;
  return { backup, newSessions, duplicateSessions, newCompletedLessons, unknownContentIds: [...unknown].sort(), preferenceChanges, summary: `${newSessions} yeni oturum, ${duplicateSessions} yinelenen oturum atlanacak, ${newCompletedLessons} yeni ders tamamlaması, ${preferenceChanges.length} tercih değişikliği.` };
}

export function mergeProgressBackup(existing: PersistedState, preview: ProgressImportPreview): PersistedState {
  const { data } = preview.backup; const existingSessionIds = new Set(existing.practiceSessions.map((session) => session.id));
  const importedSessions = data.practiceSessions.filter((session) => !existingSessionIds.has(session.id)).map((session) => ({ ...session, lessonId: session.lessonId && knownLessons.has(session.lessonId) ? session.lessonId : null, catalogId: session.catalogId && knownCatalog.has(session.catalogId) ? session.catalogId : null }));
  const preferences = data.preferences;
  return migrateAppState({ ...existing, ...preferences, skillLevel: preferences.skillLevel ?? existing.skillLevel,
    completedLessons: [...new Set([...existing.completedLessons, ...data.completedLessons.filter((id) => knownLessons.has(id))])],
    startedLessons: [...new Set([...existing.startedLessons, ...data.startedLessons.filter((id) => knownLessons.has(id))])],
    lessonSteps: { ...Object.fromEntries(Object.entries(data.lessonSteps).filter(([id]) => knownLessons.has(id))), ...existing.lessonSteps },
    practiceSessions: [...existing.practiceSessions, ...importedSessions],
    learningGoals: [...new Set([...existing.learningGoals, ...data.learningGoals])], achievements: [...existing.achievements, ...data.achievements],
    favorites: [...new Set([...existing.favorites, ...data.favorites.filter((id) => knownFavorites.has(id))])], recentCatalogIds: [...new Set([...data.recentCatalogIds.filter((id) => knownCatalog.has(id)), ...existing.recentCatalogIds])], reviewExerciseIds: [...new Set([...existing.reviewExerciseIds, ...data.reviewExerciseIds])],
    completedTempoTiers: [...new Set([...existing.completedTempoTiers, ...preferences.completedTempoTiers])],
  });
}
