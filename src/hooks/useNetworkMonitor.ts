import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { useEffect } from 'react';
import { useNetworkStore } from '@/stores/useNetworkStore';

// ---------------------------------------------------------------------------
// useNetworkMonitor — subscribe ke perubahan koneksi jaringan
// ---------------------------------------------------------------------------

export function useNetworkMonitor() {
  const setNetworkState = useNetworkStore((s) => s.setNetworkState);

  useEffect(() => {
    // Subscribe ke perubahan jaringan real-time
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      setNetworkState({
        isConnected: state.isConnected ?? true,
        isInternetReachable: state.isInternetReachable,
      });
    });

    return () => unsubscribe();
  }, [setNetworkState]);
}
