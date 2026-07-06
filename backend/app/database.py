import logging
from collections.abc import AsyncGenerator
from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker, AsyncSession
from app.config import settings

# asyncpg driver requires the scheme to be 'postgresql+asyncpg://'
from urllib.parse import urlparse, parse_qs, urlunparse, urlencode
import ssl

db_url = settings.DATABASE_URL
parsed = urlparse(db_url)
query = parse_qs(parsed.query)
sslmode = query.pop("sslmode", [None])[0]

# Rebuild URL without sslmode query parameter to prevent asyncpg crash
parsed = parsed._replace(query=urlencode(query, doseq=True))
db_url = urlunparse(parsed)

if db_url.startswith("postgresql://"):
    db_url = db_url.replace("postgresql://", "postgresql+asyncpg://", 1)

connect_args = {}
if sslmode in ("require", "verify-ca", "verify-full"):
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    connect_args["ssl"] = ctx

# Configure the async SQLAlchemy engine with Neon-tuned connection pooling
async_engine = create_async_engine(
    db_url,
    pool_size=settings.DB_POOL_SIZE,
    max_overflow=settings.DB_MAX_OVERFLOW,
    pool_recycle=settings.DB_POOL_RECYCLE,
    pool_timeout=settings.DB_POOL_TIMEOUT,
    echo=settings.DEBUG,
    connect_args=connect_args
)

# Async session factory
async_session_factory = async_sessionmaker(
    bind=async_engine,
    class_=AsyncSession,
    expire_on_commit=False
)

async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """Dependency injection helper yielding async DB sessions."""
    async with async_session_factory() as session:
        try:
            yield session
        finally:
            await session.close()

async def verify_db_connection() -> bool:
    """Startup probe executing a simple query to verify connection pool health."""
    try:
        async with async_engine.connect() as conn:
            result = await conn.execute(text("SELECT version();"))
            version = result.scalar()
            logging.info(
                "DATABASE CONNECTION HEALTHY",
                extra={"extra_info": {"postgres_version": version}}
            )
            return True
    except Exception as e:
        logging.error(f"DATABASE CONNECTION UNHEALTHY: {e}", exc_info=True)
        return False

# Import listeners to register the ORM query interception events
import app.db.listeners
