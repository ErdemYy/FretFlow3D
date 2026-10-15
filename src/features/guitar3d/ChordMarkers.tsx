/* eslint-disable react/no-unknown-property */
import { useMemo } from 'react';
import { mapFretboardPosition } from './fretboardMapping';
import type { GuitarModelDefinition } from './types';
import type { Chord } from '@/types';

const segments: Record<number, number[]> = { 1: [1, 2], 2: [0, 1, 6, 4, 3], 3: [0, 1, 6, 2, 3], 4: [5, 6, 1, 2] };
const segmentTransforms = [
  { position: [0, 0.022, 0] as [number, number, number], rotation: [0, 0, 0] as [number, number, number] },
  { position: [0.015, 0.011, 0] as [number, number, number], rotation: [0, 0, Math.PI / 2] as [number, number, number] },
  { position: [0.015, -0.011, 0] as [number, number, number], rotation: [0, 0, Math.PI / 2] as [number, number, number] },
  { position: [0, -0.022, 0] as [number, number, number], rotation: [0, 0, 0] as [number, number, number] },
  { position: [-0.015, -0.011, 0] as [number, number, number], rotation: [0, 0, Math.PI / 2] as [number, number, number] },
  { position: [-0.015, 0.011, 0] as [number, number, number], rotation: [0, 0, Math.PI / 2] as [number, number, number] },
  { position: [0, 0, 0] as [number, number, number], rotation: [0, 0, 0] as [number, number, number] },
];

function FingerDigit({ value }: { value: number }) {
  return <group position={[0, 0, 0.051]}>{(segments[value] ?? []).map((segment) => <mesh key={segment} {...segmentTransforms[segment]}><boxGeometry args={[0.021, 0.004, 0.003]} /><meshBasicMaterial color="#FFFFFF" /></mesh>)}</group>;
}

function MutedMark() { return <group position={[0, 0, 0.045]} rotation={[0, 0, Math.PI / 4]}><mesh><boxGeometry args={[0.055, 0.009, 0.008]} /><meshBasicMaterial color="#FFCF66" /></mesh><mesh rotation={[0, 0, Math.PI / 2]}><boxGeometry args={[0.055, 0.009, 0.008]} /><meshBasicMaterial color="#FFCF66" /></mesh></group>; }

export function ChordMarkers({ calibration, chord, leftHanded = false }: { calibration: GuitarModelDefinition; chord: Chord; leftHanded?: boolean }) {
  const markers = useMemo(() => chord.strings.map((item) => ({ item, target: mapFretboardPosition(calibration, item.string, item.fret ?? 0, leftHanded) })), [calibration, chord, leftHanded]);
  return <group>{markers.map(({ item, target }) => <group key={item.string} position={target.position}>
    {item.fret === null ? <MutedMark /> : item.fret === 0 ? <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.035, 0.008, 10, 24]} /><meshStandardMaterial color="#18C8FF" emissive="#8B5CF6" emissiveIntensity={1.5} /></mesh> : <><mesh><sphereGeometry args={[0.055, 18, 18]} /><meshStandardMaterial color={item.finger === 1 ? '#18C8FF' : item.finger === 2 ? '#A970FF' : item.finger === 3 ? '#FFCF66' : '#16E0C1'} emissive="#8B5CF6" emissiveIntensity={1.35} roughness={0.25} /></mesh><FingerDigit value={item.finger} /></>}
  </group>)}</group>;
}
