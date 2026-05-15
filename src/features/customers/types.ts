// ─────────────────────────────────────────────
// Customers — TypeScript Types (Aligned with Swagger v1)
// API: /api/v1/customer
// ─────────────────────────────────────────────

export interface Customer {
  id?: number;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  userType: string; // e.g. "Regular", "Premium", "Staff"
  gender: string;   // e.g. "Male", "Female", "Other"
  isActive: boolean;
  paymentStatus?: number;
  createdBy?: number;
  createdDate?: string;
  updatedDate?: string;
  // Legacy fields kept for backward compatibility if needed by UI
  name?: string; 
}

export interface CustomerListResponse {
  data: Customer[];
  total?: number;
}

export interface CreateCustomerRequest
  extends Omit<Customer, 'id' | 'createdDate' | 'updatedDate'> {}

export interface UpdateCustomerRequest extends Customer {
  id: number;
}

export interface DeleteCustomerRequest {
  id: number;
}

export interface CustomersState {
  list: Customer[];
  selected: Customer | null;
  isLoading: boolean;
  error: string | null;
}
