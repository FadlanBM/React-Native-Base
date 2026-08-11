import { create } from 'zustand';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface NetworkState {
  isConnected: boolean;
  isInternetReachable: boolean | null;
}

export interface NetworkActions {
  setNetworkState: (state: NetworkState) => void;
}

export type NetworkStore = NetworkState & NetworkActions;

// ---------------------------------------------------------------------------
// Initial values
// ---------------------------------------------------------------------------

const initialState: NetworkState = {
  isConnected: true,
  isInternetReachable: true,
} as const;

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

export const useNetworkStore = create<NetworkStore>()((set) => ({
  ...initialState,

  setNetworkState: (state) => set(state),
}));
