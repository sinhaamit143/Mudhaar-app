// ─────────────────────────────────────────────
// useKhata — Khata/Ledger custom hook
// ─────────────────────────────────────────────

import { useState, useEffect, useCallback } from 'react';
import type { Khata, KhataRequestModel, PendingKhata } from '../types';
import { getKhataList, saveKhata, getPendingKhata } from '../api';

export const useKhata = (customerId?: number) => {
  const [entries, setEntries] = useState<Khata[]>([]);
  const [pendingEntries, setPendingEntries] = useState<PendingKhata[]>([]);
  const [totalCredit, setTotalCredit] = useState(0);
  const [totalDebit, setTotalDebit] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchKhata = useCallback(async (params: KhataRequestModel = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getKhataList(params);
      setEntries(response.data || []);
      setTotalCredit(response.totalCredit || 0);
      setTotalDebit(response.totalDebit || 0);
    } catch (err: any) {
      setError(err?.message ?? 'Failed to load ledger');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchPending = useCallback(async (custId: number) => {
    try {
      const response = await getPendingKhata(custId);
      setPendingEntries(response || []);
    } catch (err: any) {
      setError(err?.message ?? 'Failed to load pending entries');
    }
  }, []);

  const addEntry = useCallback(async (entriesData: Khata[]) => {
    setIsLoading(true);
    setError(null);
    try {
      await saveKhata(entriesData);
      const custId = entriesData[0]?.customerId;
      if (custId) {
        await fetchKhata({ customerId: custId });
      }
    } catch (err: any) {
      setError(err?.message ?? 'Failed to save entry');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchKhata]);

  const balance = totalCredit - totalDebit;

  useEffect(() => {
    fetchKhata(customerId ? { customerId } : {});
    if (customerId) fetchPending(customerId);
  }, [customerId, fetchKhata, fetchPending]);

  return {
    entries,
    pendingEntries,
    totalCredit,
    totalDebit,
    balance,
    isLoading,
    error,
    refresh: fetchKhata,
    addEntry,
  };
};
