import React, { createContext, useContext } from 'react';
import { useAppState } from '../hooks/useAppState';
import type { AppState } from '../hooks/useAppState';

const AppContext = createContext<ReturnType<typeof useAppState> | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const state = useAppState();
  return <AppContext.Provider value={state}>{children}</AppContext.Provider>;
}

export function useGame() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useGame must be used within AppProvider');
  }
  return ctx;
}
