# 12 — Helpdesk & Project Management

This module manages support ticket queues, SLA compliance matrices, client portal requests, project schedules, task milestones, and employee timesheets.

---

## 🎫 1. Helpdesk Support Tickets
- [ ] Define `Ticket` database schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `customer_id` (UUID, link to Customer)
  - [ ] `subject` (String)
  - [ ] `description` (String)
  - [ ] `priority` (Enum: `Low`, `Medium`, `High`, `Urgent`)
  - [ ] `status` (Enum: `Open`, `In-Progress`, `Pending-Client`, `Closed`)
  - [ ] `assigned_agent_id` (UUID User, nullable)
  - [ ] `sla_due_at` (DateTime, deadline for resolution)
- [ ] Define `TicketReply` table (stores customer and agent message histories)
- [ ] Implement SLA engine (automatically computes resolution deadlines based on ticket priority and workspace business hour configurations)
- [ ] Create Ticket CRUD endpoints (`GET`, `POST`, `PUT` `/api/helpdesk/tickets`)

---

## 🛠️ 2. Projects & Milestones
- [ ] Define `Project` table schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `name` (String)
  - [ ] `customer_id` (UUID, nullable link)
  - [ ] `start_date` (Date)
  - [ ] `end_date` (Date)
  - [ ] `budget` (Decimal)
  - [ ] `status` (Enum: `Planning`, `Active`, `On-Hold`, `Completed`)
- [ ] Define `ProjectMilestone` table (milestone name, target date, completion status)
- [ ] Create project budget versus actual cost analyzer (compiles timesheets, materials, and expenses to measure profit margins per project)

---

## 📋 3. Task Management & Timesheets
- [ ] Define `Task` table schema:
  - [ ] `id` (UUID)
  - [ ] `project_id` (UUID, link to Project)
  - [ ] `title` (String)
  - [ ] `description` (String, nullable)
  - [ ] `assigned_to` (UUID User)
  - [ ] `status` (Enum: `Todo`, `In-Progress`, `Review`, `Done`)
  - [ ] `priority` (Enum: `Low`, `Normal`, `High`)
- [ ] Define `Timesheet` table schema:
  - [ ] `id` (UUID)
  - [ ] `user_id` (UUID User)
  - [ ] `task_id` (UUID, nullable)
  - [ ] `date` (Date)
  - [ ] `hours` (Decimal)
  - [ ] `is_billable` (Boolean)
- [ ] Create Timesheet submission API (`POST /api/projects/timesheets`)

---

## 🖼️ 4. Frontend Collaboration Portal
- [ ] Build Helpdesk tickets list and conversation views in frontend
- [ ] Build Projects layout showing milestone progress bars and task lists
- [ ] Integrate a Timesheet Logging calendar modal (allowing employees to log daily billable hours against projects)
- [ ] Create Gantt charts for project task scheduling
- [ ] Add toast alerts when tickets are closed or tasks are completed
