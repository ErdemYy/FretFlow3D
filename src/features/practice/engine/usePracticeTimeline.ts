import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { COUNTDOWN_MS, PracticeTimeline } from './PracticeTimeline';
import type { NoteEvent, NoteVisualOccurrence, PlaybackSpeed, PracticeExercise, TimelineSnapshot } from '../types';
import { getMetronomeBeatsForTimelineStep } from './metronome';

interface Options { exercise: PracticeExercise; metronome: boolean; onNotes: (notes: NoteEvent[]) => void; onBeat: (accent: boolean) => void }

export function usePracticeTimeline({ exercise, metronome, onNotes, onBeat }: Options) {
  const [engine] = useState(() => new PracticeTimeline(exercise.durationMs, exercise.notes));
  const [snapshot, setSnapshot] = useState<TimelineSnapshot>(() => engine.getSnapshot());
  const [visualEvents, setVisualEvents] = useState<NoteVisualOccurrence[]>([]);
  const [latestVisualEvent, setLatestVisualEvent] = useState<NoteVisualOccurrence | null>(null);
  const visualSequence = useRef(0);
  const metronomeRef = useRef(metronome);
  const callbacksRef = useRef({ onNotes, onBeat });
  const previousPosition = useRef(-COUNTDOWN_MS);
  const previousCycle = useRef(snapshot.cycle);
  const lastUiUpdate = useRef(0);
  const lastStatus = useRef(snapshot.status);

  useEffect(() => { metronomeRef.current = metronome; }, [metronome]);
  useEffect(() => { callbacksRef.current = { onNotes, onBeat }; }, [onBeat, onNotes]);

  useEffect(() => {
    engine.setDuration(exercise.durationMs, exercise.notes);
    previousPosition.current = -COUNTDOWN_MS;
    let frame = 0;
    const animate = (now: number) => {
      const result = engine.tick();
      if (result.snapshot.cycle !== previousCycle.current) {
        setVisualEvents([]);
        setLatestVisualEvent(null);
      }
      if (result.due.length) {
        const occurrences = result.due.map((note) => ({
          occurrenceId: `${result.snapshot.cycle}:${note.id}:${note.startMs}:${visualSequence.current++}`,
          note,
          cycle: result.snapshot.cycle,
          triggeredAtMs: result.snapshot.positionMs,
          source: 'timeline' as const,
        }));
        setVisualEvents((current) => [...current.filter((event) => event.cycle === result.snapshot.cycle), ...occurrences].slice(-48));
        setLatestVisualEvent(occurrences.at(-1) ?? null);
        callbacksRef.current.onNotes(result.due);
      }
      if (metronomeRef.current) getMetronomeBeatsForTimelineStep(previousPosition.current, previousCycle.current, result.snapshot, exercise.bpm).forEach((beat) => callbacksRef.current.onBeat(beat % 4 === 0));
      previousPosition.current = result.snapshot.positionMs;
      previousCycle.current = result.snapshot.cycle;
      if (now - lastUiUpdate.current >= 40 || result.snapshot.status !== lastStatus.current) { lastUiUpdate.current = now; lastStatus.current = result.snapshot.status; setSnapshot(result.snapshot); }
      frame = requestAnimationFrame(animate);
    };
    engine.play();
    frame = requestAnimationFrame(animate);
    const subscription = AppState.addEventListener('change', (state) => { if (state !== 'active') engine.pause(); });
    return () => { cancelAnimationFrame(frame); subscription.remove(); engine.stop(); };
  }, [engine, exercise.bpm, exercise.durationMs, exercise.id, exercise.notes]);

  const act = useCallback((action: (engine: PracticeTimeline) => void) => {
    const priorCycle = engine.getSnapshot().cycle;
    action(engine); const next = engine.getSnapshot();
    if (next.cycle !== priorCycle) { setVisualEvents([]); setLatestVisualEvent(null); }
    previousPosition.current = next.positionMs; previousCycle.current = next.cycle; setSnapshot(next);
  }, [engine]);

  const triggerVisualTest = useCallback((note: NoteEvent) => {
    const current = engine.getSnapshot();
    const occurrence: NoteVisualOccurrence = {
      occurrenceId: `${current.cycle}:dev:${note.id}:${visualSequence.current++}`,
      note,
      cycle: current.cycle,
      triggeredAtMs: current.positionMs,
      source: 'development-test',
    };
    setVisualEvents((events) => [...events.filter((event) => event.cycle === current.cycle), occurrence].slice(-48));
    setLatestVisualEvent(occurrence);
  }, [engine]);

  return {
    snapshot,
    visualEvents,
    latestVisualEvent,
    getMusicalTime: useCallback(() => engine.getPositionMs(), [engine]),
    getTimelineSnapshot: useCallback(() => engine.getSnapshot(), [engine]),
    playPause: useCallback(() => act((engine) => { const status = engine.getSnapshot().status; if (status === 'paused') engine.resume(); else if (status === 'playing' || status === 'countdown') engine.pause(); else engine.play(); }), [act]),
    restart: useCallback(() => act((engine) => engine.restart()), [act]),
    stop: useCallback(() => act((engine) => engine.stop()), [act]),
    seek: useCallback((ms: number) => act((engine) => engine.seek(ms)), [act]),
    setSpeed: useCallback((speed: PlaybackSpeed) => act((engine) => engine.setSpeed(speed)), [act]),
    setLoop: useCallback((loop: { startMs: number; endMs: number } | null) => act((engine) => engine.setLoop(loop)), [act]),
    triggerVisualTest,
  };
}
