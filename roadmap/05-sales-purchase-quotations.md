# 05 — Sales, Purchase & Quotations

This module handles quotations negotiations, order pipelines (sales and procurement), invoicing, tax engines (GST/VAT), payment logs, accounting registers, and expense ledgers.

---

## 📄 1. Quotations Engine & Versioning
- [ ] Define `Quotation` & `QuotationVersion` schemas:
  - [ ] Support saving line items, margins, discounts, version description, status (draft, sent, approved, converted)
- [ ] Write Quotation Version Duplication utility (copies a quote version to create v2/v3 with changes)
- [ ] Implement side-by-side version comparison calculator
- [ ] Create Quote Conversion API (`POST /api/quotations/{quote_id}/convert` that transforms approved quote into Sales Order and locks editing)
- [ ] Connect `QuotationDetail.tsx` page negotiation workspaces to backend

---

## 📈 2. Sales Orders & Purchase Orders (POs)
- [ ] Define `SalesOrder` schema:
  - [ ] Track delivery status, staging stages, customer reference, payment status
- [ ] Define `PurchaseOrder` & `PurchaseOrderItem` schemas:
  - [ ] Track vendor details, items, procurement stages, cost allocations
- [ ] Implement PO Three-Way Match Engine (verifies that **Purchase Order** quantity matches the **Quantity Received** and the **Vendor's Bill** before allowing payment approvals)
- [ ] Connect `OrderDetail.tsx` and `PurchaseOrderDetail.tsx` tracking views to backend

---

## 🧮 3. Taxation Engine (GST & VAT)
- [ ] Build flexible tax rule schema:
  - [ ] Support Indian GST rules (CGST, SGST, IGST split based on billing origin vs shipping destination state codes)
  - [ ] Support Gulf VAT rules (flat rates) and tax exemption certificate overrides
- [ ] Write taxation calculator utility (applies tax rates to transaction line items dynamically on order creation)

---

## 🧾 4. Invoicing, Billing & Payments
- [ ] Define `Invoice` & `Bill` schemas:
  - [ ] Track outstanding balances, due dates, payments, cancellation history
- [ ] Write a PDF Generation compiler (utilizing `WeasyPrint` or similar engine to compile HTML/CSS invoice layout into brand-aligned PDFs)
- [ ] Define `Payment` table schema (recording cash, bank transfers, credit, and online payments)
- [ ] Create Invoice payment endpoint (`POST /api/invoices/{invoice_id}/payment` logging transaction and reducing outstanding balances)

---

## 📊 5. Accounting, Expenses & Banking
- [ ] Define `Expense` schema (category, payment method, tax details, uploaded receipt attachment)
- [ ] Create standard Chart of Accounts (ledger categories for sales, purchase, asset, liability, equity, expenses)
- [ ] Write Double-Entry bookkeeping ledger writer (automatically records debit/credit items in database on invoice paid or bill received events)
- [ ] Implement `BankAccount` table tracking bank bank ledger reconciliations and balances
- [ ] Build export service supporting CSV and Excel reports for GST collections and Profit & Loss accounts
- [ ] Hook up details views in frontend with loading indicators and error states
