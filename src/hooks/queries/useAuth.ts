import { useMutation, UseMutationResult } from '@tanstack/react-query';
import { authService, LoginPayload, LoginResponse } from '@/api/services/auth.service';
import { useAuthStore } from '@/stores/useAuthStore';

// ---------------------------------------------------------------------------
// useLoginMutation — hook untuk melakukan login
// ---------------------------------------------------------------------------

export function useLoginMutation(): UseMutationResult<LoginResponse, Error, LoginPayload> {
  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: (payload) => authService.login(payload),

    onSuccess: (data) => {
      // Simpan token dan user ke Zustand
      useAuthStore.getState().setAuth(data.token, data.user);
    },

    onError: (error) => {
      // Log error atau trigger toast/notification
      console.error('[useLoginMutation] Login gagal:', error.message);
    },
  });
}

// ---------------------------------------------------------------------------
// useLogout — fungsi utilitas untuk logout
// ---------------------------------------------------------------------------

export function useLogout() {
  return () => {
    useAuthStore.getState().clearAuth();
  };
}
