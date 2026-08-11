import { Text, View } from 'react-native';

import { ThemeRow } from '@/components/theme-toggle';
import { useAppStore } from '@/stores';

export default function TabHome() {
  const theme = useAppStore((s) => s.theme);

  return (
    <View className="flex-1 items-center justify-center gap-6 bg-white px-6 dark:bg-gray-900">
      <Text className="text-2xl font-bold text-gray-900 dark:text-white">
        Tab Home
      </Text>

      <View className="w-full max-w-xs gap-2">
        <ThemeRow label="Dark Mode" />
        <Text className="text-center text-xs text-gray-400">
          Current: {theme}
        </Text>
      </View>
    </View>
  );
}

