import { mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import { guitarCalibrations } from '@/features/guitar3d/modelCalibration';
import { getChord, getChordMidi, getSoundingStrings, type STANDARD_TUNING_MIDI } from '@/features/learning/chords';
import type { LearningPath, Lesson } from '@/features/learning/types';
import { resolveSampleDescriptor } from '@/features/practice/audio/sampleBankModel';
import type { NoteEvent, PracticeExercise } from '@/features/practice/types';
import type { CatalogItem } from '@/features/catalog/types';
import type { Chord } from '@/types';

export type ContentValidationCode =
  | 'duplicate-id' | 'invalid-id' | 'invalid-bpm' | 'invalid-duration' | 'invalid-midi'
  | 'invalid-position' | 'tuning-mismatch' | 'invalid-timing' | 'overlapping-note'
  | 'unordered-events' | 'invalid-tab' | 'invalid-handed-position' | 'missing-reference'
  | 'dependency-cycle' | 'missing-asset' | 'incompatible-guitar' | 'chord-note-mismatch'
  | 'invalid-lesson' | 'invalid-metadata';

export interface ContentValidationIssue {
  code: ContentValidationCode;
  path: string;
  message: string;
}

export interface ContentBundle {
  exercises: PracticeExercise[];
  catalog: CatalogItem[];
  lessons: Lesson[];
  learningPaths: LearningPath[];
  prerequisites: Record<string, string[]>;
  chords: Chord[];
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const STANDARD_TUNING: readonly number[] = [64, 59, 55, 50, 45, 40] satisfies typeof STANDARD_TUNING_MIDI;

function add(issues: ContentValidationIssue[], code: ContentValidationCode, path: string, message: string) {
  issues.push({ code, path, message });
}

function validateStableIds(entries: { id: string }[], path: string, issues: ContentValidationIssue[]) {
  const seen = new Set<string>();
  for (const [index, entry] of entries.entries()) {
    const entryPath = `${path}[${index}].id`;
    if (!SLUG.test(entry.id)) add(issues, 'invalid-id', entryPath, `"${entry.id || '(boş)'}" kalıcı bir kebab-case kimlik olmalı.`);
    if (seen.has(entry.id)) add(issues, 'duplicate-id', entryPath, `"${entry.id}" kimliği ${path} içinde birden fazla kez kullanılmış.`);
    seen.add(entry.id);
  }
}

export function findDependencyCycles(prerequisites: Record<string, string[]>): string[][] {
  const cycles: string[][] = [];
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const stack: string[] = [];
  const signatures = new Set<string>();
  const visit = (id: string) => {
    if (visiting.has(id)) {
      const start = stack.indexOf(id);
      const cycle = [...stack.slice(start), id];
      const signature = [...new Set(cycle.slice(0, -1))].sort().join('|');
      if (!signatures.has(signature)) { signatures.add(signature); cycles.push(cycle); }
      return;
    }
    if (visited.has(id)) return;
    visiting.add(id); stack.push(id);
    for (const dependency of prerequisites[id] ?? []) visit(dependency);
    stack.pop(); visiting.delete(id); visited.add(id);
  };
  Object.keys(prerequisites).forEach(visit);
  return cycles;
}

function validateNote(note: NoteEvent, exercise: PracticeExercise, index: number, issues: ContentValidationIssue[]) {
  const path = `exercise:${exercise.id}.notes[${index}]`;
  const calibration = guitarCalibrations[exercise.guitar];
  if (!SLUG.test(note.id)) add(issues, 'invalid-id', `${path}.id`, `Nota kimliği "${note.id || '(boş)'}" kalıcı bir kebab-case kimlik olmalı.`);
  if (!Number.isInteger(note.midi) || note.midi < 0 || note.midi > 127) add(issues, 'invalid-midi', `${path}.midi`, `${note.id}: MIDI 0–127 arasında tam sayı olmalı; alınan ${note.midi}.`);
  if (!Number.isInteger(note.string) || note.string < 1 || note.string > 6 || !Number.isInteger(note.fret) || note.fret < 0 || note.fret > calibration.fretCount) {
    add(issues, 'invalid-position', path, `${note.id}: tel 1–6, perde 0–${calibration.fretCount} aralığında olmalı; alınan tel ${note.string}, perde ${note.fret}.`);
  } else {
    const expectedMidi = STANDARD_TUNING[note.string - 1] + note.fret;
    if (note.midi !== expectedMidi) add(issues, 'tuning-mismatch', `${path}.midi`, `${note.id}: standart EADGBE akordunda tel ${note.string}, perde ${note.fret} MIDI ${expectedMidi} üretir; ${note.midi} değil.`);
    for (const leftHanded of [false, true]) {
      const mapped = mapFretboardPosition(calibration, note.string, note.fret, leftHanded).position;
      if (!mapped.every(Number.isFinite)) add(issues, 'invalid-handed-position', path, `${note.id}: ${leftHanded ? 'solak' : 'standart'} fretboard konumu sonlu koordinat üretmiyor.`);
    }
  }
  if (!Number.isFinite(note.startMs) || note.startMs < 0 || !Number.isFinite(note.durationMs) || note.durationMs <= 0 || note.startMs + note.durationMs > exercise.durationMs) {
    add(issues, 'invalid-timing', path, `${note.id}: başlangıç ${note.startMs} ms ve süre ${note.durationMs} ms, 0–${exercise.durationMs} ms egzersiz aralığında olmalı.`);
  }
  if (!Number.isFinite(note.velocity) || note.velocity < 0 || note.velocity > 1) add(issues, 'invalid-metadata', `${path}.velocity`, `${note.id}: velocity 0–1 arasında olmalı.`);
}

export function collectExerciseIssues(exercise: PracticeExercise): ContentValidationIssue[] {
  const issues: ContentValidationIssue[] = [];
  if (!SLUG.test(exercise.id)) add(issues, 'invalid-id', `exercise:${exercise.id}.id`, `Egzersiz kimliği "${exercise.id || '(boş)'}" kalıcı bir kebab-case kimlik olmalı.`);
  if (!Number.isFinite(exercise.bpm) || exercise.bpm < 30 || exercise.bpm > 240) add(issues, 'invalid-bpm', `exercise:${exercise.id}.bpm`, `${exercise.id}: BPM 30–240 arasında olmalı; alınan ${exercise.bpm}.`);
  if (!Number.isFinite(exercise.durationMs) || exercise.durationMs <= 0) add(issues, 'invalid-duration', `exercise:${exercise.id}.durationMs`, `${exercise.id}: süre pozitif ve sonlu olmalı.`);
  if (!exercise.notes.length) add(issues, 'invalid-tab', `exercise:${exercise.id}.notes`, `${exercise.id}: TAB/pratik gösterimi için en az bir NoteEvent gerekli.`);
  validateStableIds(exercise.notes, `exercise:${exercise.id}.notes`, issues);
  exercise.notes.forEach((note, index) => validateNote(note, exercise, index, issues));
  exercise.notes.forEach((note, index) => {
    if (index > 0 && note.startMs < exercise.notes[index - 1].startMs) add(issues, 'unordered-events', `exercise:${exercise.id}.notes[${index}]`, `${note.id}: nota olayları startMs sırasıyla yazılmalı; otomatik sıralama yapılmaz.`);
    for (const previous of exercise.notes.slice(0, index)) {
      if (previous.string === note.string && previous.startMs + previous.durationMs > note.startMs) add(issues, 'overlapping-note', `exercise:${exercise.id}.notes[${index}]`, `${note.id}: ${previous.id} ile tel ${note.string} üzerinde çakışıyor.`);
      if (previous.string === note.string && previous.startMs === note.startMs) add(issues, 'invalid-tab', `exercise:${exercise.id}.notes[${index}]`, `${note.id}: aynı TAB anında tel ${note.string} için birden fazla perde tanımlanamaz.`);
    }
  });
  return issues;
}

function validateChordStrums(item: CatalogItem, issues: ContentValidationIssue[]) {
  for (const [index, strum] of (item.strums ?? []).entries()) {
    let chord: Chord;
    try { chord = getChord(strum.chordId); } catch { add(issues, 'missing-reference', `catalog:${item.id}.strums[${index}]`, `${item.id}: "${strum.chordId}" akoru bulunamadı.`); continue; }
    const expected = getSoundingStrings(chord).map((position, pitchIndex) => ({ ...position, midi: getChordMidi(chord)[pitchIndex] }));
    const window = item.exercise.notes.filter((note) => note.startMs >= strum.startMs && note.startMs <= strum.startMs + 150);
    for (const note of expected) if (!window.some((candidate) => candidate.string === note.string && candidate.fret === note.fret && candidate.midi === note.midi)) {
      add(issues, 'chord-note-mismatch', `catalog:${item.id}.strums[${index}]`, `${item.id}: ${strum.startMs} ms ${chord.symbol} vuruşunda tel ${note.string}, perde ${note.fret}, MIDI ${note.midi} NoteEvent'i eksik.`);
    }
  }
}

export function validateContentBundle(bundle: ContentBundle): ContentValidationIssue[] {
  const issues: ContentValidationIssue[] = [];
  validateStableIds(bundle.exercises, 'exercises', issues); validateStableIds(bundle.catalog, 'catalog', issues); validateStableIds(bundle.lessons, 'lessons', issues); validateStableIds(bundle.learningPaths, 'learningPaths', issues); validateStableIds(bundle.chords, 'chords', issues);
  const lessonIds = new Set(bundle.lessons.map((lesson) => lesson.id));
  const exerciseIds = new Set(bundle.exercises.map((exercise) => exercise.id));
  const chordIds = new Set(bundle.chords.map((chord) => chord.id));
  for (const exercise of bundle.exercises) issues.push(...collectExerciseIssues(exercise));
  for (const item of bundle.catalog) {
    const path = `catalog:${item.id}`;
    if (!item.title.trim() || !item.description.trim() || !item.tags.length || !item.compatibleGuitars.length) add(issues, 'invalid-metadata', path, `${item.id}: başlık, açıklama, etiket ve gitar uyumluluğu zorunlu.`);
    if (item.bpm !== item.exercise.bpm || item.durationMs !== item.exercise.durationMs) add(issues, 'invalid-duration', path, `${item.id}: katalog BPM/süre değerleri bağlı egzersizle aynı olmalı.`);
    if (!exerciseIds.has(item.exercise.id)) add(issues, 'missing-reference', `${path}.exercise`, `${item.id}: bağlı egzersiz ${item.exercise.id} doğrulama paketinde yok.`);
    if (!item.compatibleGuitars.includes(item.exercise.guitar)) add(issues, 'incompatible-guitar', `${path}.compatibleGuitars`, `${item.id}: egzersiz gitarı ${item.exercise.guitar} uyumluluk listesinde yok.`);
    if (item.lessonId && !lessonIds.has(item.lessonId)) add(issues, 'missing-reference', `${path}.lessonId`, `${item.id}: ders ${item.lessonId} bulunamadı.`);
    for (const id of item.chordIds ?? []) if (!chordIds.has(id)) add(issues, 'missing-reference', `${path}.chordIds`, `${item.id}: akor ${id} bulunamadı.`);
    for (const guitar of item.compatibleGuitars) for (const note of item.exercise.notes) if (!resolveSampleDescriptor(guitar, note.midi, note.velocity)) add(issues, 'missing-asset', path, `${item.id}: ${guitar} için MIDI ${note.midi} çevrimdışı ses örneği yok.`);
    validateChordStrums(item, issues);
  }
  for (const lesson of bundle.lessons) {
    if (!lesson.steps.some((step) => step.interaction === 'practice')) add(issues, 'invalid-lesson', `lesson:${lesson.id}.steps`, `${lesson.id}: en az bir anlamlı practice adımı gerekli.`);
    if (!exerciseIds.has(lesson.exercise.id)) add(issues, 'missing-reference', `lesson:${lesson.id}.exercise`, `${lesson.id}: egzersiz ${lesson.exercise.id} doğrulama paketinde yok.`);
  }
  for (const path of bundle.learningPaths) for (const lessonId of path.lessonIds) if (!lessonIds.has(lessonId)) add(issues, 'missing-reference', `learningPath:${path.id}.lessonIds`, `${path.id}: ders ${lessonId} bulunamadı.`);
  for (const lesson of bundle.lessons) {
    if (!(lesson.id in bundle.prerequisites)) add(issues, 'missing-reference', `prerequisites.${lesson.id}`, `${lesson.id}: ön koşul kaydı eksik; ön koşulsuz dersler [] kullanmalı.`);
    for (const dependency of bundle.prerequisites[lesson.id] ?? []) if (!lessonIds.has(dependency)) add(issues, 'missing-reference', `prerequisites.${lesson.id}`, `${lesson.id}: ön koşul ${dependency} bulunamadı.`);
  }
  for (const cycle of findDependencyCycles(bundle.prerequisites)) add(issues, 'dependency-cycle', 'prerequisites', `Döngüsel ders bağımlılığı: ${cycle.join(' → ')}.`);
  return issues;
}

export function assertValidContent(bundle: ContentBundle) {
  const issues = validateContentBundle(bundle);
  if (issues.length) throw new Error(`İçerik doğrulaması ${issues.length} sorun buldu:\n${issues.map((issue) => `- [${issue.code}] ${issue.path}: ${issue.message}`).join('\n')}`);
  return true;
}
