# 13 — SaaS Billing & Subscriptions

This module manages workspace subscription plans, usage limit enforcement, Stripe/Razorpay integrations, license keys, and dynamic feature flag rules.

---

## 💳 1. Subscription Plans & Limits
- [ ] Define `SaaSPlan` schema (stored as static config / constants):
  - [ ] Support checking limits for: Max Users, Max Warehouses, Max Customers, Max Monthly Invoices, Max Production Jobs
- [ ] Define `Subscription` database model:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID, link to Workspace)
  - [ ] `plan_name` (String, e.g. `Pro`)
  - [ ] `status` (Enum: `Active`, `Past-Due`, `Canceled`, `Trial`)
  - [ ] `billing_cycle` (Enum: `Monthly`, `Yearly`)
  - [ ] `current_period_start` (DateTime)
  - [ ] `current_period_end` (DateTime)
  - [ ] `stripe_subscription_id` (String, unique)
- [ ] Write Usage Limit Checker middleware (queries table counts and returns HTTP 403 "Limit Exceeded" if tenant exceeds plan quota limits e.g. trying to add a 6th user on a 5-user plan)

---

## 🔌 2. Payment Gateway Integrations
- [ ] Configure Stripe Python SDK in `backend/app/services/stripe_billing.py`
- [ ] Configure Razorpay Python SDK (for local Indian payment support)
- [ ] Create checkout session endpoint (`POST /api/billing/checkout` returning redirect links to payment portal)
- [ ] Implement secure Webhook endpoint (`POST /api/billing/webhooks` listening for Stripe/Razorpay events like `invoice.paid`, `customer.subscription.deleted` to update database state)

---

## 🚩 3. Feature Flags & License Keys
- [ ] Define `FeatureFlag` table schema:
  - [ ] `id` (UUID)
  - [ ] `workspace_id` (UUID)
  - [ ] `feature_key` (String, e.g. `production-floor`, `analytics-pro`)
  - [ ] `is_enabled` (Boolean)
- [ ] Write helper utility `is_feature_enabled(workspace_id, feature_key)`
- [ ] Create frontend Feature Flag hook (injects flag states in UI to conditionally hide/disable sidebar links like "Production Floor")

---

## 🖼️ 4. Frontend Billing Dashboard
- [ ] Build workspace Subscription Plan details page in frontend settings
- [ ] Create Pricing Plans comparison table cards showing Pro vs Enterprise limits
- [ ] Integrate payment checkout button flows
- [ ] Build billing invoices historical list table
- [ ] Add nice loading skeleton states on payment redirects
