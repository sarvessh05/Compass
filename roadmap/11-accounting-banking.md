# 11 — Accounting & Banking

This module manages the double-entry accounting ledger system, financial reports (Balance Sheet, Profit & Loss, Trial Balance), Accounts Receivable/Payable aging, bank statement import, and automatic reconciliation.

---

## 📖 1. Ledger & Chart of Accounts
- [ ] Define `LedgerAccount` schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `code` (String, unique account code e.g. "12000")
  - [ ] `name` (String, e.g. "Accounts Receivable")
  - [ ] `type` (Enum: `Asset`, `Liability`, `Equity`, `Revenue`, `Expense`)
  - [ ] `parent_id` (UUID, nullable link to support sub-accounts hierarchy)
- [ ] Define `JournalEntry` table (acting as the master ledger):
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `narration` (String, description of transaction)
  - [ ] `reference_type` (String, e.g., `Invoice`, `Expense`)
  - [ ] `reference_id` (UUID)
  - [ ] `created_at` (DateTime UTC)
  - [ ] `created_by` (UUID User)
- [ ] Define `JournalItem` table (debit/credit lines):
  - [ ] `id` (UUID)
  - [ ] `journal_entry_id` (UUID, link to JournalEntry)
  - [ ] `account_id` (UUID, link to LedgerAccount)
  - [ ] `debit` (Decimal)
  - [ ] `credit` (Decimal)
- [ ] Write dynamic transaction validation checker (enforces that total debits must equal total credits in every journal entry transaction block)

---

## 🏦 2. Banking Integrations & Feeds
- [ ] Define `BankAccount` table schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `bank_name` (String)
  - [ ] `account_number` (String)
  - [ ] `ifsc_code` (String, local code)
  - [ ] `balance` (Decimal)
- [ ] Create Bank Statement Import parser (reads CSV or Excel statement formats)
- [ ] Define `BankTransaction` schema:
  - [ ] `id` (UUID)
  - [ ] `bank_account_id` (UUID)
  - [ ] `date` (Date)
  - [ ] `description` (String)
  - [ ] `amount` (Decimal)
  - [ ] `status` (Enum: `Unreconciled`, `Reconciled`)
- [ ] Build Auto-Reconciliation Engine (scans bank statements and automatically matches records against customer invoice payments or expenses by matching amount and date range tolerances)

---

## 📈 3. Financial Statements & Reporting
- [ ] Write query engine to compile:
  - [ ] **Trial Balance**: Sum of debits and credits per ledger account
  - [ ] **Profit & Loss Statement (P&L)**: Revenue accounts minus expense accounts over custom date ranges
  - [ ] **Balance Sheet**: Assets vs. Liabilities + Equity balances
- [ ] Build **Accounts Receivable (A/R) Aging Report** (categorizes unpaid customer invoices by age: 0-30 days, 31-60 days, 61-90 days, 90+ days)
- [ ] Build **Accounts Payable (A/P) Aging Report** (categorizes unpaid vendor bills by age)
- [ ] Connect accounting dashboard panels in frontend showing cash flows and aging metrics

---

## 🎨 4. Frontend Accounting Layouts
- [ ] Build General Ledger table view in frontend (supporting search by account, narration, date ranges)
- [ ] Build interactive financial reports UI (P&L, Balance Sheet tabs with toggle collapse levels)
- [ ] Create Bank Reconciliation screen (split view showing bank transactions on the left and matching invoices on the right with a "Reconcile" match action button)
- [ ] Add loading skeletons and data-empty states for ledgers
