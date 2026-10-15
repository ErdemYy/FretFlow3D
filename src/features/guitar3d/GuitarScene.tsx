/* eslint-disable react-hooks/immutability, react/no-unknown-property */
import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber/native';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Color, Group, Mesh, Vector3 } from 'three';
import { colors } from '@/theme/tokens';
import { createModelTransform } from './fretboardMapping';
import { getCameraPreset } from './cameraPresets';
import { NoteHighway } from '@/features/practice/three/NoteHighway';
import type { NoteEvent } from '@/features/practice/types';
import type { GraphicsQuality, GuitarModelDefinition, SelectedNote, StudioMode } from './types';
import type { Chord } from '@/types';
import { ChordMarkers } from './ChordMarkers';

interface GuitarSceneProps {
  calibration: GuitarModelDefinition;
  mode: StudioMode;
  note: SelectedNote;
  rotation: { x: number; y: number };
  zoom: number;
  quality: GraphicsQuality;
  showTarget: boolean;
  practiceNotes?: NoteEvent[];
  getMusicalTime?: () => number;
  leftHanded?: boolean;
  chord?: Chord;
  onReady: () => void;
  onError: (error: Error) => void;
}

interface BoundaryProps { children: ReactNode; resetKey: string; onError: (error: Error) => void }
interface BoundaryState { error: Error | null }

class SceneErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error) { this.props.onError(error); }
  componentDidUpdate(previous: BoundaryProps) {
    if (previous.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null });
  }
  render() { return this.state.error ? null : this.props.children; }
}

function CameraRig({ calibration, mode, zoom }: Pick<GuitarSceneProps, 'calibration' | 'mode' | 'zoom'>) {
  const camera = useThree((state) => state.camera);
  const desiredPosition = useRef(new Vector3());
  const desiredTarget = useRef(new Vector3());
  const currentTarget = useRef(new Vector3());

  useFrame((_, delta) => {
    const preset = getCameraPreset(calibration, mode, zoom);
    desiredPosition.current.fromArray(preset.position);
    desiredTarget.current.fromArray(preset.target);
    const smoothing = 1 - Math.exp(-delta * 5.5);
    camera.position.lerp(desiredPosition.current, smoothing);
    currentTarget.current.lerp(desiredTarget.current, smoothing);
    camera.near = preset.near;
    camera.far = preset.far;
    camera.lookAt(currentTarget.current);
    camera.updateProjectionMatrix();
  });
  return null;
}

function NoteTarget({ note }: { note: SelectedNote }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const pulse = 1 + Math.sin(clock.elapsedTime * 4.5) * 0.1;
    group.current.scale.setScalar(pulse);
  });
  return <group ref={group} position={note.position}>
    <mesh>
      <sphereGeometry args={[0.055, 20, 20]} />
      <meshStandardMaterial color={colors.cyan} emissive={colors.violet} emissiveIntensity={2.4} roughness={0.22} metalness={0.1} />
    </mesh>
    <pointLight color={colors.cyan} intensity={1.5} distance={0.7} />
  </group>;
}

function GuitarModel({ calibration, rotation, note, showTarget, practiceNotes, getMusicalTime, leftHanded, chord, onReady }: Pick<GuitarSceneProps, 'calibration' | 'rotation' | 'note' | 'showTarget' | 'practiceNotes' | 'getMusicalTime' | 'leftHanded' | 'chord' | 'onReady'>) {
  const gltf = useLoader(GLTFLoader, calibration.asset as unknown as string) as GLTF;
  const transform = useMemo(() => createModelTransform(calibration), [calibration]);
  const clonedScene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.castShadow = true;
      object.receiveShadow = true;
      if (Array.isArray(object.material)) object.material = object.material.map((material) => material.clone());
      else object.material = object.material.clone();
    });
    return clone;
  }, [gltf.scene]);

  useLayoutEffect(() => { onReady(); }, [clonedScene, onReady]);
  useEffect(() => () => {
    clonedScene.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => material.dispose());
    });
  }, [clonedScene]);

  const center = transform.center.clone().multiplyScalar(-1);
  return <group rotation={[rotation.x, rotation.y, 0]}>
    <group quaternion={transform.rotation} scale={transform.scale}>
      <primitive object={clonedScene} position={center} />
    </group>
    {showTarget ? <NoteTarget note={note} /> : null}
    {chord ? <ChordMarkers calibration={calibration} chord={chord} leftHanded={leftHanded} /> : null}
    {practiceNotes && getMusicalTime ? <NoteHighway calibration={calibration} notes={practiceNotes} getMusicalTime={getMusicalTime} leftHanded={leftHanded} /> : null}
  </group>;
}

function SceneContent(props: GuitarSceneProps) {
  const keyLight = props.mode === 'Pratik' ? '#9A6BFF' : '#FFD39A';
  return <>
    <color attach="background" args={['#030812']} />
    <fog attach="fog" args={['#030812', 7, 13]} />
    <ambientLight intensity={0.72} color="#B9C9FF" />
    <directionalLight position={[3, 5, 5]} intensity={3.1} color={keyLight} castShadow={props.quality === 'Yüksek'} />
    <spotLight position={[-4, 2, 4]} intensity={4.2} angle={0.5} penumbra={0.8} color="#26BFFF" />
    <pointLight position={[2, -1, 2]} intensity={2} color="#7C3FFF" />
    <Suspense fallback={null}><GuitarModel {...props} /></Suspense>
    <CameraRig calibration={props.calibration} mode={props.mode} zoom={props.zoom} />
  </>;
}

export function GuitarScene(props: GuitarSceneProps) {
  const dpr = props.quality === 'Yüksek' ? 2 : props.quality === 'Orta' ? 1.5 : 1;
  return <SceneErrorBoundary resetKey={props.calibration.type} onError={props.onError}>
    <Canvas
      camera={{ fov: 38, position: [0.4, 0, 6], near: 0.02, far: 100 }}
      gl={{ antialias: props.quality !== 'Düşük', alpha: false }}
      shadows={props.quality === 'Yüksek'}
      onCreated={({ gl }) => {
        gl.setPixelRatio(dpr);
        gl.setClearColor(new Color('#030812'), 1);
      }}
    >
      <SceneContent {...props} />
    </Canvas>
  </SceneErrorBoundary>;
}
