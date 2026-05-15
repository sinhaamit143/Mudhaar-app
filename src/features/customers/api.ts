// ─────────────────────────────────────────────
// Customers — API Service Functions
// API: /api/v1/customer
// ─────────────────────────────────────────────

import apiClient from '../../api/client';
import { ENDPOINTS } from '../../api/constants';
import type {
  Customer,
  CreateCustomerRequest,
  UpdateCustomerRequest,
  DeleteCustomerRequest,
  CustomerListResponse,
} from './types';

export const getCustomerList = async (): Promise<CustomerListResponse> => {
  const response = await apiClient.get(ENDPOINTS.CUSTOMER_LIST);
  return response.data;
};

export const createCustomer = async (data: CreateCustomerRequest): Promise<Customer> => {
  const response = await apiClient.post(ENDPOINTS.CREATE_CUSTOMER, data);
  return response.data;
};

export const updateCustomer = async (data: UpdateCustomerRequest): Promise<Customer> => {
  const response = await apiClient.put(ENDPOINTS.UPDATE_CUSTOMER, data);
  return response.data;
};

export const deleteCustomer = async (data: DeleteCustomerRequest): Promise<void> => {
  await apiClient.delete(ENDPOINTS.DELETE_CUSTOMER, { data });
};
