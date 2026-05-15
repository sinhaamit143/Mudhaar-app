// ─────────────────────────────────────────────
// CashFlow — API Service Functions
// API: /api/v1/cashflow
// ─────────────────────────────────────────────

import apiClient from '../../api/client';
import { ENDPOINTS } from '../../api/constants';
import type { CashFlow, ViewCashFlow } from './types';

export const getCashFlowList = async (): Promise<ViewCashFlow> => {
  const response = await apiClient.get(ENDPOINTS.CASH_FLOW_LIST);
  return response.data;
};

export const createCashFlow = async (data: CashFlow): Promise<CashFlow> => {
  const response = await apiClient.post(ENDPOINTS.CREATE_CASH_FLOW, data);
  return response.data;
};
