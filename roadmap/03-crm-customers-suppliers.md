# 03 — CRM (Customers & Suppliers)

This module handles client and vendor profiles, contact registers, custom attribute definitions, communications logs, transaction histories, and CRM dashboards.

---

## 📞 1. Database & Schemas
- [ ] Create `Customer` table schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID foreign key to Workspace)
  - [ ] `name` (String, e.g., "Apex Industries")
  - [ ] `email` (String, nullable)
  - [ ] `phone` (String, nullable)
  - [ ] `billing_address` (JSONB)
  - [ ] `shipping_address` (JSONB)
  - [ ] `relationship_score` (Integer, default 100)
  - [ ] `lifetime_revenue` (Decimal, default 0)
  - [ ] `outstanding_balance` (Decimal, default 0)
  - [ ] `custom_fields` (JSONB)
- [ ] Create `Supplier` table schema (vendor directory details, GSTIN/VAT identification, payment terms)
- [ ] Implement index on `Customer(name)` and `Supplier(name)`

---

## ⚙️ 2. Custom Fields Engine
- [ ] Define the `CustomFieldDefinition` schema (associated per workspace):
  - [ ] `entity_type` (String, e.g., `Customer`, `Product`)
  - [ ] `field_name` (String, database key)
  - [ ] `label` (String, display label)
  - [ ] `field_type` (String: `text`, `number`, `select`, `date`)
  - [ ] `options` (Array of Strings, for select field)
  - [ ] `is_required` (Boolean)
- [ ] Write dynamic validation helper (validates that custom fields payload matching definitions is valid on entity creation)
- [ ] Connect custom field fields to frontend form generator (renders input elements dynamically in creation forms)

---

## 📈 3. CRM API Endpoints (FastAPI)
- [ ] Create Customer CRUD routes (`GET`, `POST`, `PUT`, `DELETE` `/api/customers`)
- [ ] Create Supplier CRUD routes (`GET`, `POST`, `PUT`, `DELETE` `/api/suppliers`)
- [ ] Implement pagination, sorting, and search query filters on lists
- [ ] Build relationship score calculating scheduler (computes overall customer score based on average payment days, order frequencies, and complaints)
- [ ] Implement customer merge utility (merges duplicate customer files safely without breaking transaction history constraints)

---

## 🖼️ 4. Frontend Workspace Detail Pages
- [ ] Connect `CustomerDetail.tsx` page to fetch live database records using `useParams`
- [ ] Map client statistics (lifetime revenue, outstanding balance, open orders) dynamically from backend APIs
- [ ] Bind "Timeline" tab to fetch from the centralized timeline API
- [ ] Bind "Orders", "Quotations", and "Invoices" tabs to fetch records matching the customer's ID
- [ ] Wire up "Add Note" and "Add Comment" to interact with notes/comments backend
- [ ] Build Supplier details screen tracking active purchase orders and payment histories

---

## ✨ 5. UI Polish & Quality
- [ ] Add empty states with illustrations if the client has no orders/quotes
- [ ] Implement skeleton load screen matching the layout profile metrics
- [ ] Create inline edit fields to update phone, email, or addresses without opening edit model
- [ ] Add toast notices when notes are pinned or address edits are saved
