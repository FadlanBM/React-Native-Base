import '../global.css';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { Suspense, useEffect } from 'react';
import { useColorScheme } from 'nativewind';

import { ErrorBoundary } from '@/components/error-boundary';
import { LoadingScreen } from '@/components/loading-screen';
import { OfflineIndicator } from '@/components/offline-indicator';
import { StatusBar } from '@/components/status-bar';

import { useNetworkMonitor } from '@/hooks/useNetworkMonitor';
import { useAppStore } from '@/stores';

// ---------------------------------------------------------------------------
// QueryClient — global config untuk React Query
// ---------------------------------------------------------------------------

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 menit
    },
    mutations: {
      retry: 0,
    },
  },
});

// ---------------------------------------------------------------------------
// RootLayout
// ---------------------------------------------------------------------------

export default function RootLayout() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const theme = useAppStore((s) => s.theme);

  useNetworkMonitor();

  useEffect(() => {
    setColorScheme(theme);
  }, [theme]);

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar />
      <ErrorBoundary>
        <Suspense fallback={<LoadingScreen />}>
          <OfflineIndicator />
          <Stack />
        </Suspense>
      </ErrorBoundary>
    </QueryClientProvider>
  );
}



