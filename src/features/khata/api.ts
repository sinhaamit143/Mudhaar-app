// ─────────────────────────────────────────────
// Khata — API Service Functions
// API: /api/v1/khata
// ─────────────────────────────────────────────

import apiClient from '../../api/client';
import { ENDPOINTS } from '../../api/constants';
import type {
  Khata,
  KhataRequestModel,
  KhataListResponse,
  PendingKhata,
} from './types';

export const getKhataList = async (params: KhataRequestModel): Promise<KhataListResponse> => {
  const response = await apiClient.post(ENDPOINTS.KHATA_LIST, params);
  return response.data;
};

export const saveKhata = async (entries: Khata[]): Promise<void> => {
  await apiClient.post(ENDPOINTS.SAVE_KHATA, entries);
};

export const getPendingKhata = async (customerId: number): Promise<PendingKhata[]> => {
  const response = await apiClient.get(ENDPOINTS.PENDING_KHATA(customerId));
  return response.data;
};

export const downloadKhataPdf = async (customerId: number): Promise<Blob> => {
  const response = await apiClient.post(
    ENDPOINTS.DOWNLOAD_PDF(customerId),
    {},
    { responseType: 'blob' },
  );
  return response.data;
};
