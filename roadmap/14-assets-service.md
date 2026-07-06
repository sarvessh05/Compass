# 14 — Assets & Service Management

This module manages company assets (equipment, machinery, IT hardware), tracking depreciation schedules, maintenance logs, customer service contracts, and on-site service jobs.

---

## 🚜 1. Asset Registry & Trackers
- [ ] Define `Asset` database schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `name` (String, e.g. "Forklift Model X")
  - [ ] `asset_code` (String, unique code e.g. "AST-0091")
  - [ ] `category` (Enum: `Machinery`, `Vehicles`, `IT-Hardware`, `Office-Furniture`)
  - [ ] `purchase_date` (Date)
  - [ ] `purchase_cost` (Decimal)
  - [ ] `salvage_value` (Decimal, value at end of useful life)
  - [ ] `useful_life_years` (Integer)
  - [ ] `depreciation_method` (Enum: `Straight-Line`, `Double-Declining`)
  - [ ] `status` (Enum: `Active`, `Under-Maintenance`, `Retired`, `Disposed`)
- [ ] Build Depreciation Scheduler (automatically runs monthly to calculate and log asset value depreciation into the Double-Entry bookkeeping ledger)

---

## 🔧 2. Asset Maintenance Logs
- [ ] Define `AssetMaintenance` table:
  - [ ] `id` (UUID)
  - [ ] `asset_id` (UUID, link to Asset)
  - [ ] `maintenance_type` (Enum: `Preventative`, `Corrective`, `Calibration`)
  - [ ] `performed_by` (String)
  - [ ] `cost` (Decimal)
  - [ ] `description` (String)
  - [ ] `start_date` (Date)
  - [ ] `completed_date` (Date, nullable)
- [ ] Create maintenance alert trigger (notifies the production manager when preventative maintenance is due for a specific factory machine)

---

## 🤝 3. Service Contracts & Jobs
- [ ] Define `ServiceContract` table schema (managing customer warranties, SLA service tier terms, and periodic maintenance commitments)
- [ ] Define `ServiceJob` table schema (for tracking field technician service calls, onsite job logs, parts used, and customer completion signatures)
- [ ] Create Service billing integration (automatically generates a sales invoice when a service job is marked completed)

---

## 🖼️ 4. Frontend Asset & Service Portal
- [ ] Build Asset inventory grid view showing physical conditions, current values, and active maintenance statuses
- [ ] Build Service scheduler board showing active field technician routes and service jobs
- [ ] Create interactive wizard to log asset purchases and set up depreciation parameters
- [ ] Add loading skeletons and search filters to asset panels
