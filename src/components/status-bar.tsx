import { StatusBar as RNStatusBar, StatusBarProps } from 'react-native';
import { useAppStore } from '@/stores';

export function StatusBar({ barStyle, backgroundColor, translucent = false, ...props }: StatusBarProps) {
  const theme = useAppStore((s) => s.theme);

  return (
    <RNStatusBar
      barStyle={barStyle ?? (theme === 'dark' ? 'light-content' : 'dark-content')}
      backgroundColor={backgroundColor ?? (theme === 'dark' ? '#000000' : '#ffffff')}
      translucent={translucent}
      {...props}
    />
  );
}
