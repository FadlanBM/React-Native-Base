import { create } from 'zustand';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ThemePreference = 'light' | 'dark';

export interface AppState {
  theme: ThemePreference;
}

export interface AppActions {
  setTheme: (theme: ThemePreference) => void;
  toggleTheme: () => void;
}

export type AppStore = AppState & AppActions;

// ---------------------------------------------------------------------------
// Initial values
// ---------------------------------------------------------------------------

const initialState: AppState = {
  theme: 'dark',
} as const;

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

export const useAppStore = create<AppStore>()((set) => ({
  ...initialState,

  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
}));


