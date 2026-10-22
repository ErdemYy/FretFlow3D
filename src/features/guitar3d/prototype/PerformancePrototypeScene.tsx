/* eslint-disable react-hooks/immutability, react/no-unknown-property */
import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber/native';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  ACESFilmicToneMapping,
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Quaternion,
  SRGBColorSpace,
  Vector3,
} from 'three';
import { ThreeCanvas as Canvas } from '../ThreeCanvas';
import { createModelTransform, getFretboardAnchors, getFretboardSceneFrame, mapFretboardPosition } from '../fretboardMapping';
import { getPerspectiveFitDistance } from '../cameraPresets';
import type { CameraView, GuitarModelDefinition } from '../types';
import type { NoteVisualOccurrence } from '@/features/practice/types';
import { getTriggeredInstrumentEffectState, VISUAL_RELEASE_MS } from '@/features/practice/engine/instrumentEffects';
import { PrototypeEnvironment } from './PrototypeEnvironment';
import { stringDisplacement } from './stringPhysics';

interface PerformancePrototypeSceneProps {
  calibration: GuitarModelDefinition;
  cameraView: CameraView;
  intensity: number;
  orbit: number;
  zoom: number;
  visualEvents: NoteVisualOccurrence[];
  getMusicalTime: () => number;
  onReady?: () => void;
  onError?: (message: string) => void;
}

const STRING_SEGMENTS = 52;

class AssetBoundary extends Component<{ children: ReactNode; onError?: (message: string) => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { this.props.onError?.(error.message); }
  render() { return this.state.failed ? null : this.props.children; }
}

function getActiveOccurrence(events: NoteVisualOccurrence[], string: number, musicalTime: number) {
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const occurrence = events[index];
    const elapsed = musicalTime - occurrence.triggeredAtMs;
    const duration = occurrence.source === 'development-test' ? VISUAL_RELEASE_MS * 4 : VISUAL_RELEASE_MS;
    if (occurrence.note.string === string && elapsed >= 0 && elapsed < duration) return occurrence;
  }
  return null;
}

function createRibbonGeometry() {
  const geometry = new BufferGeometry();
  const positions = new Float32Array((STRING_SEGMENTS + 1) * 2 * 3);
  const indices: number[] = [];
  for (let index = 0; index < STRING_SEGMENTS; index += 1) {
    const left = index * 2;
    indices.push(left, left + 2, left + 1, left + 1, left + 2, left + 3);
  }
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  return geometry;
}

function DynamicString({ calibration, string, visualEvents, getMusicalTime, intensity }: Pick<PerformancePrototypeSceneProps, 'calibration' | 'visualEvents' | 'getMusicalTime' | 'intensity'> & { string: number }) {
  const geometry = useMemo(() => createRibbonGeometry(), []);
  const material = useMemo(() => new MeshStandardMaterial({
    color: string <= 3 ? '#DCE8F4' : '#C6A96B',
    emissive: string <= 3 ? '#557C96' : '#6B5125',
    emissiveIntensity: 0.18,
    metalness: 0.82,
    roughness: 0.28,
    side: DoubleSide,
  }), [string]);
  const frame = useMemo(() => getFretboardSceneFrame(calibration), [calibration]);
  const anchors = useMemo(() => getFretboardAnchors(calibration), [calibration]);
  const endpoints = useMemo(() => {
    const nutCenter = new Vector3(...anchors.nut);
    const bridgeCenter = new Vector3(...anchors.bridge);
    const open = new Vector3(...mapFretboardPosition(calibration, string, 0).position);
    const lateralOffset = open.clone().sub(nutCenter);
    const widthRatio = calibration.fretboard.widthAtBridge / calibration.fretboard.widthAtNut;
    return { nut: open, bridge: bridgeCenter.add(lateralOffset.multiplyScalar(widthRatio)) };
  }, [anchors.bridge, anchors.nut, calibration, string]);
  const lateral = useMemo(() => new Vector3(...frame.lateral).normalize(), [frame.lateral]);
  const normal = useMemo(() => new Vector3(...frame.surfaceNormal).normalize(), [frame.surfaceNormal]);
  const start = useRef(new Vector3());
  const point = useRef(new Vector3());
  const contacts = useMemo(() => new Map(visualEvents.filter((event) => event.note.string === string).map((event) => [event.occurrenceId, new Vector3(...mapFretboardPosition(calibration, string, event.note.fret).position)])), [calibration, string, visualEvents]);

  useFrame(() => {
    const musicalTime = getMusicalTime();
    const occurrence = getActiveOccurrence(visualEvents, string, musicalTime);
    start.current.copy(occurrence && occurrence.note.fret > 0 ? contacts.get(occurrence.occurrenceId) ?? endpoints.nut : endpoints.nut);
    const effectElapsed = occurrence ? (musicalTime - occurrence.triggeredAtMs) * (occurrence.source === 'development-test' ? 0.25 : 1) : 0;
    const effect = occurrence ? getTriggeredInstrumentEffectState(effectElapsed, string) : null;
    const amplitude = (effect?.vibrationStrength ?? 0) * intensity * (0.034 + string * 0.0025);
    const contactRatio = Math.min(0.96, endpoints.nut.distanceTo(start.current) / endpoints.nut.distanceTo(endpoints.bridge));
    const width = 0.0012 + string * 0.00024;
    const positions = geometry.getAttribute('position') as BufferAttribute;
    for (let index = 0; index <= STRING_SEGMENTS; index += 1) {
      const progress = index / STRING_SEGMENTS;
      point.current.lerpVectors(endpoints.nut, endpoints.bridge, progress);
      const displacement = stringDisplacement(progress, contactRatio, effectElapsed, string, amplitude);
      point.current.addScaledVector(lateral, displacement).addScaledVector(normal, 0.002 + Math.abs(displacement) * 0.18);
      const base = index * 2;
      positions.setXYZ(base, point.current.x - lateral.x * width, point.current.y - lateral.y * width, point.current.z - lateral.z * width);
      positions.setXYZ(base + 1, point.current.x + lateral.x * width, point.current.y + lateral.y * width, point.current.z + lateral.z * width);
    }
    positions.needsUpdate = true;
  });

  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);
  return <mesh geometry={geometry} material={material} frustumCulled={false} renderOrder={14} />;
}

function MusicalNoteGlyph({ occurrence, calibration, getMusicalTime, intensity, fanOffset }: Pick<PerformancePrototypeSceneProps, 'calibration' | 'getMusicalTime' | 'intensity'> & { occurrence: NoteVisualOccurrence; fanOffset: number }) {
  const group = useRef<Group>(null);
  const material = useMemo(() => new MeshBasicMaterial({ color: '#C4A0FF', transparent: true, depthTest: false, depthWrite: false, toneMapped: false }), []);
  const inverseParent = useRef(new Quaternion());
  const screenUp = useRef(new Vector3());
  const target = useMemo(() => new Vector3(...mapFretboardPosition(calibration, occurrence.note.string, occurrence.note.fret).position), [calibration, occurrence.note.fret, occurrence.note.string]);
  const frame = useMemo(() => getFretboardSceneFrame(calibration), [calibration]);
  const normal = useMemo(() => new Vector3(...frame.surfaceNormal), [frame.surfaceNormal]);
  const lateral = useMemo(() => new Vector3(...frame.lateral), [frame.lateral]);
  useFrame(({ camera }) => {
    if (!group.current) return;
    const elapsed = (getMusicalTime() - occurrence.triggeredAtMs) * (occurrence.source === 'development-test' ? 0.25 : 1);
    const effect = getTriggeredInstrumentEffectState(elapsed, occurrence.note.string);
    group.current.visible = effect.visible;
    group.current.parent?.getWorldQuaternion(inverseParent.current);
    inverseParent.current.invert();
    group.current.quaternion.copy(inverseParent.current).multiply(camera.quaternion);
    screenUp.current.set(0, 1, 0).applyQuaternion(camera.quaternion).applyQuaternion(inverseParent.current);
    group.current.position.copy(target).addScaledVector(normal, 0.075 + effect.riseProgress * 0.36 * intensity);
    group.current.position.addScaledVector(lateral, fanOffset * (0.35 + effect.riseProgress * 0.65));
    group.current.position.addScaledVector(screenUp.current, effect.riseProgress * 0.48 * intensity);
    group.current.scale.setScalar(0.8 * (0.7 + intensity * 0.3) * (1 - effect.releaseProgress * 0.12));
    material.opacity = effect.releaseOpacity;
  });
  useEffect(() => () => material.dispose(), [material]);
  return <group ref={group} visible={false} renderOrder={24}>
    <mesh material={material} rotation={[0, 0, -0.35]} scale={[0.082, 0.058, 0.025]}>
      <sphereGeometry args={[1, 18, 14]} />
    </mesh>
    <mesh material={material} position={[0.068, 0.15, 0]} scale={[0.018, 0.3, 0.018]}>
      <boxGeometry />
    </mesh>
    <mesh material={material} position={[0.104, 0.29, 0]} rotation={[0, 0, -0.5]} scale={[0.085, 0.022, 0.018]}>
      <boxGeometry />
    </mesh>
  </group>;
}

function FretContact({ occurrence, calibration, getMusicalTime, intensity }: Pick<PerformancePrototypeSceneProps, 'calibration' | 'getMusicalTime' | 'intensity'> & { occurrence: NoteVisualOccurrence }) {
  const group = useRef<Group>(null);
  const core = useRef<MeshBasicMaterial>(null);
  const target = useMemo(() => mapFretboardPosition(calibration, occurrence.note.string, occurrence.note.fret).position, [calibration, occurrence.note.fret, occurrence.note.string]);
  useFrame(() => {
    if (!group.current || !core.current) return;
    const elapsed = (getMusicalTime() - occurrence.triggeredAtMs) * (occurrence.source === 'development-test' ? 0.25 : 1);
    const effect = getTriggeredInstrumentEffectState(elapsed, occurrence.note.string);
    group.current.visible = effect.impactVisible;
    group.current.scale.setScalar((0.7 + effect.impactScale * 0.16) * intensity);
    core.current.opacity = effect.impactOpacity;
  });
  return <group ref={group} position={target} visible={false} rotation={[0, 0, Math.PI / 4]}>
    <mesh scale={[0.035, 0.035, 0.018]} renderOrder={22}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial ref={core} transparent depthTest={false} depthWrite={false} color="#8FE8F1" toneMapped={false} />
    </mesh>
    <mesh scale={[0.16, 0.012, 0.012]} renderOrder={21}>
      <boxGeometry />
      <meshBasicMaterial transparent opacity={0.38} depthTest={false} depthWrite={false} color="#D9A85A" toneMapped={false} />
    </mesh>
  </group>;
}

function PrototypeEffects(props: PerformancePrototypeSceneProps) {
  return <group>
    {[1, 2, 3, 4, 5, 6].map((string) => <DynamicString key={string} {...props} string={string} />)}
    {props.visualEvents.map((occurrence) => {
      const burst = props.visualEvents.filter((candidate) => Math.abs(candidate.triggeredAtMs - occurrence.triggeredAtMs) < 8);
      const burstIndex = burst.findIndex((candidate) => candidate.occurrenceId === occurrence.occurrenceId);
      const fanOffset = burst.length > 1 ? (burstIndex - (burst.length - 1) / 2) * 0.075 : 0;
      return <group key={occurrence.occurrenceId}>
      <FretContact occurrence={occurrence} calibration={props.calibration} getMusicalTime={props.getMusicalTime} intensity={props.intensity} />
      <MusicalNoteGlyph occurrence={occurrence} calibration={props.calibration} getMusicalTime={props.getMusicalTime} intensity={props.intensity} fanOffset={fanOffset} />
    </group>})}
  </group>;
}

function PrototypeCamera({ calibration, cameraView, zoom, orbit }: Pick<PerformancePrototypeSceneProps, 'calibration' | 'cameraView' | 'zoom' | 'orbit'>) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const desiredPosition = useRef(new Vector3());
  const desiredTarget = useRef(new Vector3());
  const composition = useMemo(() => {
    const aspect = size.width / Math.max(1, size.height);
    const landscape = aspect > 1.18;
    const transform = createModelTransform(calibration);
    const modelSize = transform.bounds.getSize(new Vector3());
    const anchors = getFretboardAnchors(calibration);
    const target = cameraView === 'fretboard'
      ? new Vector3(...anchors.nut).lerp(new Vector3(...anchors.bridge), 0.46)
      : new Vector3(0, 0, 0);
    if (landscape) target.set(target.y, -target.x, target.z);
    const neckSpan = new Vector3(...anchors.nut).distanceTo(new Vector3(...anchors.bridge));
    const closeWidth = Math.max(0.62, calibration.fretboard.widthAtBridge * transform.scale * 2.3);
    const fittedWidth = cameraView === 'fretboard' ? landscape ? neckSpan * 1.18 : closeWidth : landscape ? modelSize.y : modelSize.x;
    const fittedHeight = cameraView === 'fretboard' ? landscape ? closeWidth : neckSpan * 1.08 : landscape ? modelSize.x : modelSize.y;
    const distance = getPerspectiveFitDistance(fittedWidth, fittedHeight, aspect, 34, cameraView === 'full' ? 1.16 : 1.09) / zoom;
    return { target, distance };
  }, [calibration, cameraView, size.height, size.width, zoom]);
  useFrame((_, delta) => {
    const { target, distance } = composition;
    desiredTarget.current.copy(target);
    desiredPosition.current.set(target.x + (0.07 + Math.sin(orbit) * 0.28) * distance, target.y - (0.035 + Math.sin(orbit * 0.6) * 0.12) * distance, target.z + distance);
    const smoothing = 1 - Math.exp(-delta * 5.2);
    camera.position.lerp(desiredPosition.current, smoothing);
    camera.lookAt(desiredTarget.current);
    camera.near = 0.02;
    camera.far = 80;
    camera.updateProjectionMatrix();
  });
  return null;
}

function PrototypeModel({ calibration, cameraView, intensity, orbit, zoom, visualEvents, getMusicalTime, onReady }: PerformancePrototypeSceneProps) {
  const gltf = useLoader(GLTFLoader, calibration.asset as unknown as string) as GLTF;
  const size = useThree((state) => state.size);
  const transform = useMemo(() => createModelTransform(calibration), [calibration]);
  const clonedScene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.castShadow = true;
      object.receiveShadow = true;
      const source = Array.isArray(object.material) ? object.material : [object.material];
      const materials = source.map((material) => {
        const next = material.clone();
        if (next instanceof MeshStandardMaterial) {
          next.roughness = Math.min(0.78, Math.max(next.metalness > 0.45 ? 0.18 : 0.3, next.roughness));
          next.envMapIntensity = 0.75;
        }
        return next;
      });
      object.material = Array.isArray(object.material) ? materials : materials[0];
    });
    return clone;
  }, [gltf.scene]);
  useLayoutEffect(() => { onReady?.(); }, [clonedScene, onReady]);
  useEffect(() => () => clonedScene.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => material.dispose());
  }), [clonedScene]);
  const center = transform.center.clone().multiplyScalar(-1);
  const landscapeRotation = size.width / Math.max(1, size.height) > 1.18 ? -Math.PI / 2 : 0;
  return <group rotation={[0, 0, landscapeRotation]}>
    <group quaternion={transform.rotation} scale={transform.scale}>
      <primitive object={clonedScene} position={center} />
    </group>
    <PrototypeEffects calibration={calibration} cameraView={cameraView} intensity={intensity} orbit={orbit} zoom={zoom} visualEvents={visualEvents} getMusicalTime={getMusicalTime} />
  </group>;
}

function PrototypeContent(props: PerformancePrototypeSceneProps) {
  return <>
    <color attach="background" args={['#101724']} />
    <fog attach="fog" args={['#101724', 8, 16]} />
    <hemisphereLight args={['#F1E5D0', '#11100E', 0.42]} />
    <directionalLight position={[3.8, 4.2, 5.8]} intensity={2.25} color="#FFE0B3" castShadow shadow-bias={-0.00018} shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <spotLight position={[-4.2, 1.6, 4.8]} intensity={2.6} angle={0.38} penumbra={0.92} color="#8DA9C7" />
    <pointLight position={[1.2, -2.8, 2.7]} intensity={0.72} distance={8} color="#D5A85A" />
    <mesh position={[0, 0, -0.4]} receiveShadow><planeGeometry args={[30, 30]} /><shadowMaterial transparent opacity={0.1} /></mesh>
    <AssetBoundary onError={props.onError}><Suspense fallback={null}><PrototypeEnvironment /></Suspense></AssetBoundary>
    <AssetBoundary onError={props.onError}><Suspense fallback={null}><PrototypeModel {...props} /></Suspense></AssetBoundary>
    <PrototypeCamera calibration={props.calibration} cameraView={props.cameraView} zoom={props.zoom} orbit={props.orbit} />
  </>;
}

export function PerformancePrototypeScene(props: PerformancePrototypeSceneProps) {
  const resetKey = props.calibration.assetPath;
  return <Canvas
    key={resetKey}
    camera={{ fov: 34, position: [0, 0, 7], near: 0.02, far: 80 }}
    gl={{ antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: __DEV__ }}
    shadows="percentage"
    onCreated={({ gl }) => {
      gl.setPixelRatio(Math.min(1.65, globalThis.devicePixelRatio ?? 1));
      gl.setClearColor(new Color('#101724'), 1);
      gl.outputColorSpace = SRGBColorSpace;
      gl.toneMapping = ACESFilmicToneMapping;
      gl.toneMappingExposure = props.calibration.type === 'Akustik' ? 1.02 : 0.92;
    }}
  >
    <PrototypeContent {...props} />
  </Canvas>;
}
