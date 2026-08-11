import { Tabs } from 'expo-router';
import { AuthGuard } from '@/components/auth-guard';

export default function TabsLayout() {
  return (
    <AuthGuard>
      <Tabs>
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
      </Tabs>
    </AuthGuard>
  );
}
