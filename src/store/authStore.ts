import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '@/types';
import { storage } from '@/utils/storage';

interface AuthState {
  token: string | null;
  user: Omit<User, 'password'> | null;
  pendingUserId: string | null;
  isAuthenticated: boolean;
  setSession: (token: string, user: Omit<User, 'password'>) => void;
  setPendingUserId: (id: string) => void;
  clearSession: () => void;
  role: () => UserRole | null;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      pendingUserId: null,
      isAuthenticated: false,
      setSession: (token, user) => {
        storage.set(storage.keys.auth, { token, user });
        set({ token, user, isAuthenticated: true, pendingUserId: null });
      },
      setPendingUserId: (id) => set({ pendingUserId: id }),
      clearSession: () => {
        storage.remove(storage.keys.auth);
        set({ token: null, user: null, isAuthenticated: false, pendingUserId: null });
      },
      role: () => get().user?.role ?? null,
    }),
    {
      name: 'cp-auth-store',
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        pendingUserId: state.pendingUserId,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.user && state?.token) {
          state.isAuthenticated = true;
        }
      },
    }
  )
);
