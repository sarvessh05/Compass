# 00 — Foundation & Infrastructure

This module sets up the architectural foundations of the Compass application, ensuring consistent API patterns, logs, configurations, and directory setups before adding business logic.

---

## 🏗️ 1. Project Layout & Directory Structure
- [x] Create `frontend/` workspace (migrated Vite client)
- [x] Create `backend/` directory for Python/FastAPI code
- [x] Create `shared/` directory to house shared configuration templates, database models schemas, and JSON typings
- [x] Create `docs/` for API blueprints, system topology diagrams, and database entity relation (ER) schemas
- [x] Create `scripts/` to store seed data scripts, migration utilities, and test generators
- [x] Create `docker/` folder containing local docker-compose settings (Postgres, Redis, local storage)
- [x] Write `README.md` at the workspace root describing project startup instructions and dev scripts

---

## ⚙️ 2. Environment Configuration Management
- [x] Create `backend/app/config.py` using Pydantic Settings
- [x] Implement support for loading `.env.development`, `.env.testing`, and `.env.production`
- [x] Define settings schemas for:
  - [x] Database credentials (Postgres DSN, sslmode)
  - [x] Redis DSN
  - [x] JWT Secrets and expire settings
  - [x] S3/R2 storage endpoints and bucket names
  - [x] Email/SMS provider keys (Resend, Twilio)
  - [x] Sentry DSN
  - [x] CORS allowed origins list
- [x] Write startup environment validation check (crashes server immediately if required secrets are missing)

---

## 📋 3. Central Logging & Audit Trail
- [x] Implement global structured JSON logs configuration in FastAPI using standard Python `logging`
- [x] Add FastAPI middleware to log all incoming HTTP requests (HTTP method, path, client IP, user agent)
- [x] Add middleware to log all outgoing HTTP response status codes and request elapsed times
- [x] Create Request Body masking util (excludes passwords, security codes, and tokens from request logs)
- [x] Implement Global Exception logging handler (captures uncaught 500 exceptions and logs traceback)
- [x] Define the **Audit Log Table Schema** in PostgreSQL:
  - [x] `id` (UUID Primary Key)
  - [x] `actor_id` (UUID foreign key to User, nullable for system actions)
  - [x] `action` (String, e.g., `Customer.Updated`)
  - [x] `resource_type` (String, e.g., `Customer`)
  - [x] `resource_id` (UUID/String)
  - [x] `old_values` (JSONB payload of pre-update attributes)
  - [x] `new_values` (JSONB payload of post-update attributes)
  - [x] `ip_address` (String)
  - [x] `user_agent` (String)
  - [x] `timestamp` (DateTime UTC)
- [x] Write an asynchronous Audit Log Writer utility to save audit records using background threads

---

## 🌐 4. API Standard & Response Normalization
- [x] Define the Standard JSON Response payload schema:
  ```json
  {
    "success": true,
    "message": "Action completed successfully.",
    "data": {}
  }
  ```
- [x] Define the Standard JSON Error payload schema:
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
- [x] Write FastAPI Custom Exception handlers to convert Pydantic Validation Errors (`ValidationError` / `RequestValidationError`) to the Standard JSON Error format
- [x] Implement reusable Query Param helper schema for Pagination:
  - [x] `page` (default 1)
  - [x] `limit` (default 20, max 100)
- [x] Implement reusable Query Param helper schema for Sorting:
  - [x] `sort_by` (string field name)
  - [x] `sort_order` (`asc` / `desc`)
- [x] Implement reusable Query Param helper schema for Filtering (supporting multi-field dynamic search)

---

## 🏥 5. Health Checks & Diagnostics
- [x] Implement `GET /health` endpoint (liveness check returning simple server state)
- [x] Implement `GET /ready` endpoint (readiness check validating active Postgres connection and Redis ping)
- [x] Implement `GET /metrics` endpoint (exposing CPU, memory utilization, active database connections pool size, and request counters in Prometheus format)

---

## 🎨 6. UI Foundation & State
- [x] Add Global Toast provider (`sonner`) in the React root (`src/main.tsx`)
- [x] Set up theme provider supporting Light, Dark, and System modes
- [x] Implement skeleton loaders matching custom Dashboard widgets
- [x] Create generic Error Boundary screen showing error diagnosis with hot reload options
- [x] Integrate Ctrl+K keyboard shortcut listener to focus global Command Palette
