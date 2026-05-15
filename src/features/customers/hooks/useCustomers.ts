// ─────────────────────────────────────────────
// useCustomers — Customers custom hook
// ─────────────────────────────────────────────

import { useState, useEffect, useCallback } from 'react';
import type { Customer } from '../types';
import { getCustomerList, createCustomer, updateCustomer, deleteCustomer } from '../api';

export const useCustomers = () => {
  const [list, setList] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCustomers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getCustomerList();
      // Swagger says it returns Product, but the endpoint name is customer-list. 
      // We'll treat the response.data as the list of customers.
      const customers = Array.isArray(response) ? response : (response as any).data || [];
      setList(customers);
    } catch (err: any) {
      setError(err?.message ?? 'Failed to load customers');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addCustomer = useCallback(async (data: Omit<Customer, 'id'>) => {
    setIsLoading(true);
    setError(null);
    try {
      await createCustomer(data);
      await fetchCustomers(); // Refresh the list
    } catch (err: any) {
      const msg = err.response?.data?.message || err?.message || 'Failed to add customer';
      setError(msg);
      throw new Error(msg);
    } finally {
      setIsLoading(false);
    }
  }, [fetchCustomers]);

  const editCustomer = useCallback(async (data: Customer) => {
    setIsLoading(true);
    setError(null);
    try {
      await updateCustomer(data as any);
      await fetchCustomers();
    } catch (err: any) {
      const msg = err.response?.data?.message || err?.message || 'Failed to update customer';
      setError(msg);
      throw new Error(msg);
    } finally {
      setIsLoading(false);
    }
  }, [fetchCustomers]);

  const removeCustomer = useCallback(async (data: { id: number }) => {
    setIsLoading(true);
    setError(null);
    try {
      await deleteCustomer(data as any);
      await fetchCustomers();
    } catch (err: any) {
      const msg = err.response?.data?.message || err?.message || 'Failed to delete customer';
      setError(msg);
      throw new Error(msg);
    } finally {
      setIsLoading(false);
    }
  }, [fetchCustomers]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  return { 
    list, 
    isLoading, 
    error, 
    refresh: fetchCustomers, 
    addCustomer, 
    editCustomer, 
    removeCustomer 
  };
};
