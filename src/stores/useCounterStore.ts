import { create } from 'zustand';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface CounterState {
  count: number;
}

export interface CounterActions {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
  setCount: (count: number) => void;
}

export type CounterStore = CounterState & CounterActions;

// ---------------------------------------------------------------------------
// Initial values
// ---------------------------------------------------------------------------

const initialState: CounterState = {
  count: 0,
} as const;

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

export const useCounterStore = create<CounterStore>()((set) => ({
  ...initialState,

  increment: () => set((s) => ({ count: s.count + 1 })),
  decrement: () => set((s) => ({ count: s.count - 1 })),
  reset: () => set({ count: initialState.count }),
  setCount: (count) => set({ count }),
}));
