# 04 — Catalog, Inventory & Warehouses

This module manages the product item catalog, dynamic product variant definitions, multiple storage warehouses, safety stock levels, inventory transaction registers, and barcode scanning systems.

---

## 📦 1. Product Catalog & Variants
- [ ] Create `Product` table schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `sku` (String, unique)
  - [ ] `name` (String)
  - [ ] `description` (String, nullable)
  - [ ] `category_id` (UUID, foreign key to Category)
  - [ ] `brand` (String, nullable)
  - [ ] `unit` (String, e.g., `pcs`, `kg`, `box`)
  - [ ] `cost_price` (Decimal)
  - [ ] `sell_price` (Decimal)
  - [ ] `custom_fields` (JSONB)
- [ ] Define `Category` and `Brand` lookup tables
- [ ] Implement `ProductVariant` schema (managing size, color, grade variants linked to parent product SKU)
- [ ] Write unique SKU generation utility (auto-generates standard codes on creation)

---

## 🏢 2. Warehouse Operations (Multi-Warehouse)
- [ ] Define `Warehouse` table schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `name` (String, e.g. "Main Bins")
  - [ ] `address` (JSONB)
  - [ ] `is_default` (Boolean)
- [ ] Define `WarehouseStock` junction table:
  - [ ] `warehouse_id` (UUID)
  - [ ] `product_id` (UUID)
  - [ ] `stock_on_hand` (Decimal, current balance)
  - [ ] `stock_reserved` (Decimal, allocated to orders)
  - [ ] `stock_safety_level` (Decimal, safety stock threshold)
- [ ] Create Warehouse CRUD endpoints (`GET`, `POST`, `PUT`, `DELETE` `/api/warehouses`)
- [ ] Create Stock Transfer API (`POST /api/inventory/transfer` moving stock from Warehouse A to B with transfer logs)

---

## 🔄 3. Inventory Transactions & Logic
- [ ] Define `InventoryTransaction` log table:
  - [ ] `id` (UUID)
  - [ ] `product_id` (UUID)
  - [ ] `warehouse_id` (UUID)
  - [ ] `transaction_type` (Enum: `Stock-In`, `Stock-Out`, `Transfer`, `Adjustment`, `Damaged`)
  - [ ] `quantity` (Decimal)
  - [ ] `reference_id` (UUID, link to Sales Order, PO, or Audit)
  - [ ] `created_at` (DateTime)
  - [ ] `created_by` (UUID User)
- [ ] Write inventory modifier utility (updates Stock-On-Hand and Reserved balances safely inside a database transaction lock)
- [ ] Write **Expiry Tracking & Batch Management** schema:
  - [ ] Support tracking batch codes, manufactured date, and expiry date per stock in-flow
- [ ] Implement Low Stock Alert Engine (broadcasts notifications to system alerts when warehouse stock falls below the safety stock threshold)

---

## 📷 4. Barcode & QR Integration
- [ ] Integrate barcode generator service on backend (creates PDF/PNG barcode labels for SKUs)
- [ ] Connect HTML5 Camera Barcode Scanner component in React frontend
- [ ] Build scanner inventory lookup endpoint (`GET /api/inventory/scan/{barcode}`)
- [ ] Implement mobile-responsive scan-to-receive and scan-to-ship workflows in frontend

---

## 🖼️ 5. Frontend Pages & States
- [ ] Connect `ProductDetail.tsx` page to fetch live database catalog items
- [ ] Connect `InventoryDetail.tsx` flow log lists and stock location panels
- [ ] Build product catalog wizard supporting dynamic custom fields per categories
- [ ] Implement inventory transaction filters (filter flows by type or warehouse)
- [ ] Add empty search states and animated card skeletons on list loads
