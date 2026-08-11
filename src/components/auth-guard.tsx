import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';
import { useAuthStore } from '@/stores';

// ---------------------------------------------------------------------------
// AuthGuard — membungkus protected route. Redirect ke login jika belum auth.
// ---------------------------------------------------------------------------

type AuthGuardProps = {
  children: ReactNode;
};

export function AuthGuard({ children }: AuthGuardProps) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (!isAuthenticated) {
    return <Redirect href="/" />;
  }

  return children;
}
