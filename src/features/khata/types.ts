// ─────────────────────────────────────────────
// Khata (Ledger) — TypeScript Types
// API: /api/v1/khata
// ─────────────────────────────────────────────

export type TransactionType = 'CREDIT' | 'DEBIT'; // Received | Given

export interface Khata {
  id?: number;
  customerId: number;
  amount: number;
  transactionType: TransactionType;
  description?: string;
  date?: string;
  dueDate?: string;
  isPending?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface KhataRequestModel {
  customerId?: number;
  startDate?: string;
  endDate?: string;
  transactionType?: TransactionType;
  isPending?: boolean;
}

export interface KhataListResponse {
  data: Khata[];
  totalCredit?: number;
  totalDebit?: number;
  balance?: number;
}

export interface PendingKhata extends Khata {
  overdueDays?: number;
}

export interface KhataState {
  entries: Khata[];
  pendingEntries: PendingKhata[];
  totalCredit: number;
  totalDebit: number;
  balance: number;
  isLoading: boolean;
  error: string | null;
}
