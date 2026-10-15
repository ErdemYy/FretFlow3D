import type { GuitarCalibration } from '@/features/guitar3d/types';
import type { NoteEvent, PracticeExercise } from '../types';

const OPEN_STRING_MIDI = [64, 59, 55, 50, 45, 40] as const;

export function validateNoteEvent(note: NoteEvent, calibration: GuitarCalibration) {
  if (!note.id) throw new Error('Nota kimliği boş olamaz.');
  if (!Number.isInteger(note.string) || note.string < 1 || note.string > 6) throw new Error(`${note.id}: tel 1–6 arasında olmalı.`);
  if (!Number.isInteger(note.fret) || note.fret < 0 || note.fret > calibration.fretCount) throw new Error(`${note.id}: perde 0–${calibration.fretCount} arasında olmalı.`);
  if (OPEN_STRING_MIDI[note.string - 1] + note.fret !== note.midi) throw new Error(`${note.id}: MIDI değeri tel/perde ile eşleşmiyor.`);
  if (note.startMs < 0 || note.durationMs <= 0) throw new Error(`${note.id}: zaman değerleri geçersiz.`);
  if (note.velocity < 0 || note.velocity > 1) throw new Error(`${note.id}: velocity 0–1 arasında olmalı.`);
  return true;
}

export function validateExercise(exercise: PracticeExercise, calibration: GuitarCalibration) {
  const ids = new Set<string>();
  exercise.notes.forEach((note) => {
    validateNoteEvent(note, calibration);
    if (ids.has(note.id)) throw new Error(`${note.id}: yinelenen nota kimliği.`);
    ids.add(note.id);
    if (note.startMs + note.durationMs > exercise.durationMs) throw new Error(`${note.id}: egzersiz süresini aşıyor.`);
  });
  return true;
}
