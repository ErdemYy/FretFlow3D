import type { CatalogItem } from '@/features/catalog/types';
import { getChord } from '@/features/learning/chords';
import { chordEvents } from '@/features/learning/exerciseFactory';
import type { Lesson, LessonStep } from '@/features/learning/types';
import type { NoteEvent, PracticeExercise } from '@/features/practice/types';
import type { Difficulty, GuitarType } from '@/types';
import { collectExerciseIssues } from './validation';
import { FRETFLOW_ORIGINAL_RIGHTS } from '@/features/catalog/rights';

export interface PositionEvent { string: number; fret: number; beats?: number; durationBeats?: number; velocity?: number }
export interface ExerciseDraft { id: string; title: string; subtitle: string; bpm: number; guitar: GuitarType; events: PositionEvent[] }
const tuning = [64, 59, 55, 50, 45, 40] as const;

export function createExerciseFromPositions(draft: ExerciseDraft): PracticeExercise {
  const beatMs = 60000 / draft.bpm;
  let cursorBeats = 0;
  const notes: NoteEvent[] = draft.events.map((event, index) => {
    const startBeats = event.beats ?? cursorBeats;
    const durationBeats = event.durationBeats ?? 0.72;
    cursorBeats = Math.max(cursorBeats + 1, startBeats + durationBeats);
    return { id: `${draft.id}-note-${index + 1}`, string: event.string, fret: event.fret, midi: tuning[event.string - 1] + event.fret, startMs: Math.round(startBeats * beatMs), durationMs: Math.round(durationBeats * beatMs), velocity: event.velocity ?? 0.8 };
  });
  const exercise: PracticeExercise = { id: draft.id, title: draft.title, subtitle: draft.subtitle, bpm: draft.bpm, guitar: draft.guitar, durationMs: Math.ceil(Math.max(beatMs, ...notes.map((note) => note.startMs + note.durationMs)) + beatMs * 0.25), notes };
  const issues = collectExerciseIssues(exercise);
  if (issues.length) throw new Error(issues.map((issue) => `${issue.path}: ${issue.message}`).join('\n'));
  return exercise;
}

export function createRhythmExercise(input: Omit<ExerciseDraft, 'events'> & { chordIds: string[]; beatsPerChord?: number }): PracticeExercise {
  const beatMs = 60000 / input.bpm; const beatsPerChord = input.beatsPerChord ?? 1;
  const notes = input.chordIds.flatMap((id, index) => chordEvents(getChord(id), Math.round(index * beatsPerChord * beatMs), `${input.id}-chord-${index + 1}`, Math.round(beatMs * beatsPerChord * 0.8)));
  const exercise: PracticeExercise = { id: input.id, title: input.title, subtitle: input.subtitle, bpm: input.bpm, guitar: input.guitar, durationMs: Math.ceil(input.chordIds.length * beatsPerChord * beatMs + beatMs * 0.25), notes };
  const issues = collectExerciseIssues(exercise); if (issues.length) throw new Error(issues.map((issue) => issue.message).join('\n')); return exercise;
}

export function createStructuredLesson(input: { id: string; pathId: string; title: string; description: string; objectives: string[]; durationMinutes: number; exercise: PracticeExercise; steps?: LessonStep[] }): Lesson {
  const steps = input.steps ?? [
    { id: `${input.id}-inspect`, title: 'Hazırla', instruction: 'Gitar ve TAB konumunu incele.', interaction: 'inspect' },
    { id: `${input.id}-practice`, title: 'Çalış', instruction: 'Egzersizi PracticeTimeline ile yavaş tempoda uygula.', interaction: 'practice' },
    { id: `${input.id}-check`, title: 'Değerlendir', instruction: 'Çalışmayı tamamladığını öz bildirimle işaretle.', interaction: 'self-check' },
  ];
  return { ...input, steps };
}

export function createCatalogMetadata(input: { id: string; title: string; description: string; exercise: PracticeExercise; category: CatalogItem['category']; difficulty?: Difficulty; compatibleGuitars?: GuitarType[]; tags: string[]; musicalKey: string; collection?: string }): CatalogItem {
  return { id: input.id, title: input.title, composer: 'FretFlow 3D', description: input.description, exercise: input.exercise, category: input.category, difficulty: input.difficulty ?? 'Başlangıç', compatibleGuitars: input.compatibleGuitars ?? [input.exercise.guitar], tags: input.tags, musicalKey: input.musicalKey, collection: input.collection ?? 'FretFlow içerik aracı', bpm: input.exercise.bpm, durationMs: input.exercise.durationMs, accent: 'violet', suggestedSpeed: 0.5, publicationState: 'published', availableContent: ['metadata', 'tab', 'timeline', 'sample-playback'], rights: FRETFLOW_ORIGINAL_RIGHTS };
}
