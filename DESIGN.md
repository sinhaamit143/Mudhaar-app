# Mudhaar App — Build Task Breakdown

> Design reference: [Google Stitch Project — Udhaar Khata Management System](https://stitch.google.com)
> API Base: `https://mudhaarapi.runasp.net/api/v1`
> Design Style: Corporate / Modern · Deep Navy · Emerald Green · Amber · Inter + Hanken Grotesk

---

## ✅ To-Do List

| # | Status | Task | Description |
|---|--------|------|-------------|
| 1 | ✅ Done | 🎨 Theme Setup | Migrate Stitch design tokens into `constants/theme.ts` (colors, fonts, spacing) — **COMPLETE** |
| 2 | ✅ Done | 🏗️ Folder Structure | Set up `src/features/` with `auth`, `customers`, `khata`, `cashflow` sub-folders — **COMPLETE** |
| 3 | ✅ Done | 🌐 API Client | Create `src/api/client.ts` with Axios + interceptors for JWT tokens — **COMPLETE** |
| 4 | ✅ Done | 🔐 Auth Screens | Login screen (matching Stitch design) + Zustand auth store + `POST /api/v1/login/sign-in` — **COMPLETE** |
| 5 | ✅ Done | 🏠 Dashboard Screen | Dashboard UI matching Stitch design (summary cards, recent transactions) — **COMPLETE** |
| 6 | ✅ Done | 👥 Customers Screen | Customer list + search + add customer via `POST /api/v1/customer/create-customer` — **COMPLETE** |
| 7 | ✅ Done | 📒 Khata/Ledger Screen | Transaction list per customer + add entry via `POST /api/v1/khata/save-khata` — **COMPLETE** |
| 8 | ✅ Done | 💰 CashFlow Screen | Cash flow list + create cash flow via `POST /api/v1/cashflow/create-cash-flow` — **COMPLETE** |
| 9 | ✅ Done | 📄 PDF Download | Trigger `POST /api/v1/khata/download-pdf/{customerId}` for statement export — **COMPLETE** |
| 10 | ✅ Done | 💳 Subscriptions & Support | Subscriptions screen + Support screen — **COMPLETE** |
| 11 | ✅ Done | 📦 Inventory Management | Product management screen via `/api/v1/product` — **COMPLETE** |
| 12 | ✅ Done | 👤 Customer CRUD | Edit/Delete customers + Gender/UserType/Active status — **COMPLETE** |
| 13 | ✅ Done | 🛍️ Product Ledger | Product-based entries (Qty, Price, Selection) for Khata — **COMPLETE** |
| 14 | ✅ Done | 🛡️ Advanced Security | Forgot Password, Reset Password, Change Password, Change MPIN — **COMPLETE** |
| 15 | ✅ Done | 📜 Audit Logs | System activity logs via `/api/v1/audit/audit-list` — **COMPLETE** |
| 16 | ✅ Done | 💳 Subscriptions | Functional payment confirmation flow via `/api/v1/subscription/confirm-payment` — **COMPLETE** |
| 17 | ⏳ Todo | 👥 Staff Management | User & Role management (Create/Update/Activate staff) via `/api/v1/user` |
| 18 | ⏳ Todo | 🎫 Support Tickets | Full helpdesk ticketing system with status tracking via `/api/v1/support` |
| 19 | ⏳ Todo | 🔐 Role-Based UI | Implement UI logic to hide/show features based on User Roles (Admin/Staff) |
| 20 | ⏳ Todo | ⏳ Pending Khata | "Pending" tab in Customer Ledger using `/api/v1/khata/pending-khata` |
| 21 | ⏳ Todo | 🚩 Feature Toggles | Remote app configuration via `/api/v1/feature/feature-list` |

---

## 📡 API Endpoints Reference

### Auth
| Method | Endpoint | Use |
|--------|----------|-----|
| POST | `/api/v1/login/sign-in` | Authenticate user, get JWT token |
| POST | `/api/v1/login/sign-out` | Sign out (invalidate token) |
| POST | `/api/v1/account/refresh-token` | Refresh expired JWT |
| POST | `/api/v1/account/validate-token` | Validate token on app start |
| POST | `/api/v1/account/forgot-password` | Send password reset |
| POST | `/api/v1/account/reset-password` | Reset with new password |

### Customers
| Method | Endpoint | Use |
|--------|----------|-----|
| POST | `/api/v1/customer/create-customer` | Create new customer |
| PUT | `/api/v1/customer/update-customer` | Update customer details |
| DELETE | `/api/v1/customer/delete-customer` | Remove customer |
| GET | `/api/v1/customer/customer-list` | Get all customers |

### Khata (Ledger)
| Method | Endpoint | Use |
|--------|----------|-----|
| POST | `/api/v1/khata/khata-list` | Get ledger entries (filtered) |
| POST | `/api/v1/khata/save-khata` | Save/add khata entries |
| GET | `/api/v1/khata/pending-khata/{customerId}` | Get pending entries for customer |
| POST | `/api/v1/khata/download-pdf/{customerId}` | Download PDF statement |

### CashFlow
| Method | Endpoint | Use |
|--------|----------|-----|
| POST | `/api/v1/cashflow/create-cash-flow` | Create new cash flow record |
| GET | `/api/v1/cashflow/cash-flow-list` | List all cash flow records |

### Other
| Method | Endpoint | Use |
|--------|----------|-----|
| GET | `/api/v1/feature/feature-list` | Feature flags |
| GET | `/api/v1/audit-tracking/audit-report` | Audit log |

---

## 🎨 Design System (from Stitch)

- **Font Headlines**: Hanken Grotesk (Bold 700)
- **Font Body/Labels**: Inter (Regular 400 / SemiBold 600)
- **Primary Color**: Deep Navy `#0F172A`
- **Success / Credit**: Emerald Green `#10B981` / `#006C49`
- **Warning / Debit**: Amber `#F59E0B`
- **Background**: Light Blue-White `#F8F9FF`
- **Card Surface**: White `#FFFFFF`
- **Roundness**: 8px cards, 16px modals, pill for status chips
- **Spacing Base**: 16px (1rem) container padding, 8px internal grid

---

## 🗂️ Screens in Stitch

| Screen | Status |
|--------|--------|
| Login | ✅ Designed |
| Secure Access (OTP/2FA) | ✅ Designed |
| Sign Up | ✅ Designed |
| Dashboard (×2 variants) | ✅ Designed |
| Customers (×2 variants) | ✅ Designed |
| Customer Ledger (×2 variants) | ✅ Designed |
| Subscriptions | ✅ Designed |
| Support | ✅ Designed |
