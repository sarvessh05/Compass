# 07 — HRMS, Payroll & Attendance

This module manages employee database profiles, daily attendance logs, leaves requests, pay scale items, salary slips, and monthly payroll registers.

---

## 👥 1. Employee Directory Schema
- [ ] Create `Employee` database schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `user_id` (UUID, nullable link to User account)
  - [ ] `employee_id` (String, e.g. "EMP-0412")
  - [ ] `department` (String)
  - [ ] `designation` (String)
  - [ ] `date_of_joining` (Date)
  - [ ] `salary_structure` (JSONB, basic pay, HRA, allowances, deductions)
  - [ ] `status` (Enum: `Active`, `On-Leave`, `Terminated`)

---

## 📅 2. Attendance & Leave Tracker
- [ ] Define `Attendance` log table:
  - [ ] `id` (UUID)
  - [ ] `employee_id` (UUID)
  - [ ] `date` (Date)
  - [ ] `check_in` (DateTime, nullable)
  - [ ] `check_out` (DateTime, nullable)
  - [ ] `status` (Enum: `Present`, `Absent`, `Late`, `Half-day`)
- [ ] Define `LeaveRequest` table:
  - [ ] `id` (UUID)
  - [ ] `employee_id` (UUID)
  - [ ] `leave_type` (Enum: `Casual`, `Medical`, `Earned`)
  - [ ] `start_date` (Date)
  - [ ] `end_date` (Date)
  - [ ] `reason` (String)
  - [ ] `status` (Enum: `Pending`, `Approved`, `Rejected`)
  - [ ] `approved_by` (UUID User)
- [ ] Create leave request submission API (`POST /api/hrms/leaves`)
- [ ] Create leave approval endpoint (`POST /api/hrms/leaves/{leave_id}/approve`)

---

## 💰 3. Payroll & Payslips Engine
- [ ] Define `Payslip` table schema:
  - [ ] `id` (UUID)
  - [ ] `employee_id` (UUID)
  - [ ] `month` (Integer, 1-12)
  - [ ] `year` (Integer)
  - [ ] `earnings` (JSONB)
  - [ ] `deductions` (JSONB)
  - [ ] `net_salary` (Decimal)
  - [ ] `status` (Enum: `Draft`, `Approved`, `Paid`)
- [ ] Build Payroll calculator utility (automatically compiles days present, subtracts unapproved leaves, adds allowances, and calculates net salary)
- [ ] Create bulk payslip generation API (`POST /api/hrms/payroll/generate` for a specific month)
- [ ] Connect pay tracking entries to the Double-Entry bookkeeping ledger system (automatically records salary expense on paid status)

---

## 🖼️ 4. Frontend Employee Workspace
- [ ] Build Employee directory table view in frontend (filter by department, status)
- [ ] Create attendance punch-in/out button with mock location verification
- [ ] Build Leave requests dashboard with approval toggles for HR managers
- [ ] Create printable PDF payslip layout generator
- [ ] Hook up HRMS screens to backend API endpoints

---

## ✨ 5. UI Polish & Calendars
- [ ] Add interactive color-coded monthly calendar view highlighting present days, late entries, and approved leaves
- [ ] Implement skeleton grids on directory list loads
- [ ] Build empty state indicators for employee search matches
- [ ] Add toast alerts when a leave approval succeeds or payroll calculations are published
