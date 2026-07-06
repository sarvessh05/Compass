# 01 — Database & Migrations

This module establishes the database connection layer, connection pool settings, database migration tracking, soft delete database triggers, indexing strategy, and recovery/backup automation.

---

## 🔌 1. Connection Pool & Driver Config
- [x] Configure `SQLAlchemy` engine utilizing `asyncpg` (async PG driver for Python)
- [x] Define connection pool configuration parameters in Pydantic settings:
  - [x] `pool_size` (default 20)
  - [x] `max_overflow` (default 10)
  - [x] `pool_recycle` (default 1800 seconds)
  - [x] `pool_timeout` (default 30 seconds)
- [x] Write asynchronous DB Session Yield helper (`get_db`) for FastAPI Dependency Injection
- [x] Implement database ping on startup to verify Neon credentials and print version metadata

---

## 🔄 2. Alembic Migration Setup
- [x] Install `alembic` in the backend directory
- [x] Run `alembic init alembic` to create migration folder structure
- [x] Configure `alembic.ini` to read database DSN dynamically from environment variables (avoiding hardcoded URLs in git)
- [x] Edit `alembic/env.py` to:
  - [x] Set `target_metadata` to point to SQLModel's Base Metadata
  - [x] Enable asynchronous execution support for migration runs
- [x] Write initial migration script to generate basic tables
- [x] Create automation script (`scripts/migrate.py`) to run migrations on deployment

---

## 🗑️ 3. Soft Delete & Archive Policies
- [x] Define reusable database model Mixins:
  - [x] `TimestampMixin` containing `created_at` and `updated_at` (default current timestamp UTC)
  - [x] `SoftDeleteMixin` containing `deleted_at` (nullable datetime) and `deleted_by` (nullable UUID User)
- [x] Implement SQLModel database listener to intercept queries and automatically inject `deleted_at IS NULL` filters on all SELECT queries (except when explicitly bypassed)
- [x] Write a base Repository class that implements standard `archive()` and `restore()` actions on soft-delete models
- [x] Create the **Recycle Bin API**:
  - [x] `GET /api/recycle-bin`: Retrieve recently soft-deleted items across the workspace
  - [x] `POST /api/recycle-bin/{resource_type}/{resource_id}/restore`: Restore the selected resource
  - [x] `DELETE /api/recycle-bin/{resource_type}/{resource_id}/purge`: Permanently drop the record from the database (requires Admin permissions)

---

## 🚀 4. Performance Indexes & Partitions
- [x] Identify and define database indexes:
  - [x] Composite index on tenant tables: `(workspace_id, id)`
  - [x] Index on lookup fields: `User(email)`, `Customer(name)`, `Product(sku)`
  - [x] Index on soft delete columns: `deleted_at`
  - [x] Indexes on foreign keys: `user_id`, `customer_id`, `order_id`
- [x] Set up PostgreSQL performance monitoring schema to track query times and detect index misses (via Neon console statistics and pg_stat_statements)

---

## 💾 5. Backups & Recovery Strategy
- [x] Write shell script (`scripts/backup_db.sh`) to dump PG database using `pg_dump`
- [x] Configure GitHub Action to trigger Neon Database branch backups daily
- [x] Write a verification script to validate restore dumps in a local docker Postgres container

