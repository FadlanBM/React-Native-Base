import { useEffect, useRef } from 'react';
import { Animated, Text } from 'react-native';
import { useNetworkStore } from '@/stores/useNetworkStore';

// ---------------------------------------------------------------------------
// OfflineIndicator — bar notifikasi saat koneksi terputus
// ---------------------------------------------------------------------------

export function OfflineIndicator() {
  const isConnected = useNetworkStore((s) => s.isConnected);
  const translateY = useRef(new Animated.Value(-100)).current;
  const isOffline = !isConnected;

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: isOffline ? 0 : -100,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isOffline, translateY]);

  return (
    <Animated.View
      className="absolute left-0 right-0 top-0 z-50 items-center bg-rose-500 py-2.5"
      style={{ transform: [{ translateY }] }}
    >
      <Text className="text-sm font-semibold text-white">
        No internet connection
      </Text>
    </Animated.View>
  );
}
