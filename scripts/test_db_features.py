import asyncio
import uuid
import sys
import os
import ssl
from urllib.parse import urlparse, parse_qs, urlunparse, urlencode
from sqlmodel import Field, SQLModel, select
from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker

# Insert backend path to sys.path
sys.path.insert(0, r"c:\Users\Lenovo\Documents\VSCode\Compass\backend")

# Import mixins and define TestItem FIRST before any database/listener imports
from app.models.mixins import TimestampMixin, SoftDeleteMixin

class TestItem(TimestampMixin, SoftDeleteMixin, SQLModel, table=True):
    __tablename__ = "test_items"
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    name: str

# Now import configuration and set up database connection
from app.config import settings
from app.db.repository import BaseRepository
from app.routers.recycle_bin import register_soft_delete_model

# Register the model with the Recycle Bin registry
register_soft_delete_model("test_items", TestItem)

# Import listeners to register the ORM query interception events and descriptor overrides
import app.db.listeners

# Resolve DB URL and SSL arguments for the test runner
db_url = settings.DATABASE_URL
parsed = urlparse(db_url)
query = parse_qs(parsed.query)
sslmode = query.pop("sslmode", [None])[0]

# Rebuild URL without sslmode query parameter to prevent asyncpg crash
parsed = parsed._replace(query=urlencode(query, doseq=True))
db_url = urlunparse(parsed)

if db_url.startswith("postgresql://"):
    db_url = db_url.replace("postgresql://", "postgresql+asyncpg://", 1)

connect_args = {
    "statement_cache_size": 0,          # Disable asyncpg statement cache completely
    "prepared_statement_cache_size": 0  # Disable SQLAlchemy prepared statement caching
}
if sslmode in ("require", "verify-ca", "verify-full"):
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    connect_args["ssl"] = ctx

# Create test engine and session factory
test_engine = create_async_engine(db_url, connect_args=connect_args)
test_session_factory = sessionmaker(test_engine, class_=AsyncSession, expire_on_commit=False)

async def run_db_tests():
    print("=== STARTING PHASE 1 DATABASE FEATURE TESTS ===")
    
    # Test 1: Verify Connection Ping
    print("\n[TEST 1] Verifying database connection probe...")
    try:
        async with test_engine.connect() as conn:
            result = await conn.execute(text("SELECT version();"))
            version = result.scalar()
            print(f"Connection healthy. DB Version: {version}")
            is_connected = True
    except Exception as e:
        print(f"Connection failed: {e}")
        is_connected = False
        
    assert is_connected, "Database connection probe failed."
    print("-> Success!")

    # Test 2: Table Creation
    print("\n[TEST 2] Creating temporary test table...")
    async with test_engine.begin() as conn:
        await conn.execute(text("DROP TABLE IF EXISTS test_items CASCADE;"))
        await conn.run_sync(SQLModel.metadata.create_all)
    print("-> Success!")

    async with test_session_factory() as session:
        repo = BaseRepository(TestItem, session)
        
        # Test 3: Insert Record (Stamps Verification)
        print("\n[TEST 3] Inserting a new record and verifying timestamp mixins...")
        new_item = TestItem(name="Test Bearing Model X")
        inserted = await repo.add(new_item)
        print(f"Inserted item ID: {inserted.id}")
        assert inserted.created_at is not None, "TimestampMixin failed to set created_at."
        assert inserted.updated_at is not None, "TimestampMixin failed to set updated_at."
        assert inserted.deleted_at is None, "SoftDeleteMixin set deleted_at incorrectly."
        print("-> Success!")

        # Test 4: Query Interception (Active record)
        print("\n[TEST 4] Fetching active items list...")
        active_list = await repo.list()
        assert len(active_list) == 1, "Active list size should be 1."
        assert active_list[0].name == "Test Bearing Model X", "Returned item name mismatch."
        print("-> Success!")

        # Test 5: Soft Delete (Archive)
        print("\n[TEST 5] Archiving (soft-deleting) the record...")
        actor_id = uuid.uuid4()
        archived = await repo.archive(inserted, user_id=actor_id)
        assert archived.deleted_at is not None, "Archive action did not stamp deleted_at."
        assert archived.deleted_by == actor_id, "Archive action did not stamp deleted_by."
        print("-> Success!")

        # Test 6: Query Interceptor (Hiding deleted records)
        print("\n[TEST 6] Verifying global query interceptor filters out archived record...")
        active_list_post = await repo.list()
        assert len(active_list_post) == 0, "Query interceptor failed to filter out soft-deleted item."
        print("-> Success!")

        # Test 7: Bypass Query Filter
        print("\n[TEST 7] Verifying inclusion of soft-deleted records when explicitly requested...")
        item_bypass = await repo.get_including_deleted(inserted.id)
        assert item_bypass is not None, "Failed to retrieve archived item using bypass filter."
        assert item_bypass.deleted_at is not None, "Retrieved item is missing deleted_at stamp."
        print("-> Success!")

        # Test 8: Restore Record
        print("\n[TEST 8] Restoring the soft-deleted record...")
        restored = await repo.restore(item_bypass)
        assert restored.deleted_at is None, "Restore action failed to clear deleted_at."
        assert restored.deleted_by is None, "Restore action failed to clear deleted_by."
        
        # Verify it reappears in active list
        active_list_final = await repo.list()
        assert len(active_list_final) == 1, "Restored item did not reappear in active list."
        print("-> Success!")

        # Test 9: Hard Delete (Purge)
        print("\n[TEST 9] Permanently purging the record...")
        await repo.purge(restored)
        
        # Verify it is completely gone
        purged = await repo.get_including_deleted(inserted.id)
        assert purged is None, "Purge action failed; item still present in database."
        print("-> Success!")

    # Test 10: Clean up
    print("\n[TEST 10] Cleaning up database table...")
    async with test_engine.begin() as conn:
        await conn.execute(text("DROP TABLE test_items;"))
    print("-> Success!")

    print("\n=== ALL DATABASE TRANSITIONAL TESTS PASSED SUCCESSFULLY! ===")

if __name__ == "__main__":
    asyncio.run(run_db_tests())
