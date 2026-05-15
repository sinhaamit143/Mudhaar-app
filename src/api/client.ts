// ─────────────────────────────────────────────
// API Client — Axios instance with interceptors
//
// Request interceptor  → attaches JWT Bearer token
// Response interceptor → on 401, silently refreshes
//                        the token and retries once.
//                        On second 401, clears auth
//                        and redirects to login.
// ─────────────────────────────────────────────

import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios';

import { BASE_URL, ENDPOINTS, REQUEST_TIMEOUT_MS } from './constants';
import {
  getAccessToken,
  getRefreshToken,
  getUserName,
  saveTokens,
  clearTokens,
} from './tokenStorage';

// ── Internal flag to prevent infinite refresh loops ──
let isRefreshing = false;
/** Queue of callbacks waiting for the new token */
let refreshSubscribers: Array<(token: string) => void> = [];

const subscribeTokenRefresh = (cb: (token: string) => void) => {
  refreshSubscribers.push(cb);
};

const onTokenRefreshed = (newToken: string) => {
  refreshSubscribers.forEach(cb => cb(newToken));
  refreshSubscribers = [];
};

// ─────────────────────────────────────────────
// 1. Create the Axios instance
// ─────────────────────────────────────────────
const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ─────────────────────────────────────────────
// 2. REQUEST INTERCEPTOR
//    Reads the stored access token and injects
//    it as a Bearer header on every request.
// ─────────────────────────────────────────────
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// ─────────────────────────────────────────────
// 3. RESPONSE INTERCEPTOR
//    Handles 401 Unauthorized by:
//    a) Trying to refresh the access token once.
//    b) Retrying the original request with the
//       new token.
//    c) If refresh fails → clear all tokens so
//       the app can redirect to the login screen.
// ─────────────────────────────────────────────
apiClient.interceptors.response.use(
  // ✅ Success — pass response straight through
  response => response,

  // ❌ Error handling
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Only intercept 401s that haven't been retried yet
    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    // Mark this request as already retried
    originalRequest._retry = true;

    if (isRefreshing) {
      // Another refresh is already in flight — queue this request
      return new Promise(resolve => {
        subscribeTokenRefresh(newToken => {
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }
          resolve(apiClient(originalRequest));
        });
      });
    }

    // Start the refresh flow
    isRefreshing = true;
    try {
      const [storedRefreshToken, storedAccessToken, storedUserName] = await Promise.all([
        getRefreshToken(),
        getAccessToken(),
        getUserName(),
      ]);

      if (!storedRefreshToken || !storedAccessToken || !storedUserName) {
        throw new Error('Missing token data for refresh');
      }

      // Call the refresh endpoint directly (no interceptor to avoid loops)
      const { data } = await axios.post(
        `${BASE_URL}${ENDPOINTS.REFRESH_TOKEN}`,
        { 
          accessToken: storedAccessToken,
          refreshToken: storedRefreshToken,
          userName: storedUserName
        },
        { headers: { 'Content-Type': 'application/json' } },
      );

      const { accessToken, refreshToken: newRefreshToken, userName: newUserName } = data;

      // Persist new tokens
      await saveTokens(accessToken, newRefreshToken, newUserName || storedUserName);

      // Notify queued requests
      onTokenRefreshed(accessToken);

      // Retry the original request
      if (originalRequest.headers) {
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      }
      return apiClient(originalRequest);

    } catch (refreshError) {
      // Refresh failed — log the user out
      await clearTokens();
      refreshSubscribers = [];
      // Emit a custom event so navigation can redirect to login (Task 4)
      // router.replace('/login') will be hooked up in Task 4
      return Promise.reject(refreshError);

    } finally {
      isRefreshing = false;
    }
  },
);

export default apiClient;
