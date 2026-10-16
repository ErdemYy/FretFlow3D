import { Tabs } from 'expo-router';
import { BottomNav } from '@/components/navigation/BottomNav';

export default function TabsLayout() {
  return <Tabs tabBar={(props) => <BottomNav {...props} />} screenOptions={{ headerShown: false }}>
    <Tabs.Screen name="index" options={{ title: 'Ana Sayfa' }} />
    <Tabs.Screen name="songs" options={{ title: 'Şarkılar' }} />
    <Tabs.Screen name="studio" options={{ title: 'Stüdyo' }} />
    <Tabs.Screen name="chords" options={{ title: 'Akorlar' }} />
    <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
    <Tabs.Screen name="practice" options={{ href: null }} />
    <Tabs.Screen name="song-detail" options={{ href: null }} />
    <Tabs.Screen name="lesson" options={{ href: null }} />
    <Tabs.Screen name="settings" options={{ href: null }} />
  </Tabs>;
}
