/* eslint-disable react-hooks/refs */
import { Component, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ActivityIndicator, PanResponder, StyleSheet, View } from 'react-native';
import { AlertTriangle, Box } from 'lucide-react-native';
import { AppText } from '@/components/ui/Typography';
import { colors, radii, spacing } from '@/theme/tokens';
import { getGuitarCalibration } from './modelRegistry';
import type { CameraView, GraphicsQuality, SelectedNote, StudioMode } from './types';
import type { Chord, GuitarType } from '@/types';
import type { NoteEvent, NoteVisualOccurrence } from '@/features/practice/types';
import { useReduceMotion } from '@/features/accessibility/useReduceMotion';
import { describeGuitarViewport } from '@/features/accessibility/descriptions';
import { runtimeCapabilities } from '@/features/runtime/capabilities';

const GuitarScene = lazy(() => import('./GuitarScene').then((module) => ({ default: module.GuitarScene })));

class RendererBoundary extends Component<{ children: ReactNode; resetKey: string; onError: (error: Error) => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { this.props.onError(error); }
  componentDidUpdate(previous: Readonly<{ resetKey: string }>) {
    if (previous.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false });
  }
  render() { return this.state.failed ? null : this.props.children; }
}

interface GuitarViewportProps {
  type: GuitarType;
  mode: StudioMode;
  note: SelectedNote;
  quality: GraphicsQuality;
  showTarget: boolean;
  practiceNotes?: NoteEvent[];
  visualEvents?: NoteVisualOccurrence[];
  getMusicalTime?: () => number;
  leftHanded?: boolean;
  chord?: Chord;
  cameraView?: CameraView;
  gesturesEnabled?: boolean;
  onPreviewNote?: (note: SelectedNote) => void;
  onRendererStatusChange?: (mounted: boolean) => void;
  onRendererErrorChange?: (message: string | null) => void;
  onVisualEventsReceivedChange?: (count: number) => void;
  onVisualEffectCountChange?: (count: number) => void;
}

function touchDistance(touches: readonly { pageX: number; pageY: number }[]) {
  if (touches.length < 2) return 0;
  return Math.hypot(touches[0].pageX - touches[1].pageX, touches[0].pageY - touches[1].pageY);
}

export function GuitarViewport({ type, mode, note, quality, showTarget, practiceNotes, visualEvents, getMusicalTime, leftHanded, chord, cameraView = 'full', gesturesEnabled = mode === 'Keşfet', onPreviewNote, onRendererStatusChange, onRendererErrorChange, onVisualEventsReceivedChange, onVisualEffectCountChange }: GuitarViewportProps) {
  const reduceMotion = useReduceMotion();
  const calibration = getGuitarCalibration(type);
  const [readyType, setReadyType] = useState<GuitarType | null>(null);
  const [sceneError, setSceneError] = useState<{ type: GuitarType; message: string } | null>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const gestureStart = useRef({ rotationX: 0, rotationY: 0, zoom: 1, distance: 0 });

  const onReady = useCallback(() => { setReadyType(type); setSceneError(null); }, [type]);
  const onError = useCallback((error: Error) => setSceneError({ type, message: error.message }), [type]);
  const status = !runtimeCapabilities.fullThreeRenderer ? 'preview' : sceneError?.type === type ? 'error' : readyType === type ? 'ready' : 'loading';
  useEffect(() => { onRendererStatusChange?.(status === 'ready'); }, [onRendererStatusChange, status]);
  useEffect(() => { onRendererErrorChange?.(sceneError?.type === type ? sceneError.message : null); }, [onRendererErrorChange, sceneError, type]);

  const responder = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => false,
    onMoveShouldSetPanResponder: (_, gesture) => gesturesEnabled && (Math.abs(gesture.dx) > 3 || Math.abs(gesture.dy) > 3),
    onPanResponderGrant: (event) => {
      const touches = event.nativeEvent.touches;
      gestureStart.current = { rotationX: rotation.x, rotationY: rotation.y, zoom, distance: touchDistance(touches) };
    },
    onPanResponderMove: (event, gesture) => {
      const touches = event.nativeEvent.touches;
      if (touches.length >= 2) {
        const distance = touchDistance(touches);
        if (gestureStart.current.distance > 0) setZoom(Math.min(1.8, Math.max(0.72, gestureStart.current.zoom * distance / gestureStart.current.distance)));
        return;
      }
      if (!gesturesEnabled) return;
      const verticalLimit = mode === 'Pratik' ? 0.22 : 0.55;
      setRotation({
        x: MathUtilsClamp(gestureStart.current.rotationX + gesture.dy * 0.004, -verticalLimit, verticalLimit),
        y: gestureStart.current.rotationY + gesture.dx * 0.006,
      });
    },
  }), [gesturesEnabled, mode, rotation.x, rotation.y, zoom]);

  const accessibilityLabel = describeGuitarViewport(type, note, chord);
  return <View accessible accessibilityRole="image" accessibilityLabel={runtimeCapabilities.fullThreeRenderer ? accessibilityLabel : 'Expo Go 3D gitar önizlemesi kapalı'} accessibilityHint={runtimeCapabilities.fullThreeRenderer ? 'Görsel 3D alan. Tel ve perde seçimleri yakındaki erişilebilir kontrollerle değiştirilebilir.' : 'Tam 3D görünüm geliştirme veya üretim derlemesinde kullanılabilir.'} style={styles.root} {...responder.panHandlers}>
    {runtimeCapabilities.fullThreeRenderer ? <RendererBoundary resetKey={type} onError={onError}><Suspense fallback={null}><GuitarScene calibration={calibration} mode={mode} note={note} rotation={rotation} zoom={zoom} quality={quality} showTarget={showTarget} practiceNotes={practiceNotes} visualEvents={visualEvents} getMusicalTime={getMusicalTime} leftHanded={leftHanded} chord={chord} cameraView={cameraView} interactionEnabled={gesturesEnabled} onPreviewNote={onPreviewNote} onVisualEventsReceivedChange={onVisualEventsReceivedChange} onVisualEffectCountChange={onVisualEffectCountChange} reduceMotion={reduceMotion} onReady={onReady} onError={onError} /></Suspense></RendererBoundary> : <View style={styles.preview}><Box size={42} color={colors.cyan} /><AppText variant="h3">Expo Go sınırlı önizleme</AppText><AppText style={styles.previewCopy}>Etkileşimli 3D gitar Expo Go içinde çalışmaz. Gerçek GLB model, tel/perde dokunuşları ve nota animasyonları geliştirme veya üretim derlemesinde açılır.</AppText></View>}
    {status === 'loading' ? <View accessibilityRole="progressbar" accessibilityLabel="3D gitar yükleniyor" pointerEvents="none" style={styles.state}><ActivityIndicator color={colors.violetBright} size="large" /><AppText variant="label">3D gitar yükleniyor…</AppText></View> : null}
    {status === 'error' ? <View accessibilityRole="alert" accessibilityLiveRegion="assertive" pointerEvents="none" style={styles.state}><AlertTriangle color={colors.gold} size={28} /><AppText variant="h3">3D model açılamadı</AppText><AppText variant="caption" style={styles.error}>3D görünüm devre dışı. {sceneError?.message}</AppText></View> : null}
    {status === 'ready' ? <View pointerEvents="none" style={styles.badge}><Box size={14} color={colors.cyan} /><AppText variant="caption" style={{ color: colors.cyan }}>CANLI 3D</AppText></View> : null}
  </View>;
}

function MathUtilsClamp(value: number, min: number, max: number) { return Math.min(max, Math.max(min, value)); }

const styles = StyleSheet.create({
  root: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: colors.background },
  state: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingHorizontal: spacing.xl, backgroundColor: 'rgba(3,8,18,.72)' },
  error: { textAlign: 'center' },
  badge: { position: 'absolute', top: spacing.md, right: spacing.md, flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: radii.pill, borderWidth: 1, borderColor: `${colors.cyan}55`, backgroundColor: 'rgba(3,8,18,.78)', paddingHorizontal: spacing.sm, paddingVertical: 5 },
  preview: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingHorizontal: spacing.xl, backgroundColor: colors.background },
  previewCopy: { color: colors.textMuted, textAlign: 'center' },
});
