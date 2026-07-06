# 02 — Tenant, Auth & RBAC

This module manages workspace registration, secure token-based user authentication, session control, user account profiles, and granular Role-Based Access Control (RBAC).

---

## 🏢 1. Tenant Workspace Management
- [ ] Create `Workspace` model:
  - [ ] `id` (UUID Primary Key)
  - [ ] `name` (String, e.g. "Acme Fabricators")
  - [ ] `slug` (String, URL-safe workspace handle)
  - [ ] `logo_url` (String, nullable)
  - [ ] `plan` (String, e.g., `free`, `pro`, `enterprise`)
  - [ ] `settings` (JSONB, containing localization, theme, tax configs)
- [ ] Implement unique slug validation (checks database if slug is taken)
- [ ] Create Workspace onboarding serializer (runs on onboarding completion)
- [ ] Implement Tenant isolation check (middleware verifying that every database request filters by `workspace_id` to prevent cross-tenant leakage)

---

## 🔑 2. Secure Token Authentication (JWT)
- [ ] Implement password hashing utilities using `passlib` (with `bcrypt` backend)
- [ ] Write token generator for:
  - [ ] Access token (JWT, short lifetime e.g. 15 minutes)
  - [ ] Refresh token (long lifetime e.g. 7 days, encrypted and saved in database)
- [ ] Define User Login endpoint (`POST /api/auth/login`) returning Access/Refresh tokens
- [ ] Define User Signup endpoint (`POST /api/auth/signup`) creating the User and default Workspace
- [ ] Define Token Refresh endpoint (`POST /api/auth/refresh`) using HTTP-only secure cookie validation
- [ ] Implement Logout endpoint (`POST /api/auth/logout`) that blacklists active session refresh tokens

---

## 👥 3. User Management
- [ ] Define `User` model:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID foreign key to Workspace)
  - [ ] `email` (String)
  - [ ] `password_hash` (String)
  - [ ] `is_active` (Boolean)
  - [ ] `is_owner` (Boolean)
  - [ ] `profile` (JSONB: name, avatar_url, phone)
- [ ] Create `GET /api/auth/me` endpoint to fetch the current user's profile
- [ ] Create profile update endpoint (`PUT /api/auth/profile`)
- [ ] Create password change endpoint (`PUT /api/auth/password`)

---

## 🛡️ 4. Granular RBAC Permissions
- [ ] Define permission permissions catalog:
  - [ ] `Customer.Read`, `Customer.Write`, `Customer.Delete`
  - [ ] `Inventory.Read`, `Inventory.Write`, `Inventory.Update`
  - [ ] `Invoice.Read`, `Invoice.Write`, `Invoice.Delete`
  - [ ] `Production.Read`, `Production.Write`, `Production.Configure`
  - [ ] `Settings.Read`, `Settings.Write`
- [ ] Define `Role` database schema:
  - [ ] `id` (UUID)
  - [ ] `workspace_id` (UUID)
  - [ ] `name` (String, e.g., `Manager`)
  - [ ] `permissions` (Array of Strings)
- [ ] Implement Role/Permission assignment endpoint (`POST /api/settings/roles`)
- [ ] Write a FastAPI security dependency `require_permission(permission_name)` to intercept endpoints and verify user's role has the required permission
- [ ] Add Permissions check to the React frontend UI:
  - [ ] Create `<PermissionGate permission="Customer.Write">` component to hide buttons/actions if permissions are missing

---

## 🖥️ 5. Frontend Auth Integration
- [ ] Create `AuthContext` state manager in React using React context or Zustand
- [ ] Implement automatic token refreshing on API request failure (intercepting 401s via `axios` or similar fetch middleware)
- [ ] Wire up Login page forms to execute `/api/auth/login` and trigger gear spinning animations on success
- [ ] Create onboarding completion page that sends the Zustand `onboarding-store` values to the workspace creation API
- [ ] Wrap private routes with a Route Guard that redirects non-logged-in users to `/login`
