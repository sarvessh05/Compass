# 00 — Foundation & Infrastructure

This module sets up the architectural foundations of the Compass application, ensuring consistent API patterns, logs, configurations, and directory setups before adding business logic.

---

## 🏗️ 1. Project Layout & Directory Structure
- [ ] Create `frontend/` workspace (migrated Vite client)
- [ ] Create `backend/` directory for Python/FastAPI code
- [ ] Create `shared/` directory to house shared configuration templates, database models schemas, and JSON typings
- [ ] Create `docs/` for API blueprints, system topology diagrams, and database entity relation (ER) schemas
- [ ] Create `scripts/` to store seed data scripts, migration utilities, and test generators
- [ ] Create `docker/` folder containing local docker-compose settings (Postgres, Redis, local storage)
- [ ] Write `README.md` at the workspace root describing project startup instructions and dev scripts

---

## ⚙️ 2. Environment Configuration Management
- [ ] Create `backend/app/config.py` using Pydantic Settings
- [ ] Implement support for loading `.env.development`, `.env.testing`, and `.env.production`
- [ ] Define settings schemas for:
  - [ ] Database credentials (Postgres DSN, sslmode)
  - [ ] Redis DSN
  - [ ] JWT Secrets and expire settings
  - [ ] S3/R2 storage endpoints and bucket names
  - [ ] Email/SMS provider keys (Resend, Twilio)
  - [ ] Sentry DSN
  - [ ] CORS allowed origins list
- [ ] Write startup environment validation check (crashes server immediately if required secrets are missing)

---

## 📋 3. Central Logging & Audit Trail
- [ ] Implement global structured JSON logs configuration in FastAPI using standard Python `logging`
- [ ] Add FastAPI middleware to log all incoming HTTP requests (HTTP method, path, client IP, user agent)
- [ ] Add middleware to log all outgoing HTTP response status codes and request elapsed times
- [ ] Create Request Body masking util (excludes passwords, security codes, and tokens from request logs)
- [ ] Implement Global Exception logging handler (captures uncaught 500 exceptions and logs traceback)
- [ ] Define the **Audit Log Table Schema** in PostgreSQL:
  - [ ] `id` (UUID Primary Key)
  - [ ] `actor_id` (UUID foreign key to User, nullable for system actions)
  - [ ] `action` (String, e.g., `Customer.Updated`)
  - [ ] `resource_type` (String, e.g., `Customer`)
  - [ ] `resource_id` (UUID/String)
  - [ ] `old_values` (JSONB payload of pre-update attributes)
  - [ ] `new_values` (JSONB payload of post-update attributes)
  - [ ] `ip_address` (String)
  - [ ] `user_agent` (String)
  - [ ] `timestamp` (DateTime UTC)
- [ ] Write an asynchronous Audit Log Writer utility to save audit records using background threads

---

## 🌐 4. API Standard & Response Normalization
- [ ] Define the Standard JSON Response payload schema:
  ```json
  {
    "success": true,
    "message": "Action completed successfully.",
    "data": {}
  }
  ```
- [ ] Define the Standard JSON Error payload schema:
  ```json
  {
    "success": false,
    "message": "A validation error occurred.",
    "errors": [
      {
        "field": "email",
        "message": "Enter a valid email address."
      }
    ]
  }
  ```
- [ ] Write FastAPI Custom Exception handlers to convert Pydantic Validation Errors (`ValidationError` / `RequestValidationError`) to the Standard JSON Error format
- [ ] Implement reusable Query Param helper schema for Pagination:
  - [ ] `page` (default 1)
  - [ ] `limit` (default 20, max 100)
- [ ] Implement reusable Query Param helper schema for Sorting:
  - [ ] `sort_by` (string field name)
  - [ ] `sort_order` (`asc` / `desc`)
- [ ] Implement reusable Query Param helper schema for Filtering (supporting multi-field dynamic search)

---

## 🏥 5. Health Checks & Diagnostics
- [ ] Implement `GET /health` endpoint (liveness check returning simple server state)
- [ ] Implement `GET /ready` endpoint (readiness check validating active Postgres connection and Redis ping)
- [ ] Implement `GET /metrics` endpoint (exposing CPU, memory utilization, active database connections pool size, and request counters in Prometheus format)

---

## 🎨 6. UI Foundation & State
- [ ] Add Global Toast provider (`sonner`) in the React root (`src/main.tsx`)
- [ ] Set up theme provider supporting Light, Dark, and System modes
- [ ] Implement skeleton loaders matching custom Dashboard widgets
- [ ] Create generic Error Boundary screen showing error diagnosis with hot reload options
- [ ] Integrate Ctrl+K keyboard shortcut listener to focus global Command Palette
