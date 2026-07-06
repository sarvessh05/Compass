# 09 — Intelligence, Dashboards & Reports

This module handles dashboard layout widgets customization, metric calculators, workspace health engines, custom report builders, and automated workflow triggers.

---

## 🎨 1. Dashboard Widget Engine
- [ ] Define `UserWidgetConfig` table schema:
  - [ ] `user_id` (UUID, foreign key to User)
  - [ ] `workspace_id` (UUID)
  - [ ] `widget_id` (String, key name of widget e.g., `margin-dial`)
  - [ ] `layout` (JSONB: x, y, width, height coordinate indices)
  - [ ] `is_visible` (Boolean)
- [ ] Create user widget layout settings endpoint (`PUT /api/dashboard/widgets`)
- [ ] Integrate React Grid Layout module in the frontend dashboard pages
- [ ] Implement widget options customizations drawer (allowing users to toggle visible widgets on the Cockpit)

---

## 🧮 2. Metrics & Health Score Engine
- [ ] Create calculations engine to compile the Cockpit performance stats:
  - [ ] **Delivery Rate**: Percentage of Sales Orders completed before or on the delivery due date
  - [ ] **Quality Rate**: Percentage of manufactured quantities that pass QC checks
  - [ ] **Velocity Rate**: Average turnaround time in hours for production jobs
  - [ ] **Margin Rate**: Overall profit margin (gross revenue minus cost of goods sold)
- [ ] Define Cockpit summary api (`GET /api/cockpit/summary`) with custom date filters
- [ ] Implement **Business Health Score Engine** (calculates a weighted rating from 0-100 of the workspace health using historical margins, on-time deliveries, and machine utilization)

---

## 📋 3. Attention Dispatcher & Live Log Feed
- [ ] Build backend dispatcher task (runs every hour to flag critical events):
  - [ ] Orders nearing deadline (due in 24 hours)
  - [ ] Products with stock below safety threshold
  - [ ] Unapproved high-amount purchase orders
  - [ ] Toggled Down factory machines
- [ ] Create `AttentionItem` retrieval endpoint (`GET /api/cockpit/attention`)
- [ ] Hook up Cockpit feed to SSE/WebSocket feed to stream live activity logs

---

## 📊 4. Report Builder & Exporter
- [ ] Create the Dynamic Report query engine (`POST /api/reports/query` supporting custom filters, groupings, and column selects)
- [ ] Build data export serializers for:
  - [ ] **CSV**: Tabular comma-delimited export
  - [ ] **Excel**: Styled sheet workbook export using `openpyxl`
  - [ ] **PDF**: Formatted printing layouts using HTML templates compiled to PDF
- [ ] Create export download endpoints supporting background tasks (starts the generation task and sends download link on completion)

---

## 🤖 5. Automation Webhook Engine
- [ ] Define `WebhookSubscription` schema (listening for events like `Order.Created`, `Customer.Due`):
  - [ ] `id` (UUID)
  - [ ] `workspace_id` (UUID)
  - [ ] `event_name` (String)
  - [ ] `target_url` (String)
  - [ ] `secret_token` (String, for signing payloads)
- [ ] Write webhook dispatcher service with retry logic (retries sending event if client server returns errors)
- [ ] Build API Keys Settings endpoint (allowing workspace owners to generate private API tokens for integrations)
