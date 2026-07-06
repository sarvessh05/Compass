# 15 — Calendar & Communication Center

This module manages the workspace central calendar (order schedules, shifts, meetings), shared company inbox (integrating emails, SMS, and WhatsApp), and automated team notification dispatchers.

---

## 📅 1. Central Workspace Calendar
- [ ] Define `CalendarEvent` database schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `title` (String)
  - [ ] `description` (String, nullable)
  - [ ] `start_time` (DateTime)
  - [ ] `end_time` (DateTime)
  - [ ] `category` (Enum: `Sales-Delivery`, `Machine-Maintenance`, `Employee-Shift`, `Customer-Meeting`)
  - [ ] `reference_type` (String, e.g. `SalesOrder`, `Machine`)
  - [ ] `reference_id` (UUID, nullable link to associated object)
  - [ ] `created_by` (UUID User)
- [ ] Create automated event generator (creates calendar slots when order delivery deadlines are set, or machine maintenance is scheduled)
- [ ] Create Calendar retrieval API (`GET /api/calendar/events` with date range bounds)

---

## 📥 2. Shared Communication Center
- [ ] Define `CommunicationThread` table schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `customer_id` (UUID, nullable link to Customer)
  - [ ] `channel` (Enum: `Email`, `SMS`, `WhatsApp`)
  - [ ] `last_message_at` (DateTime)
- [ ] Define `CommunicationMessage` table schema:
  - [ ] `id` (UUID)
  - [ ] `thread_id` (UUID, link to thread)
  - [ ] `direction` (Enum: `Incoming`, `Outgoing`)
  - [ ] `sender_address` (String)
  - [ ] `recipient_address` (String)
  - [ ] `content` (String)
  - [ ] `attachments` (JSONB, files linked from File Service)
- [ ] Write integration adapters for:
  - [ ] **Email**: IMAP/SMTP sync parser
  - [ ] **SMS/WhatsApp**: Twilio webhook listeners
- [ ] Create automated follow-up scheduler (enables managers to schedule auto-emails/SMS to be sent to clients if quotations remain unapproved after 3 days)

---

## 🖼️ 3. Frontend Communication Portal
- [ ] Build global workspace Calendar view in React using interactive layout controls (Monthly, Weekly, and Daily views)
- [ ] Build shared Communication Inbox split layout showing list of threads on the left and selected chat conversation detail on the right
- [ ] Add dialog modals to schedule client calls or write emails directly from the Customer profile page
- [ ] Integrate real-time notification alerts (pops up toast alert when incoming email/WhatsApp message matches active customer)
- [ ] Create skeleton loading panels matching calendar views
