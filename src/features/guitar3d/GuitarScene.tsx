/* eslint-disable react-hooks/immutability, react/no-unknown-property */
import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber/native';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ACESFilmicToneMapping, Color, Euler, Group, Mesh, Quaternion, SRGBColorSpace, Vector3 } from 'three';
import { colors } from '@/theme/tokens';
import { createModelTransform, findNearestFretboardPosition, getFretboardAnchors } from './fretboardMapping';
import { getCameraPreset } from './cameraPresets';
import { NoteHighway } from '@/features/practice/three/NoteHighway';
import type { NoteEvent, NoteVisualOccurrence } from '@/features/practice/types';
import type { CameraView, GraphicsQuality, GuitarModelDefinition, SelectedNote, StudioMode } from './types';
import type { Chord } from '@/types';
import { ChordMarkers } from './ChordMarkers';
import { ThreeCanvas as Canvas } from './ThreeCanvas';

interface GuitarSceneProps {
  calibration: GuitarModelDefinition;
  mode: StudioMode;
  note: SelectedNote;
  rotation: { x: number; y: number };
  zoom: number;
  quality: GraphicsQuality;
  showTarget: boolean;
  practiceNotes?: NoteEvent[];
  visualEvents?: NoteVisualOccurrence[];
  getMusicalTime?: () => number;
  leftHanded?: boolean;
  chord?: Chord;
  reduceMotion: boolean;
  cameraView: CameraView;
  interactionEnabled: boolean;
  onPreviewNote?: (note: SelectedNote) => void;
  onVisualEventsReceivedChange?: (count: number) => void;
  onVisualEffectCountChange?: (count: number) => void;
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

function CameraRig({ calibration, mode, zoom, reduceMotion, cameraView }: Pick<GuitarSceneProps, 'calibration' | 'mode' | 'zoom' | 'reduceMotion' | 'cameraView'>) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const desiredPosition = useRef(new Vector3());
  const desiredTarget = useRef(new Vector3());
  const currentTarget = useRef(new Vector3());

  useFrame((_, delta) => {
    const preset = getCameraPreset(calibration, mode, zoom, size.width / Math.max(1, size.height), cameraView, 38);
    desiredPosition.current.fromArray(preset.position);
    desiredTarget.current.fromArray(preset.target);
    const smoothing = reduceMotion ? 1 : 1 - Math.exp(-delta * 5.5);
    camera.position.lerp(desiredPosition.current, smoothing);
    currentTarget.current.lerp(desiredTarget.current, smoothing);
    camera.near = preset.near;
    camera.far = preset.far;
    camera.lookAt(currentTarget.current);
    camera.updateProjectionMatrix();
  });
  return null;
}

function FretboardInteractionPlane({ calibration, leftHanded, rotation, enabled, onPreviewNote }: Pick<GuitarSceneProps, 'calibration' | 'leftHanded' | 'rotation'> & { enabled: boolean; onPreviewNote?: (note: SelectedNote) => void }) {
  const geometry = useMemo(() => {
    const anchors = getFretboardAnchors(calibration);
    const nut = new Vector3(...anchors.nut);
    const bridge = new Vector3(...anchors.bridge);
    const transform = createModelTransform(calibration);
    return {
      center: nut.clone().lerp(bridge, 0.5),
      height: nut.distanceTo(bridge) * 1.08,
      width: Math.max(calibration.fretboard.widthAtBridge, calibration.fretboard.widthAtNut) * transform.scale * 1.9,
    };
  }, [calibration]);
  if (!enabled || !onPreviewNote) return null;
  return <mesh
    position={[geometry.center.x, geometry.center.y, geometry.center.z + 0.035]}
    onClick={(event) => {
      event.stopPropagation();
      const inverseRotation = new Quaternion().setFromEuler(new Euler(rotation.x, rotation.y, 0)).invert();
      const localPoint = event.point.clone().applyQuaternion(inverseRotation);
      onPreviewNote(findNearestFretboardPosition(calibration, localPoint.toArray(), leftHanded));
    }}
  >
    <planeGeometry args={[geometry.width, geometry.height]} />
    <meshBasicMaterial transparent opacity={0} depthWrite={false} />
  </mesh>;
}

function NoteTarget({ note, reduceMotion }: { note: SelectedNote; reduceMotion: boolean }) {
  const group = useRef<Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const pulse = reduceMotion ? 1 : 1 + Math.sin(clock.elapsedTime * 4.5) * 0.1;
    group.current.scale.setScalar(pulse);
  });
  return <group ref={group} position={note.position}>
    <mesh>
      <sphereGeometry args={[0.055, 20, 20]} />
      <meshStandardMaterial color={colors.cyan} emissive={colors.violet} emissiveIntensity={1.5} roughness={0.32} metalness={0.08} />
    </mesh>
  </group>;
}

function GuitarModel({ calibration, rotation, note, showTarget, practiceNotes, visualEvents, getMusicalTime, leftHanded, chord, reduceMotion, cameraView, interactionEnabled, onPreviewNote, onVisualEventsReceivedChange, onVisualEffectCountChange, onReady }: Pick<GuitarSceneProps, 'calibration' | 'rotation' | 'note' | 'showTarget' | 'practiceNotes' | 'visualEvents' | 'getMusicalTime' | 'leftHanded' | 'chord' | 'reduceMotion' | 'cameraView' | 'interactionEnabled' | 'onPreviewNote' | 'onVisualEventsReceivedChange' | 'onVisualEffectCountChange' | 'onReady'>) {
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
    {showTarget ? <NoteTarget note={note} reduceMotion={reduceMotion} /> : null}
    {chord ? <ChordMarkers calibration={calibration} chord={chord} leftHanded={leftHanded} /> : null}
    {practiceNotes && getMusicalTime ? <NoteHighway calibration={calibration} notes={practiceNotes} visualEvents={visualEvents ?? []} getMusicalTime={getMusicalTime} leftHanded={leftHanded} reduceMotion={reduceMotion} cameraView={cameraView} onEventsReceivedChange={onVisualEventsReceivedChange} onActiveCountChange={onVisualEffectCountChange} /> : null}
    <FretboardInteractionPlane calibration={calibration} leftHanded={leftHanded} rotation={rotation} enabled={interactionEnabled} onPreviewNote={onPreviewNote} />
  </group>;
}

function SceneContent(props: GuitarSceneProps) {
  const acoustic = props.calibration.type === 'Akustik';
  const practice = props.mode === 'Pratik';
  const keyLight = acoustic ? '#FFD2A6' : '#B7C8FF';
  const rimLight = acoustic ? '#8EBFFF' : '#32C7FF';
  const fillLight = practice ? '#9A72FF' : acoustic ? '#C49BFF' : '#7C5CFF';
  return <>
    <color attach="background" args={['#030812']} />
    <fog attach="fog" args={['#030812', 7, 13]} />
    <hemisphereLight args={['#AFC8FF', '#12091E', 0.62]} />
    <directionalLight position={[3.2, 4.8, 4.5]} intensity={2.35} color={keyLight} castShadow={props.quality === 'Yüksek'} shadow-bias={-0.0002} shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <spotLight position={[-3.5, 1.8, 4]} intensity={2.7} angle={0.48} penumbra={0.9} color={rimLight} />
    <pointLight position={[2, -0.8, 2.5]} intensity={practice ? 1.25 : 0.95} distance={7} color={fillLight} />
    <Suspense fallback={null}><GuitarModel {...props} /></Suspense>
    <CameraRig calibration={props.calibration} mode={props.mode} zoom={props.zoom} reduceMotion={props.reduceMotion} cameraView={props.cameraView} />
  </>;
}

export function GuitarScene(props: GuitarSceneProps) {
  const dpr = props.quality === 'Yüksek' ? 1.75 : props.quality === 'Orta' ? 1.35 : 1;
  return <SceneErrorBoundary resetKey={props.calibration.type} onError={props.onError}>
    <Canvas
      camera={{ fov: 38, position: [0.4, 0, 6], near: 0.02, far: 100 }}
      gl={{ antialias: props.quality !== 'Düşük', alpha: false }}
      shadows={props.quality === 'Yüksek'}
      onCreated={({ gl }) => {
        gl.setPixelRatio(dpr);
        gl.setClearColor(new Color('#030812'), 1);
        gl.outputColorSpace = SRGBColorSpace;
        gl.toneMapping = ACESFilmicToneMapping;
        gl.toneMappingExposure = props.calibration.type === 'Akustik' ? 1.05 : 1;
      }}
    >
      <SceneContent {...props} />
    </Canvas>
  </SceneErrorBoundary>;
}
