// ─────────────────────────────────────────────
// Auth — API Service Functions
// API: /api/v1/login & /api/v1/account
// ─────────────────────────────────────────────

import apiClient from '../../api/client';
import { ENDPOINTS } from '../../api/constants';
import type {
  LoginRequest,
  LoginResponse,
  TokenModel,
  ValidateTokenModel,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  ResetPasswordRequest,
  RegisterRequest,
  RegisterResponse,
} from './types';

export const signIn = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await apiClient.post(ENDPOINTS.SIGN_IN, data);
  // Handle case where API returns an array [LoginResponse] instead of a single object
  if (Array.isArray(response.data)) {
    return response.data[0];
  }
  return response.data;
};

export const signOut = async (data: TokenModel): Promise<void> => {
  await apiClient.post(ENDPOINTS.SIGN_OUT, data);
};

export const refreshToken = async (data: TokenModel): Promise<TokenModel> => {
  const response = await apiClient.post(ENDPOINTS.REFRESH_TOKEN, data);
  return response.data;
};

export const validateToken = async (data: ValidateTokenModel): Promise<ValidateTokenModel> => {
  const response = await apiClient.post(ENDPOINTS.VALIDATE_TOKEN, data);
  return response.data;
};

export const forgotPassword = async (data: ForgotPasswordRequest): Promise<ForgotPasswordResponse> => {
  const response = await apiClient.post(ENDPOINTS.FORGOT_PASSWORD, data);
  return response.data;
};

export const resetPassword = async (data: ResetPasswordRequest): Promise<void> => {
  await apiClient.post(ENDPOINTS.RESET_PASSWORD, data);
};

export const register = async (data: RegisterRequest): Promise<RegisterResponse> => {
  const response = await apiClient.post(ENDPOINTS.CREATE_USER, data);
  return response.data;
};
