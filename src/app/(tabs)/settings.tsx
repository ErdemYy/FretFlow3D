import { Bell, Cloud, Download, Gauge, Globe2, Guitar, Hand, Languages, Moon, Music2, RotateCcw, Sparkles } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { AppText } from '@/components/ui/Typography';
import { GlassCard } from '@/components/ui/GlassCard';
import { SettingRow } from '@/components/ui/SettingRow';
import { colors, spacing } from '@/theme/tokens';
import { useAppStore } from '@/store/useAppStore';

export default function SettingsScreen() {
  const { guitarType, leftHanded, graphicsQuality, audioVolume, metronome, notifications, toggleLeftHanded, cycleGraphicsQuality, cycleAudioVolume, toggleMetronome, toggleNotifications } = useAppStore();
  return <Screen><ScreenHeader title="Ayarlar" subtitle="Deneyimini kendi tarzına göre özelleştir." />
    <SettingsSection title="Genel"><SettingRow icon={Languages} title="Dil" subtitle="Uygulama dilini seç." value="Türkçe" /><SettingRow icon={Guitar} title="Varsayılan Gitar" subtitle="Uygulama açılış tercihin." value={guitarType} accent={colors.gold} /><SettingRow icon={Hand} title="Solak Modu" subtitle="Arayüzü solak gitaristler için çevir." toggle={{ enabled: leftHanded, onChange: toggleLeftHanded }} /></SettingsSection>
    <SettingsSection title="Görsel ve Performans"><SettingRow icon={Gauge} title="Grafik Kalitesi" subtitle="3D sahne detay seviyesi." value={graphicsQuality} onPress={cycleGraphicsQuality} accent={colors.cyan} /><SettingRow icon={Sparkles} title="Animasyon Kalitesi" subtitle="Geçiş ve nota efektleri." value="Yüksek" /><SettingRow icon={Moon} title="Görünüm" subtitle="Uygulama temasını seç." value="Koyu" accent={colors.gold} /></SettingsSection>
    <SettingsSection title="Ses ve Metronom"><SettingRow icon={Music2} title="Ses Seviyesi" subtitle="Dokunarak ses seviyesini değiştir." value={`%${Math.round(audioVolume * 100)}`} onPress={cycleAudioVolume} accent={colors.cyan} /><SettingRow icon={Gauge} title="Metronom" subtitle="Pratik temposunu takip eder." toggle={{ enabled: metronome, onChange: toggleMetronome }} accent={colors.teal} /></SettingsSection>
    <SettingsSection title="Bildirimler"><SettingRow icon={Bell} title="Bildirimler" subtitle="Ders hatırlatıcıları ve yenilikler." toggle={{ enabled: notifications, onChange: toggleNotifications }} /><SettingRow icon={Globe2} title="Yeni İçerik Duyuruları" subtitle="Yeni derslerden haberdar ol." toggle={{ enabled: notifications, onChange: toggleNotifications }} accent={colors.cyan} /></SettingsSection>
    <SettingsSection title="Veri ve Hesap"><SettingRow icon={Cloud} title="Verilerimi Yedekle" subtitle="İlerlemeni bulutta güvenle sakla." /><SettingRow icon={Download} title="Verileri Dışa Aktar" subtitle="Pratik verilerini dosya olarak indir." /><SettingRow icon={RotateCcw} title="Tüm Verileri Sıfırla" subtitle="İlerleme, ayarlar ve istatistikleri temizle." accent={colors.red} /></SettingsSection>
  </Screen>;
}

function SettingsSection({ title, children }: React.PropsWithChildren<{ title: string }>) { return <View style={styles.section}><AppText variant="h2">{title}</AppText><GlassCard>{children}</GlassCard></View>; }
const styles = StyleSheet.create({ section: { gap: spacing.sm } });
