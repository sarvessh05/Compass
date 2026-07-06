# 06 — Manufacturing & Production Floor

This module handles manufacturing job scheduling, machine status monitoring, operator assignments, raw material allocations, quality checks, and real-time factory telemetry.

---

## ⚙️ 1. Database & Schemas
- [ ] Create `Machine` table schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `name` (String, e.g., "Laser Cutter 1")
  - [ ] `status` (Enum: `Running`, `Idle`, `Down`)
  - [ ] `last_maintenance_date` (DateTime)
  - [ ] `specifications` (JSONB)
- [ ] Create `ProductionJob` table schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `sales_order_id` (UUID, nullable link)
  - [ ] `product_id` (UUID)
  - [ ] `quantity` (Decimal)
  - [ ] `status` (Enum: `Queued`, `In-Progress`, `QC-Hold`, `Completed`, `Cancelled`)
  - [ ] `workflow_stage_id` (UUID, custom stage tracker)
  - [ ] `assigned_operator_id` (UUID User)
  - [ ] `machine_id` (UUID, nullable)
  - [ ] `started_at` (DateTime, nullable)
  - [ ] `completed_at` (DateTime, nullable)
- [ ] Create `MaterialAllocation` schema (links raw material quantities reserved for specific production jobs)

---

## ⚡ 2. Telemetry & Machine Controls API
- [ ] Create Machine status update endpoint (`POST /api/production/machines/{machine_id}/status` logging downtime reasons)
- [ ] Implement production job status transition API (`POST /api/production/jobs/{job_id}/stage`)
- [ ] Write raw material stock depletion hook (automatically reduces raw material warehouse stock when a job is marked `Completed`)
- [ ] Create Quality Control (QC) Log schema:
  - [ ] `id` (UUID)
  - [ ] `job_id` (UUID)
  - [ ] `checked_by` (UUID User)
  - [ ] `passed_quantity` (Decimal)
  - [ ] `rejected_quantity` (Decimal)
  - [ ] `reason` (String, e.g., "dimensional variance")

---

## 📡 3. WebSockets Real-Time Floor Feed
- [ ] Install `websockets` support in the FastAPI backend
- [ ] Implement a WebSockets Connection Manager in `backend/app/routes/production_feed.py`
- [ ] Write a broadcasting utility to push telemetry events (e.g. machine status toggle, job completion delta) to all connected clients
- [ ] Set up client connection authenticated via JWT token query parameters

---

## 🖼️ 4. Interactive Live Board (Frontend)
- [ ] Connect `ProductionFloor.tsx` page to subscribe to the WebSockets feed on mount
- [ ] Bind machine grid cards to display real-time active jobs and operator shifts from the telemetry stream
- [ ] Implement an Operator dialog to start, pause, or complete jobs from their workstation layout
- [ ] Build a Quality Log submission drawer allowing staff to record pass/fail counts
- [ ] Implement a Gantt-style job timeline scheduler using drag-and-drop actions

---

## ✨ 5. UI Polish & Telemetry Indicators
- [ ] Add pulsing CSS keyframe animation dials for running machines
- [ ] Create skeleton loader cards matching the workshop machine modules
- [ ] Build interactive tooltips displaying machine specs, active jobs, and daily runtimes
- [ ] Add toast alert notices to cockpit when a machine status is toggled to "Down"
