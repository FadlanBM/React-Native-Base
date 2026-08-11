import { create } from 'zustand';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
}

export interface AuthActions {
  setAuth: (token: string, user: User) => void;
  clearAuth: () => void;
}

export type AuthStore = AuthState & AuthActions;

// ---------------------------------------------------------------------------
// Initial values
// ---------------------------------------------------------------------------

const initialState: AuthState = {
  token: null,
  user: null,
  isAuthenticated: false,
} as const;

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

export const useAuthStore = create<AuthStore>()((set) => ({
  ...initialState,

  setAuth: (token, user) => set({ token, user, isAuthenticated: true }),
  clearAuth: () => set({ ...initialState }),
}));
