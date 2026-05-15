// ─────────────────────────────────────────────
// Zustand Auth Store
// Persists tokens securely via tokenStorage.ts
// ─────────────────────────────────────────────

import { create } from 'zustand';
import { signIn, signOut } from '../features/auth/api';
import { 
  saveTokens, 
  clearTokens, 
  getAccessToken, 
  getRefreshToken, 
  getUserName, 
  getFullName, 
  getRole 
} from '../api/tokenStorage';
import type { LoginRequest, AuthUser } from '../features/auth/types';
import { router } from 'expo-router';

interface AuthStore {
  // ── State ────────────────────────────────────
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // ── Actions ──────────────────────────────────
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  /** Call on app start to rehydrate from SecureStore */
  rehydrate: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  // ── Initial State ────────────────────────────
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  // ── Login ────────────────────────────────────
  login: async (credentials: LoginRequest) => {
    set({ isLoading: true, error: null });
    try {
      // 0. Clear any stale data before login
      await clearTokens();
      
      const response = await signIn(credentials);

      // Persist tokens and user info to SecureStore
      const finalUserName = response.userName || credentials.userName;
      await saveTokens(
        response.accessToken, 
        response.refreshToken, 
        finalUserName, 
        response.fullName, 
        response.userRoles
      );

      set({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        isAuthenticated: true,
        isLoading: false,
        error: null,
        user: { 
          id: '', 
          username: finalUserName, 
          fullName: response.fullName,
          role: response.userRoles 
        },
      });
    } catch (err: any) {
      const message =
        err?.response?.data?.message ??
        err?.message ??
        'Invalid username or password.';
      set({ isLoading: false, error: message, isAuthenticated: false });
    }
  },

  // ── Logout ───────────────────────────────────
  logout: async () => {
    // 1. Get state before clearing
    const { accessToken, refreshToken, user } = get();
    const userName = user?.username;
    
    // 2. Clear local state immediately for snappy UI
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      error: null,
    });

    // 3. Clear storage
    try {
      await clearTokens();
      
      // 4. Try to notify backend (optional/best effort)
      if (accessToken && refreshToken && userName) {
        await signOut({ accessToken, refreshToken, userName });
      }
    } catch (err) {
      console.warn('Logout API/Storage error:', err);
    } finally {
      // 5. Always redirect to login
      router.replace('/(auth)/login');
    }
  },

  // ── Rehydrate (app start) ────────────────────
  rehydrate: async () => {
    set({ isLoading: true });
    try {
      const [access, refresh, userName, fullName, role] = await Promise.all([
        getAccessToken(),
        getRefreshToken(),
        getUserName(),
        getFullName(),
        getRole(),
      ]);
      if (access && refresh && userName) {
        set({
          accessToken: access,
          refreshToken: refresh,
          user: { 
            id: '', 
            username: userName, 
            fullName: fullName ?? undefined, 
            role: role ?? undefined 
          },
          isAuthenticated: true,
        });
      }
    } catch {
      // No stored tokens — stay unauthenticated
    } finally {
      set({ isLoading: false });
    }
  },

  // ── Clear Error ──────────────────────────────
  clearError: () => set({ error: null }),
}));
