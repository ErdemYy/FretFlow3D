import { useState } from 'react';
import { File, Paths } from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';
import * as Sharing from 'expo-sharing';
import { Bell, Download, Gauge, Globe2, Guitar, Hand, Languages, Moon, Music2, Sparkles, Upload } from 'lucide-react-native';
import { Alert, StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { AppText } from '@/components/ui/Typography';
import { GlassCard } from '@/components/ui/GlassCard';
import { SettingRow } from '@/components/ui/SettingRow';
import { colors, spacing } from '@/theme/tokens';
import { useAppStore } from '@/store/useAppStore';
import { createProgressBackup, mergeProgressBackup, parseProgressBackup, previewProgressImport } from '@/features/progress/backup';

export default function SettingsScreen() {
  const { guitarType, leftHanded, graphicsQuality, reduceMotion, audioVolume, metronome, notifications, toggleLeftHanded, toggleReduceMotion, cycleGraphicsQuality, cycleAudioVolume, toggleMetronome, toggleNotifications, applyImportedProgress } = useAppStore();
  const [backupStatus, setBackupStatus] = useState('Yedek yalnızca sen istediğinde oluşturulur; mikrofon sesi veya cihaz kimliği içermez.');
  const [backupBusy, setBackupBusy] = useState(false);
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
    <SettingsSection title="Genel"><SettingRow icon={Languages} title="Dil" subtitle="Uygulama dilini seç." value="Türkçe" /><SettingRow icon={Guitar} title="Varsayılan Gitar" subtitle="Uygulama açılış tercihin." value={guitarType} accent={colors.gold} /><SettingRow icon={Hand} title="Solak Modu" subtitle="Arayüzü solak gitaristler için çevir." toggle={{ enabled: leftHanded, onChange: toggleLeftHanded }} /></SettingsSection>
    <SettingsSection title="Görsel ve Performans"><SettingRow icon={Gauge} title="Grafik Kalitesi" subtitle="3D sahne detay seviyesi." value={graphicsQuality} onPress={cycleGraphicsQuality} accent={colors.cyan} /><SettingRow icon={Sparkles} title="Hareketi Azalt" subtitle="3D hedef titreşimini ve kamera geçişini azaltır; sistem tercihi de otomatik uygulanır." toggle={{ enabled: reduceMotion, onChange: toggleReduceMotion }} /><SettingRow icon={Moon} title="Görünüm" subtitle="Uygulama temasını seç." value="Koyu" accent={colors.gold} /></SettingsSection>
    <SettingsSection title="Ses ve Metronom"><SettingRow icon={Music2} title="Ses Seviyesi" subtitle="Dokunarak ses seviyesini değiştir." value={`%${Math.round(audioVolume * 100)}`} onPress={cycleAudioVolume} accent={colors.cyan} /><SettingRow icon={Gauge} title="Metronom" subtitle="Pratik temposunu takip eder." toggle={{ enabled: metronome, onChange: toggleMetronome }} accent={colors.teal} /></SettingsSection>
    <SettingsSection title="Bildirimler"><SettingRow icon={Bell} title="Bildirimler" subtitle="Ders hatırlatıcıları ve yenilikler." toggle={{ enabled: notifications, onChange: toggleNotifications }} /><SettingRow icon={Globe2} title="Yeni İçerik Duyuruları" subtitle="Yeni derslerden haberdar ol." toggle={{ enabled: notifications, onChange: toggleNotifications }} accent={colors.cyan} /></SettingsSection>
    <SettingsSection title="İlerleme Yedeği"><SettingRow icon={Download} title={backupBusy ? 'İşlem sürüyor…' : 'İlerlemeyi Dışa Aktar'} subtitle="Tamamlanan dersleri, oturumları, hedefleri, başarımları, favorileri ve tercihleri sürümlü JSON dosyasına yazar." onPress={() => void exportProgress()} /><SettingRow icon={Upload} title="İlerleme Yedeğini İçe Aktar" subtitle="Dosyayı doğrular, değişiklikleri önizletir ve onaydan sonra mevcut ilerlemeyle güvenle birleştirir." onPress={() => void importProgress()} accent={colors.cyan} /><AppText accessibilityLiveRegion="polite" variant="caption" style={styles.backupStatus}>{backupStatus}</AppText></SettingsSection>
  </Screen>;
}

function SettingsSection({ title, children }: React.PropsWithChildren<{ title: string }>) { return <View style={styles.section}><AppText variant="h2">{title}</AppText><GlassCard>{children}</GlassCard></View>; }
const styles = StyleSheet.create({ section: { gap: spacing.sm }, backupStatus: { color: colors.textMuted, paddingHorizontal: spacing.sm } });
