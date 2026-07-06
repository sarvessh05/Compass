# Compass ERP Development Walkthroughs

This document contains step-by-step walkthroughs of completed development phases in Compass.

---

# Phase 0: Foundation & Infrastructure Walkthrough

We have successfully completed all core items under **Phase 0 — Foundation & Infrastructure** of the Compass roadmap. Below is a detailed walkthrough of the changes implemented and verified.

## Changes Implemented

### 1. Workspace Layout & Directories
- Created folders: `shared/`, `docs/`, `scripts/`, and `docker/` containing clear `README.md` documents.
- Implemented `docker/docker-compose.yml` to orchestrate PostgreSQL, Redis, and MinIO (S3/R2 storage simulation) local development services.
- Created a top-level `README.md` file detailing quick start guidelines, environment setups, and start commands.

### 2. Environment Configuration Management
- Created the following configuration files:
  - `backend/requirements.txt`: Python package specifications.
  - `.env.development`, `.env.testing`, `.env.production`: Configuration templates.
  - `backend/app/config.py`: Loads environment configurations using Pydantic Settings and validates production parameters on startup.

### 3. Central Logging & Audit Trail
- Implemented structured JSON logs in `backend/app/logging_config.py` utilizing standard Python `logging`.
- Created request body masking utilities which replace sensitive credentials (passwords, auth tokens) with placeholders.
- Added FastAPI request/response logging middleware recording request duration, paths, client IPs, and status codes.
- Defined `AuditLog` table models in `backend/app/models/audit.py` with standard JSONB old/new values.
- Built an asynchronous Audit Log Writer in `backend/app/utils/audit_writer.py` utilizing thread-safe queues and background daemon worker threads.

### 4. API Standard & Response Normalization
- Set up standardized success/error JSON response schemas in `backend/app/response_normalization.py`.
- Connected custom validation exception handlers for Pydantic/FastAPI request validation errors mapping validation errors to user-friendly structures.
- Implemented reusable query parameters helper schemas for Pagination, Sorting, and Filtering.

### 5. Health Checks & Diagnostics
- Integrated standard endpoints in `backend/app/main.py`:
  - `GET /health`: Liveness probe.
  - `GET /ready`: Readiness probe connecting to Neon PostgreSQL and Redis to verify connection pools.
  - `GET /metrics`: Custom Prometheus text format exporter mapping CPU load, Memory usage, connection pools, and total HTTP request counters.

### 6. UI Foundation & State (Frontend)
- Built `frontend/src/components/ThemeProvider.tsx` supporting light, dark, and system modes.
- Implemented `frontend/src/components/ErrorBoundary.tsx` catching React render crashes, displaying a sleek layout with diagnostic stack traces and interface reloader hooks.
- Implemented `frontend/src/components/CommandPalette.tsx` utilizing `cmdk` dialog lists. Listens to `Ctrl+K` / `Cmd+K` keypresses, allows theme toggling, module navigation, and testing simulated UI crashes.
- Created `frontend/src/components/cockpit/CockpitSkeleton.tsx` matching Cockpit grids for loading transitions.
- Integrated toast notifications using `sonner` at the React root in `frontend/src/main.tsx`.

---

# Phase 1: Database & Migrations Walkthrough

We have successfully completed all core items under **Phase 1 — Database & Migrations** of the Compass roadmap. Below is a detailed walkthrough of the changes implemented and verified.

## Changes Implemented

### 1. Connection Pool & Driver Config
- Configured connection pooling parameters (`DB_POOL_SIZE`, `DB_MAX_OVERFLOW`, `DB_POOL_RECYCLE`, `DB_POOL_TIMEOUT`) in `backend/app/config.py`.
- Established the asynchronous connection layer using `asyncpg` and SQLAlchemy's `create_async_engine` inside `backend/app/database.py`.
- Developed connection-specific argument parsing to strip out incompatible Postgres query parameters (`sslmode`) and inject proper SSL contexts for compatibility with Neon DB connection proxies.
- Added a startup database health check probe that prints the PostgreSQL engine server version on application startup.

### 2. Alembic Migration Setup
- Initialized Alembic with asyncpg driver template in the `backend/` directory.
- Configured dynamic retrieval of database connection strings from Pydantic config inside `backend/alembic.ini` and `backend/alembic/env.py`.
- Configured SQLModel target metadata and imported all schema classes to enable automated schema detection.
- Generated the initial schema migration script registering the `audit_logs` table schema.
- Developed a programmatic database migration utility in `scripts/migrate.py` to trigger Alembic upgrades during deployment.

### 3. Soft Delete & Archive Policies
- Developed reusable database mixins in `backend/app/models/mixins.py`:
  - `TimestampMixin`: Adds timezone-aware `created_at` and `updated_at` columns using database-level `CURRENT_TIMESTAMP` and Python update defaults.
  - `SoftDeleteMixin`: Adds nullable timezone-aware `deleted_at` and nullable UUID `deleted_by` columns.
- Implemented a global ORM execute query interceptor in `backend/app/db/listeners.py` that intercepts SELECT queries and dynamically applies `deleted_at IS NULL` filters on all models subclassing `SoftDeleteMixin`, allowing bypasses via `session.execute(query.execution_options(include_deleted=True))`.
- Built the `BaseRepository` generic CRUD handler in `backend/app/db/repository.py` facilitating session management, additions, retrievals, soft archives, restores, and hard-purges.
- Created the **Recycle Bin API** in `backend/app/routers/recycle_bin.py` with endpoints:
  - `GET /api/recycle-bin`: Retrieve recently soft-deleted items across registered tables.
  - `POST /api/recycle-bin/{resource_type}/{resource_id}/restore`: Restore the selected resource.
  - `DELETE /api/recycle-bin/{resource_type}/{resource_id}/purge`: Permanently drop the record from the database.
- Registered the Recycle Bin router in `backend/app/main.py`.

### 4. Backups & Recovery Strategy
- Created database backup dump utility in `scripts/backup_db.sh` that produces compressed SQL archives.
- Developed local verification script `scripts/verify_backup.py` that restores dumps to a target Postgres instance and verifies database schemas (checking table existence).
- Configured daily Neon DB branch backup triggers via GitHub Actions in `.github/workflows/db-backup.yml`.

---

## Verification & Testing Logs

We executed a comprehensive integration test flow in `scripts/test_db_features.py` validating the connection pool, timezone-aware mixins, global soft-delete query interceptors, BaseRepository CRUD, and Recycle Bin registration.

Run Command:
```powershell
backend\.venv\Scripts\python scripts/test_db_features.py
```

Output:
```text
=== STARTING PHASE 1 DATABASE FEATURE TESTS ===

[TEST 1] Verifying database connection probe...
Connection healthy. DB Version: PostgreSQL 18.4 (eaf151e) on aarch64-unknown-linux-gnu, compiled by gcc (Ubuntu 13.3.0-6ubuntu2~24.04.1) 13.3.0, 64-bit
-> Success!

[TEST 2] Creating temporary test table...
-> Success!

[TEST 3] Inserting a new record and verifying timestamp mixins...
Inserted item ID: 30223c2e-f900-4095-b0fe-fdd5ae5dae01
-> Success!

[TEST 4] Fetching active items list...
-> Success!

[TEST 5] Archiving (soft-deleting) the record...
-> Success!

[TEST 6] Verifying global query interceptor filters out archived record...
-> Success!

[TEST 7] Verifying inclusion of soft-deleted records when explicitly requested...
-> Success!

[TEST 8] Restoring the soft-deleted record...
-> Success!

[TEST 9] Permanently purging the record...
-> Success!

[TEST 10] Cleaning up database table...
-> Success!

=== ALL DATABASE TRANSITIONAL TESTS PASSED SUCCESSFULLY! ===
```
