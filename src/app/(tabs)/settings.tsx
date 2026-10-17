import { useState } from 'react';
import { File, Paths } from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import * as Sharing from 'expo-sharing';
import { Bell, Clock3, Download, Gauge, Globe2, GraduationCap, Guitar, Hand, Languages, Moon, Music2, RotateCcw, ShieldCheck, Sparkles, Trash2, Upload } from 'lucide-react-native';
import { Alert, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { AppText } from '@/components/ui/Typography';
import { GlassCard } from '@/components/ui/GlassCard';
import { SettingRow } from '@/components/ui/SettingRow';
import { colors, spacing } from '@/theme/tokens';
import { useAppStore } from '@/store/useAppStore';
import { createProgressBackup, mergeProgressBackup, parseProgressBackup, previewProgressImport } from '@/features/progress/backup';
import { learningGoalLabels, type LearningGoal } from '@/features/progress/types';
import { skillLevelLabels } from '@/features/onboarding/model';
import type { SkillLevel } from '@/store/useAppStore';

export default function SettingsScreen() {
  const guitarType = useAppStore((state) => state.guitarType);
  const skillLevel = useAppStore((state) => state.skillLevel);
  const primaryGoal = useAppStore((state) => state.learningGoals[0] ?? 'temeller');
  const dailyGoal = useAppStore((state) => state.dailyPracticeGoalMinutes);
  const leftHanded = useAppStore((state) => state.leftHanded);
  const graphicsQuality = useAppStore((state) => state.graphicsQuality);
  const reduceMotion = useAppStore((state) => state.reduceMotion);
  const audioVolume = useAppStore((state) => state.audioVolume);
  const metronome = useAppStore((state) => state.metronome);
  const notifications = useAppStore((state) => state.notifications);
  const setGuitarType = useAppStore((state) => state.setGuitarType);
  const setSkillLevel = useAppStore((state) => state.setSkillLevel);
  const setPrimaryLearningGoal = useAppStore((state) => state.setPrimaryLearningGoal);
  const setDailyPracticeGoal = useAppStore((state) => state.setDailyPracticeGoal);
  const toggleLeftHanded = useAppStore((state) => state.toggleLeftHanded);
  const toggleReduceMotion = useAppStore((state) => state.toggleReduceMotion);
  const cycleGraphicsQuality = useAppStore((state) => state.cycleGraphicsQuality);
  const cycleAudioVolume = useAppStore((state) => state.cycleAudioVolume);
  const toggleMetronome = useAppStore((state) => state.toggleMetronome);
  const toggleNotifications = useAppStore((state) => state.toggleNotifications);
  const restartOnboarding = useAppStore((state) => state.restartOnboarding);
  const clearLearningData = useAppStore((state) => state.clearLearningData);
  const applyImportedProgress = useAppStore((state) => state.applyImportedProgress);
  const [backupStatus, setBackupStatus] = useState('Yedek yalnızca sen istediğinde oluşturulur; mikrofon sesi veya cihaz kimliği içermez.');
  const [backupBusy, setBackupBusy] = useState(false);
  const cycleSkillLevel = () => { const levels: SkillLevel[] = ['ilk-kez', 'başlangıç', 'orta', 'ileri']; setSkillLevel(levels[(levels.indexOf(skillLevel) + 1) % levels.length]); };
  const cycleLearningGoal = () => { const goals: LearningGoal[] = ['temeller', 'akorlar', 'ritim', 'melodi', 'teknik']; setPrimaryLearningGoal(goals[(goals.indexOf(primaryGoal) + 1) % goals.length]); };
  const cycleDailyGoal = () => { const goals = [5, 10, 15, 30]; setDailyPracticeGoal(goals[(goals.indexOf(dailyGoal) + 1) % goals.length]); };
  const confirmClearLearningData = () => Alert.alert('Öğrenme verilerini temizle?', 'Tamamlanan/başlanan dersler, pratik oturumları, süreler, favoriler, geçmiş, tekrar seçimleri ve başarımlar silinir. Gitar, ses, erişilebilirlik, hedef ve onboarding tercihlerin korunur.', [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Verileri Temizle', style: 'destructive', onPress: () => { clearLearningData(); setBackupStatus('Yerel öğrenme ve pratik verileri temizlendi. Tercihler korundu.'); } },
  ]);
  const exportProgress = async () => {
    if (backupBusy) return; setBackupBusy(true);
    try {
      const backup = createProgressBackup(useAppStore.getState());
      const file = new File(Paths.cache, `fretflow-progress-${backup.exportedAt.slice(0, 10)}-${Date.now()}.json`);
      file.create(); file.write(`${JSON.stringify(backup, null, 2)}\n`);
      if (!(await Sharing.isAvailableAsync())) throw new Error('Bu cihazda sistem paylaşım sayfası kullanılamıyor.');
      await Sharing.shareAsync(file.uri, { mimeType: 'application/json', UTI: 'public.json', dialogTitle: 'FretFlow ilerleme yedeğini dışa aktar' });
      setBackupStatus('Sürüm 1 ilerleme yedeği hazırlandı ve sistem paylaşım sayfası açıldı.');
    } catch (error) { const message = error instanceof Error ? error.message : 'Bilinmeyen dışa aktarma hatası.'; setBackupStatus(`Dışa aktarma başarısız: ${message}`); Alert.alert('Dışa aktarma başarısız', message); }
    finally { setBackupBusy(false); }
  };
  const importProgress = async () => {
    if (backupBusy) return; setBackupBusy(true);
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: 'application/json', copyToCacheDirectory: true, multiple: false, base64: false });
      if (result.canceled) return;
      const asset = result.assets[0]; if (asset.size && asset.size > 5_000_000) throw new Error('Yedek dosyası 5 MB sınırını aşıyor.');
      const backup = parseProgressBackup(await new File(asset.uri).text());
      const preview = previewProgressImport(useAppStore.getState(), backup);
      const unknownCopy = preview.unknownContentIds.length ? `\n\nBilinmeyen ${preview.unknownContentIds.length} içerik kimliği bağlantılardan çıkarılacak: ${preview.unknownContentIds.slice(0, 6).join(', ')}${preview.unknownContentIds.length > 6 ? '…' : ''}` : '';
      setBackupStatus(`İçe aktarma önizlemesi: ${preview.summary}`);
      Alert.alert('İlerleme yedeğini birleştir?', `${preview.summary}${unknownCopy}\n\nMevcut kayıtlar korunur. Yedekteki tercihler uygulanır. Aynı kimlikli oturumlar ikinci kez eklenmez.`, [
        { text: 'Vazgeç', style: 'cancel' },
        { text: 'Doğrula ve Birleştir', onPress: () => {
          try { const candidate = mergeProgressBackup(useAppStore.getState(), preview); applyImportedProgress(candidate); setBackupStatus(`İçe aktarma tamamlandı: ${preview.summary}`); }
          catch (error) { const message = error instanceof Error ? error.message : 'Birleştirme başarısız.'; setBackupStatus(`İçe aktarma uygulanmadı: ${message}`); Alert.alert('İçe aktarma uygulanmadı', message); }
        } },
      ]);
    } catch (error) { const message = error instanceof Error ? error.message : 'Bilinmeyen içe aktarma hatası.'; setBackupStatus(`İçe aktarma uygulanmadı: ${message}`); Alert.alert('Geçersiz yedek', message); }
    finally { setBackupBusy(false); }
  };
  return <Screen><ScreenHeader title="Ayarlar" subtitle="Deneyimini kendi tarzına göre özelleştir." />
    <SettingsSection title="Genel"><SettingRow icon={Languages} title="Dil" subtitle="Bu sürümün uygulama dili." value="Türkçe" /><SettingRow icon={Guitar} title="Varsayılan Gitar" subtitle="Dokunarak akustik ve elektro arasında geçiş yap." value={guitarType} onPress={() => setGuitarType(guitarType === 'Akustik' ? 'Elektro' : 'Akustik')} accent={colors.gold} /><SettingRow icon={Hand} title="Solak Modu" subtitle="Arayüzü solak gitaristler için çevir." toggle={{ enabled: leftHanded, onChange: toggleLeftHanded }} /></SettingsSection>
    <SettingsSection title="Öğrenme Tercihleri"><SettingRow icon={GraduationCap} title="Deneyim Seviyesi" subtitle="Dokunarak seviyeni değiştir." value={skillLevelLabels[skillLevel]} onPress={cycleSkillLevel} accent={colors.cyan} /><SettingRow icon={Sparkles} title="Öncelikli Hedef" subtitle="Ders önerilerinin ana odağını değiştir." value={learningGoalLabels[primaryGoal]} onPress={cycleLearningGoal} /><SettingRow icon={Clock3} title="Günlük Pratik Hedefi" subtitle="Günlük ilerleme hedefini değiştir." value={`${dailyGoal} dk`} onPress={cycleDailyGoal} accent={colors.teal} /><SettingRow icon={RotateCcw} title="Tanıtımı Yeniden Aç" subtitle="Onboarding seçimlerini yeniden gözden geçir; mevcut ilerlemen korunur." onPress={restartOnboarding} accent={colors.gold} /></SettingsSection>
    <SettingsSection title="Görsel ve Performans"><SettingRow icon={Gauge} title="Grafik Kalitesi" subtitle="3D sahne detay seviyesi." value={graphicsQuality} onPress={cycleGraphicsQuality} accent={colors.cyan} /><SettingRow icon={Sparkles} title="Hareketi Azalt" subtitle="3D hedef titreşimini ve kamera geçişini azaltır; sistem tercihi de otomatik uygulanır." toggle={{ enabled: reduceMotion, onChange: toggleReduceMotion }} /><SettingRow icon={Moon} title="Görünüm" subtitle="Uygulama temasını seç." value="Koyu" accent={colors.gold} /></SettingsSection>
    <SettingsSection title="Ses ve Metronom"><SettingRow icon={Music2} title="Ses Seviyesi" subtitle="Dokunarak ses seviyesini değiştir." value={`%${Math.round(audioVolume * 100)}`} onPress={cycleAudioVolume} accent={colors.cyan} /><SettingRow icon={Gauge} title="Metronom" subtitle="Pratik temposunu takip eder." toggle={{ enabled: metronome, onChange: toggleMetronome }} accent={colors.teal} /></SettingsSection>
    <SettingsSection title="Bildirimler"><SettingRow icon={Bell} title="Bildirimler" subtitle="Ders hatırlatıcıları ve yenilikler." toggle={{ enabled: notifications, onChange: toggleNotifications }} /><SettingRow icon={Globe2} title="Yeni İçerik Duyuruları" subtitle="Yeni derslerden haberdar ol." toggle={{ enabled: notifications, onChange: toggleNotifications }} accent={colors.cyan} /></SettingsSection>
    <SettingsSection title="Gizlilik ve Veriler"><SettingRow icon={ShieldCheck} title="Mikrofon ve Canlı Dinleme" subtitle="Kapalı başlar. İzin yalnızca özelliği başlattığında sorulur; ham ses anlık ve yerel işlenir, kaydedilmez veya yüklenmez." value="Yerel" accent={colors.teal} /><SettingRow icon={Trash2} title="Öğrenme Verilerini Temizle" subtitle="Silinecek verileri gösterir ve işlemden önce onay ister." onPress={confirmClearLearningData} accent={colors.red} /></SettingsSection>
    <SettingsSection title="İlerleme Yedeği"><SettingRow icon={Download} title={backupBusy ? 'İşlem sürüyor…' : 'İlerlemeyi Dışa Aktar'} subtitle="Tamamlanan dersleri, oturumları, hedefleri, başarımları, favorileri ve tercihleri yalnızca sen istediğinde sürümlü JSON dosyasına yazar." disabled={backupBusy} onPress={() => void exportProgress()} /><SettingRow icon={Upload} title="İlerleme Yedeğini İçe Aktar" subtitle="Dosyayı doğrular, değişiklikleri önizletir ve onaydan sonra mevcut ilerlemeyle güvenle birleştirir." disabled={backupBusy} onPress={() => void importProgress()} accent={colors.cyan} /><AppText accessibilityLiveRegion="polite" variant="caption" style={styles.backupStatus}>{backupStatus}</AppText></SettingsSection>
  </Screen>;
}

function SettingsSection({ title, children }: React.PropsWithChildren<{ title: string }>) { return <View style={styles.section}><AppText variant="h2">{title}</AppText><GlassCard>{children}</GlassCard></View>; }
const styles = StyleSheet.create({ section: { gap: spacing.sm }, backupStatus: { color: colors.textMuted, paddingHorizontal: spacing.sm } });
