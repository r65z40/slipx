import { create } from "zustand";
import type { ViewingSession, DashboardStats, UserPreference } from "@slipx/types";

interface AppState {
  sessions: ViewingSession[];
  stats: DashboardStats | null;
  preferences: UserPreference | null;
  loading: boolean;
  setSessions: (sessions: ViewingSession[]) => void;
  setStats: (stats: DashboardStats) => void;
  setPreferences: (preferences: UserPreference) => void;
  setLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  sessions: [],
  stats: null,
  preferences: null,
  loading: false,
  setSessions: (sessions) => set({ sessions }),
  setStats: (stats) => set({ stats }),
  setPreferences: (preferences) => set({ preferences }),
  setLoading: (loading) => set({ loading }),
}));
