import { Pressable, Text, View } from 'react-native';
import { useColorScheme } from 'nativewind';

import { useAppStore } from '@/stores';

// ---------------------------------------------------------------------------
// ThemeToggle — ikon toggle bulat, gunakan di header
// ---------------------------------------------------------------------------

export function ThemeToggle() {
  const { colorScheme } = useColorScheme();
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const isDark = colorScheme === 'dark';

  return (
    <Pressable
      accessibilityLabel="Toggle dark mode"
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
      className="active:scale-90 h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800"
      onPress={toggleTheme}
    >
      <Text className="text-lg">{isDark ? '🌙' : '☀️'}</Text>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// ThemeRow — baris label + switch, gunakan di dalam konten
// ---------------------------------------------------------------------------

type ThemeRowProps = {
  label?: string;
};

export function ThemeRow({ label = 'Dark Mode' }: ThemeRowProps) {
  const { colorScheme } = useColorScheme();
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const isDark = colorScheme === 'dark';

  return (
    <Pressable
      accessibilityLabel={`Toggle ${label.toLowerCase()}`}
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
      className="flex-row items-center justify-between rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 dark:border-slate-200 dark:bg-slate-100"
      onPress={toggleTheme}
    >
      <Text className="text-base font-medium text-white dark:text-slate-900">
        {label}
      </Text>

      <View
        className="h-8 w-14 justify-center rounded-full px-0.5"
        style={{ backgroundColor: isDark ? '#8b5cf6' : '#475569' }}
      >
        <View
          className="h-7 w-7 rounded-full bg-white"
          style={{
            alignSelf: isDark ? 'flex-end' : 'flex-start',
          }}
        />
      </View>
    </Pressable>
  );
}

