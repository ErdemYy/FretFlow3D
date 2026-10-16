import { Headphones, Mic, MicOff, Minus, Plus, ShieldCheck } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { GlassCard } from '@/components/ui/GlassCard';
import { AppText } from '@/components/ui/Typography';
import { midiToFrequency, midiToTurkishNoteName } from '@/features/guitar3d/fretboardMapping';
import { colors, radii, spacing } from '@/theme/tokens';
import type { CalibrationSettings, ListeningSessionState, PracticeFeedback } from '../types';

interface Props {
  session: ListeningSessionState & { start: () => Promise<void>; stop: () => Promise<void> };
  calibration: CalibrationSettings;
  onCalibrationChange: (value: Partial<CalibrationSettings>) => void;
  targetMidi?: number;
  targetLabel?: string;
  feedback?: PracticeFeedback | null;
}

const round = (value: number, digits = 0) => Number(value.toFixed(digits));

export function ListeningCard({ session, calibration, onCalibrationChange, targetMidi, targetLabel, feedback }: Props) {
  const listening = session.status === 'listening';
  const observation = session.observation;
  const targetFrequency = targetMidi === undefined ? null : midiToFrequency(targetMidi);
  const targetCents = observation && targetFrequency ? 1200 * Math.log2(observation.frequency / targetFrequency) : null;
  const tuningState = targetCents === null ? 'Ses bekleniyor' : Math.abs(targetCents) <= calibration.tuningToleranceCents ? 'Akort doğru' : targetCents < 0 ? 'Pes' : 'Tiz';
  const stateColor = targetCents !== null && Math.abs(targetCents) <= calibration.tuningToleranceCents ? colors.green : targetCents === null ? colors.textMuted : colors.gold;
  const level = Math.min(100, session.inputRms / Math.max(0.001, calibration.signalThreshold * 3) * 100);

  return <GlassCard style={styles.card}>
    <View style={styles.header}>
      <View style={styles.title}><View style={[styles.dot, listening && styles.dotLive]} /><View><AppText variant="h3">Canlı Gitar Dinleme</AppText><AppText variant="caption">Deneysel · yalnızca cihazda PCM analizi</AppText></View></View>
      <Pressable accessibilityRole="button" accessibilityLabel={listening ? 'Dinlemeyi durdur' : 'Gitar dinlemeyi başlat'} onPress={() => void (listening ? session.stop() : session.start())} style={[styles.mainButton, listening && styles.stopButton]}>
        {listening ? <MicOff size={18} color={colors.white} /> : <Mic size={18} color={colors.white} />}
        <AppText variant="label">{listening ? 'Durdur' : session.status === 'requesting-permission' ? 'İzin bekleniyor' : 'Dinlemeyi başlat'}</AppText>
      </Pressable>
    </View>
    <View style={styles.notice}><ShieldCheck size={17} color={colors.teal} /><AppText variant="caption" style={styles.noticeText}>Ses kaydedilmez veya yüklenmez. Mikrofon yalnızca bu oturum açıkken çalışır.</AppText></View>
    <View style={styles.notice}><Headphones size={17} color={colors.cyan} /><AppText variant="caption" style={styles.noticeText}>Telefon hoparlörü yanlış algılamaya yol açabilir; kulaklık önerilir.</AppText></View>
    {session.errorMessage ? <AppText variant="caption" style={styles.error}>{session.errorMessage}</AppText> : null}

    <View style={styles.meter}><View style={[styles.meterFill, { width: `${level}%` }]} /></View>
    <View style={styles.readout}>
      <View><AppText variant="caption">Algılanan</AppText><AppText variant="h2" style={{ color: observation ? colors.cyan : colors.textMuted }}>{observation?.noteName ?? '—'}</AppText></View>
      <View><AppText variant="caption">Frekans</AppText><AppText variant="label">{observation ? `${observation.frequency.toFixed(1)} Hz` : '—'}</AppText></View>
      <View><AppText variant="caption">Güven</AppText><AppText variant="label">{observation ? `%${Math.round(observation.confidence * 100)}` : '—'}</AppText></View>
    </View>

    {targetMidi !== undefined ? <View style={styles.tuner}>
      <View><AppText variant="caption">Hedef tel</AppText><AppText variant="label">{targetLabel ?? midiToTurkishNoteName(targetMidi)} · {targetFrequency?.toFixed(2)} Hz</AppText></View>
      <View style={styles.tuningIndicator}><View style={[styles.tuningNeedle, { left: `${50 + Math.max(-45, Math.min(45, (targetCents ?? 0) * 0.45))}%`, backgroundColor: stateColor }]} /></View>
      <View style={styles.tuningLabels}><AppText variant="caption">Pes</AppText><AppText variant="label" style={{ color: stateColor }}>{tuningState}{targetCents === null ? '' : ` · ${targetCents > 0 ? '+' : ''}${targetCents.toFixed(1)} cent`}</AppText><AppText variant="caption">Tiz</AppText></View>
    </View> : null}

    {feedback ? <View style={[styles.feedback, feedback.kind === 'correct' && styles.feedbackCorrect, feedback.kind === 'different' && styles.feedbackWrong]}><AppText variant="label">{feedback.label}</AppText>{feedback.observed ? <AppText variant="caption">{feedback.observed.noteName}{feedback.expected ? ` · beklenen ${midiToTurkishNoteName(feedback.expected.midi)}` : ''}</AppText> : null}</View> : null}

    <View style={styles.calibration}>
      <AppText variant="label">Kalibrasyon</AppText>
      <Step label="Gürültü tabanı" value={calibration.noiseFloor.toFixed(3)} onDown={() => onCalibrationChange({ noiseFloor: Math.max(0.001, round(calibration.noiseFloor - 0.001, 3)) })} onUp={() => onCalibrationChange({ noiseFloor: Math.min(0.2, round(calibration.noiseFloor + 0.001, 3)) })} />
      <Step label="Sinyal eşiği" value={calibration.signalThreshold.toFixed(3)} onDown={() => onCalibrationChange({ signalThreshold: Math.max(0.003, round(calibration.signalThreshold - 0.002, 3)) })} onUp={() => onCalibrationChange({ signalThreshold: Math.min(0.4, round(calibration.signalThreshold + 0.002, 3)) })} />
      <Step label="Güven eşiği" value={`%${Math.round(calibration.confidenceThreshold * 100)}`} onDown={() => onCalibrationChange({ confidenceThreshold: Math.max(0.5, round(calibration.confidenceThreshold - 0.02, 2)) })} onUp={() => onCalibrationChange({ confidenceThreshold: Math.min(0.99, round(calibration.confidenceThreshold + 0.02, 2)) })} />
      <Step label="Gecikme düzeltmesi" value={`${calibration.latencyOffsetMs} ms`} onDown={() => onCalibrationChange({ latencyOffsetMs: Math.max(-500, calibration.latencyOffsetMs - 10) })} onUp={() => onCalibrationChange({ latencyOffsetMs: Math.min(1000, calibration.latencyOffsetMs + 10) })} />
      <Step label="Zaman toleransı" value={`${calibration.timingToleranceMs} ms`} onDown={() => onCalibrationChange({ timingToleranceMs: Math.max(60, calibration.timingToleranceMs - 10) })} onUp={() => onCalibrationChange({ timingToleranceMs: Math.min(500, calibration.timingToleranceMs + 10) })} />
      {targetMidi !== undefined ? <Step label="Akort toleransı" value={`±${calibration.tuningToleranceCents} cent`} onDown={() => onCalibrationChange({ tuningToleranceCents: Math.max(2, calibration.tuningToleranceCents - 1) })} onUp={() => onCalibrationChange({ tuningToleranceCents: Math.min(20, calibration.tuningToleranceCents + 1) })} /> : null}
      <AppText variant="caption">Giriş seviyesi: {session.inputRms.toFixed(4)} · Test notası: {session.onset?.noteName ?? 'bekleniyor'}</AppText>
    </View>
  </GlassCard>;
}

function Step({ label, value, onDown, onUp }: { label: string; value: string; onDown: () => void; onUp: () => void }) {
  return <View style={styles.step}><AppText variant="caption" style={styles.stepLabel}>{label}</AppText><Pressable accessibilityLabel={`${label} azalt`} onPress={onDown} style={styles.stepButton}><Minus size={15} color={colors.text} /></Pressable><AppText variant="label" style={styles.stepValue}>{value}</AppText><Pressable accessibilityLabel={`${label} artır`} onPress={onUp} style={styles.stepButton}><Plus size={15} color={colors.text} /></Pressable></View>;
}

const styles = StyleSheet.create({
  card: { borderColor: `${colors.cyan}55` }, header: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md },
  title: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.textSubtle }, dotLive: { backgroundColor: colors.red },
  mainButton: { minHeight: 44, borderRadius: radii.pill, paddingHorizontal: spacing.lg, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.violet }, stopButton: { backgroundColor: colors.red },
  notice: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm }, noticeText: { flex: 1 }, error: { color: colors.red, marginTop: spacing.sm },
  meter: { height: 6, borderRadius: 3, overflow: 'hidden', backgroundColor: colors.surfaceBright, marginTop: spacing.md }, meterFill: { height: '100%', backgroundColor: colors.teal },
  readout: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', gap: spacing.sm, marginTop: spacing.md },
  tuner: { gap: spacing.sm, marginTop: spacing.lg }, tuningIndicator: { height: 12, borderRadius: 6, backgroundColor: colors.surfaceBright }, tuningNeedle: { position: 'absolute', top: -4, width: 4, height: 20, marginLeft: -2, borderRadius: 2 }, tuningLabels: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  feedback: { marginTop: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: colors.borderStrong, padding: spacing.md, backgroundColor: colors.surface }, feedbackCorrect: { borderColor: colors.green }, feedbackWrong: { borderColor: colors.red },
  calibration: { gap: spacing.sm, marginTop: spacing.lg, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.md }, step: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, stepLabel: { flex: 1 }, stepButton: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceBright }, stepValue: { width: 76, textAlign: 'center' },
});
