// ─────────────────────────────────────────────
// API Constants
// Base URL + all endpoint paths in one place.
// Update BASE_URL here if the server changes.
// ─────────────────────────────────────────────

export const BASE_URL = 'https://mudhaarapi.runasp.net/api/v1';

export const ENDPOINTS = {
  // ── Auth ────────────────────────────────────
  SIGN_IN:         '/login/sign-in',
  SIGN_OUT:        '/login/sign-out',
  REFRESH_TOKEN:   '/account/refresh-token',
  VALIDATE_TOKEN:  '/account/validate-token',
  FORGOT_PASSWORD: '/account/forgot-password',
  RESET_PASSWORD:  '/account/reset-password',

  // ── Customers ───────────────────────────────
  CUSTOMER_LIST:   '/customer/customer-list',
  CREATE_CUSTOMER: '/customer/create-customer',
  UPDATE_CUSTOMER: '/customer/update-customer',
  DELETE_CUSTOMER: '/customer/delete-customer',

  // ── Khata (Ledger) ──────────────────────────
  KHATA_LIST:      '/khata/khata-list',
  SAVE_KHATA:      '/khata/save-khata',
  PENDING_KHATA:   (customerId: number) => `/khata/pending-khata/${customerId}`,
  DOWNLOAD_PDF:    (customerId: number) => `/khata/download-pdf/${customerId}`,

  // ── CashFlow ────────────────────────────────
  CASH_FLOW_LIST:    '/cashflow/cash-flow-list',
  CREATE_CASH_FLOW:  '/cashflow/create-cash-flow',

  // ── Products ───────────────────────────────
  PRODUCT_LIST:    '/product/product-list',
  CREATE_PRODUCT:  '/product/create-product',
  UPDATE_PRODUCT:  '/product/update-product',
  DELETE_PRODUCT:  '/product/delete-product',

  // ── Misc ────────────────────────────────────
  FEATURE_LIST:   '/feature/feature-list',
  AUDIT_REPORT:   '/audit-tracking/audit-report',

  // ── Staff/User Management ───────────────────
  CREATE_USER:    '/user/create-user',
} as const;

/** HTTP timeout in milliseconds */
export const REQUEST_TIMEOUT_MS = 15_000;
