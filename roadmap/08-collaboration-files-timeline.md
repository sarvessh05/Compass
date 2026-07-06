# 08 — Collaboration, Files & Timelines

This module manages workspace timelines, structured storage files versioning, database notifications, notes engines, comment trees, and multi-stage transaction approval workflows.

---

## 📁 1. Multi-tenant File Service
- [ ] Create `FileStorage` database schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `file_name` (String)
  - [ ] `file_size` (Integer, bytes)
  - [ ] `mime_type` (String)
  - [ ] `s3_key` (String, unique location on storage bucket)
  - [ ] `version` (Integer, default 1)
  - [ ] `parent_file_id` (UUID, nullable link for file versioning)
  - [ ] `permissions` (JSONB, restricting file access by roles)
- [ ] Write abstract S3 Storage client class
- [ ] Create file upload endpoint (`POST /api/files/upload` returning metadata and preview link)
- [ ] Implement file version upload API (overwrites existing file key and increments version count)

---

## 🔄 2. Centralized Timeline Engine
- [ ] Define `TimelineEvent` database schema:
  - [ ] `id` (UUID Primary Key)
  - [ ] `workspace_id` (UUID)
  - [ ] `actor_id` (UUID User, nullable for system notifications)
  - [ ] `entity_type` (String, e.g. `Customer`, `Order`, `Quotation`)
  - [ ] `entity_id` (UUID/String)
  - [ ] `event_type` (String, e.g. `Quote.Approved`, `Order.Dispatched`)
  - [ ] `content` (String, human-readable text)
  - [ ] `metadata` (JSONB, dynamic values like totals, changes)
  - [ ] `created_at` (DateTime UTC)
- [ ] Write generic timeline logging decorator / event listener (automatically logs timeline events to Postgres on database model status changes)
- [ ] Create unified timeline search endpoint (`GET /api/timeline` supporting entity filters)

---

## 🔔 3. Notifications & Alert Routing
- [ ] Define `Notification` database model:
  - [ ] `id` (UUID)
  - [ ] `workspace_id` (UUID)
  - [ ] `recipient_id` (UUID User)
  - [ ] `title` (String)
  - [ ] `body` (String)
  - [ ] `read_status` (Boolean)
  - [ ] `link_url` (String, nullable redirection link)
  - [ ] `notification_type` (Enum: `System`, `Alert`, `Mention`)
- [ ] Write dispatch router utility (sends notification to WebSockets, then fallback to Email/WhatsApp depending on user settings)
- [ ] Setup background tasks (Celery/FastAPI) to handle Resend/Twilio dispatch queues

---

## 💬 4. Notes, Mentions & Comments
- [ ] Create `Note` model (rich-text string, pin status, tags, author_id, owner_id)
- [ ] Implement User mention parser (searches `@username` in notes/comments, creates user notifications)
- [ ] Define `Comment` table schema:
  - [ ] `id` (UUID)
  - [ ] `parent_comment_id` (UUID, nullable link to support nested comment replies)
  - [ ] `entity_type` (String)
  - [ ] `entity_id` (UUID)
  - [ ] `content` (String)
  - [ ] `author_id` (UUID User)

---

## 👔 5. Multi-Stage Approval Workflows
- [ ] Define `ApprovalWorkflow` schema:
  - [ ] `id` (UUID)
  - [ ] `workspace_id` (UUID)
  - [ ] `entity_type` (Enum: `Quotation`, `SalesOrder`, `PurchaseOrder`, `Expense`)
  - [ ] `threshold_amount` (Decimal, e.g. expenses > $1,000 need approval)
  - [ ] `stages` (JSONB, array of assigned approver user IDs)
- [ ] Create Approval request status API (`POST /api/approvals/{approval_id}/status`)
- [ ] Build React frontend approvals panel displaying pending review requests
