import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Redirect } from 'expo-router';

import { Input } from '@/components/input';
import { ThemeRow } from '@/components/theme-toggle';
import { useLoginMutation } from '@/hooks/queries/useAuth';
import { useAuthStore } from '@/stores';

export default function HomeScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { mutateAsync, isPending, isError, error } = useLoginMutation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  // Redirect ke halaman utama jika sudah login
  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  const emailError =
    email.length > 0 && !email.includes('@')
      ? 'Masukkan alamat email yang valid.'
      : undefined;

  const handleLogin = async () => {
    if (!email || !password) return;
    await mutateAsync({ email, password });
  };

  return (
    <ScrollView
      className="flex-1 bg-white dark:bg-slate-950"
      contentContainerClassName="flex-grow justify-center px-6 py-12"
      keyboardShouldPersistTaps="handled"
    >
      <View className="mx-auto w-full max-w-md gap-6">
        <View className="gap-2">
          <Text className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Selamat datang
          </Text>
          <Text className="text-base leading-6 text-slate-500 dark:text-slate-400">
            Masukkan detail akun untuk melanjutkan.
          </Text>
        </View>

        {isError && (
          <View className="rounded-xl bg-rose-50 px-4 py-3 dark:bg-rose-950/30">
            <Text className="text-sm text-rose-600 dark:text-rose-400">
              {error?.message ?? 'Login gagal. Silakan coba lagi.'}
            </Text>
          </View>
        )}

        {isAuthenticated && (
          <View className="rounded-xl bg-emerald-50 px-4 py-3 dark:bg-emerald-950/30">
            <Text className="text-sm text-emerald-600 dark:text-emerald-400">
              Login berhasil! 🎉
            </Text>
          </View>
        )}

        <Input
          autoCapitalize="none"
          autoComplete="email"
          error={emailError}
          helperText="Kami tidak akan membagikan email Anda."
          keyboardType="email-address"
          label="Email"
          onChangeText={setEmail}
          placeholder="nama@contoh.com"
          value={email}
        />

        <Input
          autoComplete="password"
          helperText="Minimal 8 karakter."
          label="Password"
          onChangeText={setPassword}
          placeholder="Masukkan password"
          secureTextEntry
          value={password}
        />

        <Pressable
          accessibilityLabel="Masuk ke akun"
          accessibilityRole="button"
          className={`items-center rounded-xl px-6 py-3.5 ${isPending ? 'opacity-60' : ''}`}
          disabled={isPending || !email || !password}
          onPress={handleLogin}
          style={{ backgroundColor: '#8b5cf6' }}
        >
          <Text className="text-base font-semibold text-white">
            {isPending ? 'Memproses...' : 'Masuk'}
          </Text>
        </Pressable>

        <ThemeRow label="Dark Mode" />
      </View>
    </ScrollView>
  );
}

