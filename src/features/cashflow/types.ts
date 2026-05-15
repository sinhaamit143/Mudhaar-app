// ─────────────────────────────────────────────
// CashFlow — TypeScript Types
// API: /api/v1/cashflow
// ─────────────────────────────────────────────

export type CashFlowType = 'INFLOW' | 'OUTFLOW';

export interface CashFlow {
  id?: number;
  amount: number;
  flowType: CashFlowType;
  description?: string;
  category?: string;
  date?: string;
  referenceId?: string;
  createdAt?: string;
}

export interface ViewCashFlow {
  data: CashFlow[];
  totalInflow?: number;
  totalOutflow?: number;
  netFlow?: number;
}

export interface CashFlowState {
  list: CashFlow[];
  totalInflow: number;
  totalOutflow: number;
  netFlow: number;
  isLoading: boolean;
  error: string | null;
}
