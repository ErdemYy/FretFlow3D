/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber/native';
import { Group, MeshBasicMaterial, Quaternion, Vector3 } from 'three';
import { getFretboardSceneFrame, mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import type { CameraView, GuitarCalibration } from '@/features/guitar3d/types';
import { colors } from '@/theme/tokens';
import { getNoteAnimation } from '../engine/noteAnimation';
import { getTriggeredInstrumentEffectState, VISUAL_RELEASE_MS } from '../engine/instrumentEffects';
import type { NoteEvent, NoteVisualOccurrence } from '../types';

interface NoteHighwayProps {
  calibration: GuitarCalibration;
  notes: NoteEvent[];
  visualEvents: NoteVisualOccurrence[];
  getMusicalTime: () => number;
  leftHanded?: boolean;
  reduceMotion?: boolean;
  cameraView: CameraView;
  onEventsReceivedChange?: (count: number) => void;
  onActiveCountChange?: (count: number) => void;
}

function UpcomingNote({ calibration, note, getMusicalTime, leftHanded, reduceMotion, cameraView }: NoteHighwayProps & { note: NoteEvent }) {
  const group = useRef<Group>(null);
  const material = useRef<MeshBasicMaterial>(null);
  const target = useMemo(() => mapFretboardPosition(calibration, note.string, note.fret, leftHanded).position, [calibration, leftHanded, note.fret, note.string]);
  const scaleBoost = cameraView === 'full' ? 1.45 : 1;

  useFrame(() => {
    const state = getNoteAnimation(note, target, getMusicalTime(), undefined, leftHanded);
    if (!group.current || !material.current) return;
    group.current.visible = state.phase === 'approach';
    group.current.position.fromArray(reduceMotion ? target : state.position);
    group.current.scale.setScalar((reduceMotion ? 1 : state.scale) * scaleBoost);
    material.current.opacity = state.opacity * 0.72;
  });

  return <group ref={group} visible={false}>
    <mesh renderOrder={18}>
      <sphereGeometry args={[0.082, 16, 16]} />
      <meshBasicMaterial ref={material} transparent depthTest={false} depthWrite={false} color={colors.violetBright} toneMapped={false} />
    </mesh>
  </group>;
}

function TriggeredNoteEffect({ calibration, occurrence, getMusicalTime, leftHanded, reduceMotion, cameraView }: Omit<NoteHighwayProps, 'notes' | 'visualEvents'> & { occurrence: NoteVisualOccurrence }) {
  const effectGroup = useRef<Group>(null);
  const ringGroup = useRef<Group>(null);
  const stringGroup = useRef<Group>(null);
  const risingGroup = useRef<Group>(null);
  const ringMaterial = useRef<MeshBasicMaterial>(null);
  const haloMaterial = useRef<MeshBasicMaterial>(null);
  const trailMaterial = useRef<MeshBasicMaterial>(null);
  const particleMaterials = useRef<(MeshBasicMaterial | null)[]>([]);
  const note = occurrence.note;
  const frame = useMemo(() => getFretboardSceneFrame(calibration), [calibration]);
  const geometry = useMemo(() => {
    const target = new Vector3(...mapFretboardPosition(calibration, note.string, note.fret, leftHanded).position);
    const normal = new Vector3(...frame.surfaceNormal);
    const lateral = new Vector3(...frame.lateral);
    const lift = cameraView === 'full' ? 0.09 : 0.055;
    const origin = target.clone().addScaledVector(normal, lift);
    const ringQuaternion = new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), normal);
    return { origin, normal, lateral, ringQuaternion };
  }, [calibration, cameraView, frame.lateral, frame.surfaceNormal, leftHanded, note.fret, note.string]);
  const visibilityScale = cameraView === 'full' ? 1.65 : 1.08;

  useFrame(() => {
    const elapsedMs = (getMusicalTime() - occurrence.triggeredAtMs) * (occurrence.source === 'development-test' ? 0.25 : 1);
    const effect = getTriggeredInstrumentEffectState(elapsedMs, note.string, reduceMotion);
    if (!effectGroup.current || !ringGroup.current || !stringGroup.current || !risingGroup.current || !ringMaterial.current || !haloMaterial.current || !trailMaterial.current) return;
    ringGroup.current.visible = effect.impactVisible;
    ringGroup.current.scale.setScalar(effect.impactScale * visibilityScale);
    stringGroup.current.visible = effect.vibrationStrength > 0;
    stringGroup.current.position.copy(geometry.lateral).multiplyScalar(effect.vibrationOffset);
    stringGroup.current.scale.set(1 + effect.vibrationStrength * 0.28, 1, 1);
    risingGroup.current.visible = effect.visible;
    risingGroup.current.position.set(0, effect.riseProgress * 0.42 * visibilityScale, 0).addScaledVector(geometry.normal, effect.riseProgress * 0.22);
    risingGroup.current.scale.setScalar(visibilityScale * (1 + effect.releaseProgress * 0.18));
    ringMaterial.current.opacity = effect.impactOpacity;
    haloMaterial.current.opacity = effect.impactOpacity * 0.32;
    trailMaterial.current.opacity = effect.releaseOpacity * 0.72;
    particleMaterials.current.forEach((material, index) => {
      if (material) material.opacity = effect.releaseOpacity * (0.72 - index * 0.1);
    });
  });

  return <group ref={effectGroup} position={geometry.origin.toArray()}>
    <group ref={ringGroup} quaternion={geometry.ringQuaternion}>
      <mesh renderOrder={30} frustumCulled={false}>
        <torusGeometry args={[0.14, 0.026, 10, 32]} />
        <meshBasicMaterial ref={ringMaterial} transparent depthTest={false} depthWrite={false} color={colors.cyan} toneMapped={false} />
      </mesh>
      <mesh renderOrder={29} frustumCulled={false} scale={1.18}>
        <ringGeometry args={[0.115, 0.19, 32]} />
        <meshBasicMaterial ref={haloMaterial} transparent depthTest={false} depthWrite={false} color={colors.cyan} toneMapped={false} />
      </mesh>
    </group>
    <group ref={stringGroup}>
      <mesh renderOrder={31} frustumCulled={false} scale={[0.022 * visibilityScale, 0.34 * visibilityScale, 0.022 * visibilityScale]}>
        <boxGeometry />
        <meshBasicMaterial transparent depthTest={false} depthWrite={false} opacity={0.96} color={colors.white} toneMapped={false} />
      </mesh>
    </group>
    <group ref={risingGroup}>
      <mesh renderOrder={28} frustumCulled={false}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshBasicMaterial depthTest={false} depthWrite={false} color={colors.violetBright} toneMapped={false} />
      </mesh>
      <mesh renderOrder={29} frustumCulled={false} scale={0.38}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial depthTest={false} depthWrite={false} color={colors.white} toneMapped={false} />
      </mesh>
      <mesh renderOrder={27} frustumCulled={false} position={[0, -0.17, 0]} scale={[0.026, 0.25, 0.026]}>
        <boxGeometry />
        <meshBasicMaterial ref={trailMaterial} transparent depthTest={false} depthWrite={false} color={colors.violet} toneMapped={false} />
      </mesh>
      {[-1, 0, 1].map((offset, index) => <mesh key={offset} renderOrder={32} frustumCulled={false} position={[offset * 0.085, 0.04 + index * 0.05, 0.025]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial ref={(material) => { particleMaterials.current[index] = material; }} transparent depthTest={false} depthWrite={false} opacity={0} color={colors.gold} toneMapped={false} />
      </mesh>)}
    </group>
  </group>;
}

export function NoteHighway(props: NoteHighwayProps) {
  const lastReportedCount = useRef(-1);
  const { onEventsReceivedChange, visualEvents } = props;
  useEffect(() => { onEventsReceivedChange?.(visualEvents.length); }, [onEventsReceivedChange, visualEvents.length]);
  useFrame(() => {
    if (!props.onActiveCountChange) return;
    const musicalTime = props.getMusicalTime();
    const count = props.visualEvents.filter((event) => {
      const duration = event.source === 'development-test' ? VISUAL_RELEASE_MS * 4 : VISUAL_RELEASE_MS;
      return musicalTime >= event.triggeredAtMs && musicalTime < event.triggeredAtMs + duration;
    }).length;
    if (count === lastReportedCount.current) return;
    lastReportedCount.current = count;
    props.onActiveCountChange(count);
  });
  return <group>
    {props.notes.map((note, index) => <UpcomingNote key={`${index}:${note.id}:${note.startMs}`} {...props} note={note} />)}
    {props.visualEvents.map((occurrence) => <TriggeredNoteEffect key={occurrence.occurrenceId} {...props} occurrence={occurrence} />)}
  </group>;
}
