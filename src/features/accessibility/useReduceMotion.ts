import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useAppStore } from '@/store/useAppStore';

export function useReduceMotion() {
  const preference = useAppStore((state) => state.reduceMotion);
  const [systemPreference, setSystemPreference] = useState(false);
  useEffect(() => {
    let mounted = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => { if (mounted) setSystemPreference(enabled); });
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setSystemPreference);
    return () => { mounted = false; subscription.remove(); };
  }, []);
  return preference || systemPreference;
}
