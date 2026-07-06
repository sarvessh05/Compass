# 01 — Database & Migrations

This module establishes the database connection layer, connection pool settings, database migration tracking, soft delete database triggers, indexing strategy, and recovery/backup automation.

---

## 🔌 1. Connection Pool & Driver Config
- [ ] Configure `SQLAlchemy` engine utilizing `asyncpg` (async PG driver for Python)
- [ ] Define connection pool configuration parameters in Pydantic settings:
  - [ ] `pool_size` (default 20)
  - [ ] `max_overflow` (default 10)
  - [ ] `pool_recycle` (default 1800 seconds)
  - [ ] `pool_timeout` (default 30 seconds)
- [ ] Write asynchronous DB Session Yield helper (`get_db`) for FastAPI Dependency Injection
- [ ] Implement database ping on startup to verify Neon credentials and print version metadata

---

## 🔄 2. Alembic Migration Setup
- [ ] Install `alembic` in the backend directory
- [ ] Run `alembic init alembic` to create migration folder structure
- [ ] Configure `alembic.ini` to read database DSN dynamically from environment variables (avoiding hardcoded URLs in git)
- [ ] Edit `alembic/env.py` to:
  - [ ] Set `target_metadata` to point to SQLModel's Base Metadata
  - [ ] Enable asynchronous execution support for migration runs
- [ ] Write initial migration script to generate basic tables
- [ ] Create automation script (`scripts/migrate.py`) to run migrations on deployment

---

## 🗑️ 3. Soft Delete & Archive Policies
- [ ] Define reusable database model Mixins:
  - [ ] `TimestampMixin` containing `created_at` and `updated_at` (default current timestamp UTC)
  - [ ] `SoftDeleteMixin` containing `deleted_at` (nullable datetime) and `deleted_by` (nullable UUID User)
- [ ] Implement SQLModel database listener to intercept queries and automatically inject `deleted_at IS NULL` filters on all SELECT queries (except when explicitly bypassed)
- [ ] Write a base Repository class that implements standard `archive()` and `restore()` actions on soft-delete models
- [ ] Create the **Recycle Bin API**:
  - [ ] `GET /api/recycle-bin`: Retrieve recently soft-deleted items across the workspace
  - [ ] `POST /api/recycle-bin/{resource_type}/{resource_id}/restore`: Restore the selected resource
  - [ ] `DELETE /api/recycle-bin/{resource_type}/{resource_id}/purge`: Permanently drop the record from the database (requires Admin permissions)

---

## 🚀 4. Performance Indexes & Partitions
- [ ] Identify and define database indexes:
  - [ ] Composite index on tenant tables: `(workspace_id, id)`
  - [ ] Index on lookup fields: `User(email)`, `Customer(name)`, `Product(sku)`
  - [ ] Index on soft delete columns: `deleted_at`
  - [ ] Indexes on foreign keys: `user_id`, `customer_id`, `order_id`
- [ ] Set up PostgreSQL performance monitoring schema to track query times and detect index misses

---

## 💾 5. Backups & Recovery Strategy
- [ ] Write shell script (`scripts/backup_db.sh`) to dump PG database using `pg_dump`
- [ ] Configure GitHub Action to trigger Neon Database branch backups daily
- [ ] Write a verification script to validate restore dumps in a local docker Postgres container
