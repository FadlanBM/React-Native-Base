import { ActivityIndicator, Text, View } from 'react-native';
import { useAppStore } from '@/stores';

// ---------------------------------------------------------------------------
// LoadingScreen — splash / loading overlay
// ---------------------------------------------------------------------------

type LoadingScreenProps = {
  message?: string;
};

export function LoadingScreen({ message = 'Memuat...' }: LoadingScreenProps) {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';

  return (
    <View className="flex-1 items-center justify-center gap-6 bg-white dark:bg-slate-950">
      <ActivityIndicator
        size="large"
        color={isDark ? '#8b5cf6' : '#7c3aed'}
      />
      <Text className="text-base font-medium text-slate-500 dark:text-slate-400">
        {message}
      </Text>
    </View>
  );
}
