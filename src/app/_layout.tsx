import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold } from '@expo-google-fonts/manrope';
import { PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold } from '@expo-google-fonts/plus-jakarta-sans';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useAppStore } from '@/store/useAppStore';

export default function RootLayout() {
  const [loaded] = useFonts({ Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold, PlusJakartaSans_400Regular, PlusJakartaSans_500Medium, PlusJakartaSans_600SemiBold, PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold });
  const hasHydrated = useAppStore((state) => state.hasHydrated);
  const onboardingCompleted = useAppStore((state) => state.onboardingCompleted);
  if (!loaded || !hasHydrated) return <View accessibilityRole="progressbar" accessibilityLabel="FretFlow hazırlanıyor" style={styles.loading}><ActivityIndicator color="#A78BFA" size="large" /><Text style={styles.loadingTitle}>FretFlow 3D</Text><Text style={styles.loadingCopy}>{loaded ? 'İlerlemen güvenle yükleniyor…' : 'Yazı tipleri ve arayüz hazırlanıyor…'}</Text></View>;
  return <SafeAreaProvider><StatusBar style="light" /><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#030812' }, animation: 'fade' }}><Stack.Protected guard={onboardingCompleted}><Stack.Screen name="(tabs)" /><Stack.Screen name="performance-lab" /><Stack.Screen name="+not-found" /></Stack.Protected><Stack.Protected guard={!onboardingCompleted}><Stack.Screen name="onboarding" /></Stack.Protected></Stack></SafeAreaProvider>;
}

const styles = StyleSheet.create({ loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: '#030812' }, loadingTitle: { color: '#F5F7FF', fontSize: 24, fontWeight: '700' }, loadingCopy: { color: '#9AA8BD', fontSize: 14 } });
