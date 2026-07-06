# Compass: Master Roadmap Index (0 to HIT)

This document is the master index of the Compass ERP full-stack development roadmap. We have broken down the 54 development phases into 17 granular, modular roadmap files inside the `roadmap/` directory.

Each file contains detailed, step-by-step checkboxes covering **Database Schemes**, **Backend API Endpoints**, **Frontend Pages**, **Business Logic**, and **UI Polish**.

---

## 🗺️ Roadmap Directory Map

Refer to these files for detailed task lists and to track development progress:

1.  **[00 — Foundation & Infrastructure](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/00-foundation-infra.md)**: Workspace layout, settings config loaders, JSON logging setups, standard API payloads, and health checks.
2.  **[01 — Database & Migrations](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/01-database-migrations.md)**: Neon connection pool setups, Alembic migrations, soft-delete rules, recycle bin, and backups.
3.  **[02 — Tenant, Auth & RBAC](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/02-auth-rbac.md)**: Workspace onboarding parameters, user signup/login endpoints, JWT verify hooks, and granular permission objects.
4.  **[03 — CRM (Customers & Suppliers)](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/03-crm-customers-suppliers.md)**: Client and supplier registries, communication history logs, relationship metrics, and detail dashboards.
5.  **[04 — Catalog, Inventory & Warehouses](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/04-catalog-inventory-warehouses.md)**: Product listings, category tags, warehouse inventory flows, safety thresholds, and barcode scanner checks.
6.  **[05 — Sales, Purchase & Quotations](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/05-sales-purchase-quotations.md)**: Versioned quotations, sales order/PO pipelines, GST/VAT tax calculators, invoice compiler, payment ledgers.
7.  **[06 — Manufacturing & Production Floor](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/06-manufacturing-production.md)**: Telemetry systems, machine states monitoring, operators assignments, Gantt job schedulers, WebSockets live feed.
8.  **[07 — HRMS, Payroll & Attendance](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/07-hrms-payroll-attendance.md)**: Employees registry, attendance punches, leave application review forms, payslip compiler, and salary runs.
9.  **[08 — Collaboration, Files & Timelines](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/08-collaboration-files-timeline.md)**: S3 file manager, notes mentions, alerts router, comments, workspace timelines, approval workflows.
10. **[09 — Intelligence, Dashboards & Reports](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/09-intelligence-dashboards-reports.md)**: Customized widgets grid, business health score calculators, report query builder, automation triggers.
11. **[10 — Quality, DevOps & Deployment](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/10-quality-devops-deployment.md)**: Pytest integrations, Docker configurations, GitHub Actions pipelines, Sentry errors, latency dashboards.
12. **[11 — Accounting & Banking](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/11-accounting-banking.md)**: Double-entry charts, journal items, bank statements reconciliation, Trial Balance, Balance Sheet, A/R and A/P aging.
13. **[12 — Helpdesk & Project Management](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/12-helpdesk-projects.md)**: SLA compliance rules, support tickets replies, project milestones, tasks status tables, employee billable timesheets.
14. **[13 — SaaS Billing & Subscriptions](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/13-saas-billing.md)**: Stripe/Razorpay checkouts, usage limits checker, feature flags, license key locks.
15. **[14 — Assets & Service Management](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/14-assets-service.md)**: Assets registries, straight-line/double-declining depreciation calculations, maintenance notifications, onsite job contracts logs.
16. **[15 — Calendar & Communication Center](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/15-calendar-communication.md)**: Dynamic calendar event sync (deliveries, maintenance), shared inbox channel adapters (email IMAP, Twilio SMS/WhatsApp), follow-up schedulers.
17. **[16 — AI, Integrations & Accessibility](file:///c:/Users/Lenovo/Documents/VSCode/Compass/roadmap/16-ai-integrations-accessibility.md)**: AI demand forecasting, negotiators helpers, anomaly audits, natural language queries, Tally/Shopify sync integrations, WCAG AA compliance.

---

## 🏃 Active Tasks (Current Focus)

These are the immediate steps to kick off the development of **Compass**:

- [x] Configure frontend to run as a clean, normal Vite + React SPA using standard `npm`.
- [x] Create a Python Virtual Environment (`backend/.venv`) for FastAPI development.
- [x] Set up the `roadmap/` directory with the 17 master modules.
- [x] Initialize the FastAPI project template in `backend/` (**Phase 0**).
  - [x] Add `backend/requirements.txt` with base server libraries.
  - [x] Create `backend/app/main.py` containing basic endpoints.
  - [x] Create `backend/app/config.py` using Pydantic Settings.
- [x] Configure connection pooling to the Neon Database (**Phase 1**).
  - [x] **5. Verification**
  - [x] Verify connection pooling healthcare check works
  - [x] Verify query interceptor successfully applies soft-delete filter in SELECT queries
  - [x] Verify Recycle Bin API restores and purges correctly.
