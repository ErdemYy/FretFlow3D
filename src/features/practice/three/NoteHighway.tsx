/* eslint-disable react/no-unknown-property */
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber/native';
import { Group, MeshStandardMaterial } from 'three';
import { mapFretboardPosition } from '@/features/guitar3d/fretboardMapping';
import type { GuitarCalibration } from '@/features/guitar3d/types';
import { colors } from '@/theme/tokens';
import { getNoteAnimation } from '../engine/noteAnimation';
import type { NoteEvent } from '../types';

interface NoteHighwayProps { calibration: GuitarCalibration; notes: NoteEvent[]; getMusicalTime: () => number; leftHanded?: boolean }

function HighwayNote({ calibration, note, getMusicalTime, leftHanded }: NoteHighwayProps & { note: NoteEvent }) {
  const group = useRef<Group>(null);
  const markerMaterial = useRef<MeshStandardMaterial>(null);
  const trailMaterial = useRef<MeshStandardMaterial>(null);
  const particleMaterials = useRef<(MeshStandardMaterial | null)[]>([]);
  const target = useMemo(() => mapFretboardPosition(calibration, note.string, note.fret, leftHanded).position, [calibration, leftHanded, note.fret, note.string]);

  useFrame(() => {
    const state = getNoteAnimation(note, target, getMusicalTime(), undefined, leftHanded);
    if (!group.current || !markerMaterial.current || !trailMaterial.current) return;
    group.current.visible = state.phase !== 'hidden'; group.current.position.fromArray(state.position); group.current.scale.setScalar(state.scale);
    markerMaterial.current.opacity = state.opacity;
    markerMaterial.current.color.set(state.phase === 'target' ? colors.cyan : colors.violetBright);
    markerMaterial.current.emissive.set(state.phase === 'target' ? colors.cyan : colors.violet);
    markerMaterial.current.emissiveIntensity = state.phase === 'target' ? 2.2 : 1.1;
    trailMaterial.current.opacity = state.phase === 'approach' ? state.opacity * 0.34 : state.phase === 'target' ? 0.85 : state.opacity * 0.25;
    particleMaterials.current.forEach((material) => { if (material) material.opacity = state.phase === 'release' ? state.opacity * 0.8 : 0; });
  });

  return <group ref={group} visible={false}>
    <mesh><sphereGeometry args={[0.075, 14, 14]} /><meshStandardMaterial ref={markerMaterial} transparent depthWrite={false} color={colors.violetBright} emissive={colors.violet} emissiveIntensity={1.1} roughness={0.3} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.105, 0.012, 8, 20]} /><meshStandardMaterial color={colors.cyan} emissive={colors.cyan} emissiveIntensity={1.4} roughness={0.35} /></mesh>
    <mesh position={[0, -0.2, -0.02]} scale={[0.025, 0.3, 0.025]}><boxGeometry /><meshStandardMaterial ref={trailMaterial} transparent depthWrite={false} color={colors.cyan} emissive={colors.violet} emissiveIntensity={1.1} roughness={0.4} /></mesh>
    {[-1, 0, 1].map((offset, index) => <mesh key={offset} position={[offset * 0.07, 0.09 + index * 0.04, 0.04]}><sphereGeometry args={[0.018, 6, 6]} /><meshStandardMaterial ref={(material) => { particleMaterials.current[index] = material; }} transparent depthWrite={false} opacity={0} color={colors.gold} emissive={colors.gold} emissiveIntensity={1.4} /></mesh>)}
  </group>;
}

export function NoteHighway(props: NoteHighwayProps) {
  return <group>{props.notes.map((note) => <HighwayNote key={note.id} {...props} note={note} />)}</group>;
}
