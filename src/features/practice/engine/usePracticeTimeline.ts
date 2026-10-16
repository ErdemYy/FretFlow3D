import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { COUNTDOWN_MS, PracticeTimeline } from './PracticeTimeline';
import type { NoteEvent, PlaybackSpeed, PracticeExercise, TimelineSnapshot } from '../types';
import { getMetronomeBeatsForTimelineStep } from './metronome';

interface Options { exercise: PracticeExercise; metronome: boolean; onNotes: (notes: NoteEvent[]) => void; onBeat: (accent: boolean) => void }

export function usePracticeTimeline({ exercise, metronome, onNotes, onBeat }: Options) {
  const [engine] = useState(() => new PracticeTimeline(exercise.durationMs, exercise.notes));
  const [snapshot, setSnapshot] = useState<TimelineSnapshot>(() => engine.getSnapshot());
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
      if (result.due.length) callbacksRef.current.onNotes(result.due);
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
    action(engine); const next = engine.getSnapshot(); previousPosition.current = next.positionMs; previousCycle.current = next.cycle; setSnapshot(next);
  }, [engine]);

  return {
    snapshot,
    getMusicalTime: useCallback(() => engine.getPositionMs(), [engine]),
    getTimelineSnapshot: useCallback(() => engine.getSnapshot(), [engine]),
    playPause: useCallback(() => act((engine) => { const status = engine.getSnapshot().status; if (status === 'paused') engine.resume(); else if (status === 'playing' || status === 'countdown') engine.pause(); else engine.play(); }), [act]),
    restart: useCallback(() => act((engine) => engine.restart()), [act]),
    stop: useCallback(() => act((engine) => engine.stop()), [act]),
    seek: useCallback((ms: number) => act((engine) => engine.seek(ms)), [act]),
    setSpeed: useCallback((speed: PlaybackSpeed) => act((engine) => engine.setSpeed(speed)), [act]),
    setLoop: useCallback((loop: { startMs: number; endMs: number } | null) => act((engine) => engine.setLoop(loop)), [act]),
  };
}
