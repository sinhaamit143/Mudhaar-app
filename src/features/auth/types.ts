// ─────────────────────────────────────────────
// Auth — TypeScript Types
// API: /api/v1/login & /api/v1/account
// ─────────────────────────────────────────────

export interface LoginRequest {
  userName: string;
  password: string;
  mPin?: string;
  rememberMe?: boolean;
  type?: string;
}

export interface LoginResponse {
  userName: string;
  fullName: string;
  userRoles: string;
  accessToken: string;
  refreshToken: string;
}

export interface TokenModel {
  userName: string;
  accessToken: string;
  refreshToken: string;
}

export interface ValidateTokenModel {
  token: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  message: string;
  resetToken?: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface AuthUser {
  id: string;
  username: string;
  fullName?: string;
  email?: string;
  role?: string;
}

export interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface RegisterRequest {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  password: string;
  captchResponse: string;
}

export interface RegisterResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  // ... other fields if needed
}
