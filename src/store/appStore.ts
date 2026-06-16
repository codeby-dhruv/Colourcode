import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  theme: 'dark' | 'light';
  onboardingDone: boolean;
  setTheme: (theme: 'dark' | 'light') => void;
  setOnboardingDone: (done: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      onboardingDone: false,
      setTheme: (theme) => set({ theme }),
      setOnboardingDone: (done) => set({ onboardingDone: done }),
    }),
    { name: 'cp-app-store' }
  )
);
