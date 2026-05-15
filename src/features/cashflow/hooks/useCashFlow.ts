// ─────────────────────────────────────────────
// useCashFlow — CashFlow custom hook
// ─────────────────────────────────────────────

import { useState, useEffect, useCallback } from 'react';
import type { CashFlow } from '../types';
import { getCashFlowList, createCashFlow } from '../api';

export const useCashFlow = () => {
  const [list, setList] = useState<CashFlow[]>([]);
  const [totalInflow, setTotalInflow] = useState(0);
  const [totalOutflow, setTotalOutflow] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCashFlow = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getCashFlowList();
      setList(response.data || []);
      setTotalInflow(response.totalInflow || 0);
      setTotalOutflow(response.totalOutflow || 0);
    } catch (err: any) {
      setError(err?.message ?? 'Failed to load cash flow');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addCashFlow = useCallback(async (data: CashFlow) => {
    setIsLoading(true);
    setError(null);
    try {
      await createCashFlow(data);
      await fetchCashFlow(); // Refresh the list
    } catch (err: any) {
      setError(err?.message ?? 'Failed to add cash flow entry');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchCashFlow]);

  const netFlow = totalInflow - totalOutflow;

  useEffect(() => {
    fetchCashFlow();
  }, [fetchCashFlow]);

  return { list, totalInflow, totalOutflow, netFlow, isLoading, error, refresh: fetchCashFlow, addCashFlow };
};
