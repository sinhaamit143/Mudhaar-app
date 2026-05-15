// ─────────────────────────────────────────────
// Token Storage — Secure key-value store
// Uses expo-secure-store on native (encrypted)
// Falls back to in-memory on web.
// ─────────────────────────────────────────────

import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY  = 'mudhaar_access_token';
const REFRESH_TOKEN_KEY = 'mudhaar_refresh_token';
const USERNAME_KEY = 'mudhaar_username';
const FULLNAME_KEY = 'mudhaar_fullname';
const ROLE_KEY = 'mudhaar_role';

// ── Web fallback (SecureStore not available on web) ──
const webStore = {
  getItemAsync:    async (key: string) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
    return null;
  },
  setItemAsync:    async (key: string, value: string) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  },
  deleteItemAsync: async (key: string) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  },
};

const store = Platform.OS === 'web' ? webStore : SecureStore;

// ── Public helpers ────────────────────────────

export const getAccessToken = (): Promise<string | null> =>
  store.getItemAsync(ACCESS_TOKEN_KEY);

export const getRefreshToken = (): Promise<string | null> =>
  store.getItemAsync(REFRESH_TOKEN_KEY);

export const getUserName = (): Promise<string | null> =>
  store.getItemAsync(USERNAME_KEY);

export const getFullName = (): Promise<string | null> =>
  store.getItemAsync(FULLNAME_KEY);

export const getRole = (): Promise<string | null> =>
  store.getItemAsync(ROLE_KEY);

export const saveTokens = async (access: string, refresh: string, username: string, fullName?: string, role?: string) => {
  try {
    await Promise.all([
      store.setItemAsync(ACCESS_TOKEN_KEY, access),
      store.setItemAsync(REFRESH_TOKEN_KEY, refresh),
      store.setItemAsync(USERNAME_KEY, username),
      store.setItemAsync(FULLNAME_KEY, fullName || ''),
      store.setItemAsync(ROLE_KEY, role || ''),
    ]);
  } catch (error) {
    console.error('Error saving tokens', error);
  }
};

export const clearTokens = async (): Promise<void> => {
  await Promise.all([
    store.deleteItemAsync(ACCESS_TOKEN_KEY),
    store.deleteItemAsync(REFRESH_TOKEN_KEY),
    store.deleteItemAsync(USERNAME_KEY),
    store.deleteItemAsync(FULLNAME_KEY),
    store.deleteItemAsync(ROLE_KEY),
  ]);
};
