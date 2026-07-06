import sys
import psutil
from fastapi import FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import psycopg2
import redis

from app.config import settings
from app.database import verify_db_connection
from app.logging_config import (
    setup_logging,
    LoggingMiddleware,
    global_exception_handler,
)
from app.response_normalization import (
    validation_exception_handler,
    StandardResponse,
)
from app.utils.audit_writer import start_audit_writer, stop_audit_writer

# Setup structured logging immediately
setup_logging()

# Global request count tracker
request_counter = 0

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup actions
    start_audit_writer()
    await verify_db_connection()
    yield
    # Shutdown actions
    stop_audit_writer()

from app.routers.recycle_bin import router as recycle_bin_router

app = FastAPI(
    title="Compass ERP API Core",
    version="1.0.0",
    lifespan=lifespan
)

# Register routers
app.include_router(recycle_bin_router)

# Apply CORS Policy
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Custom exception handlers for validation and standard output
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(Exception, global_exception_handler)

# Custom middleware to count HTTP request volumes for Prometheus metrics
@app.middleware("http")
async def count_requests_middleware(request, call_next):
    global request_counter
    request_counter += 1
    return await call_next(request)

# Standard logging middleware
app.add_middleware(LoggingMiddleware)

@app.get("/health", response_model=StandardResponse)
async def health():
    """Liveness probe returning simple server status."""
    return StandardResponse(
        success=True,
        message="Liveness check passed.",
        data={"status": "ok", "app_env": settings.APP_ENV}
    )

@app.get("/ready")
async def ready():
    """Readiness probe validating active Postgres connection and Redis ping."""
    db_status = "unknown"
    redis_status = "unknown"
    details = {}
    is_ready = True

    # 1. Probe PostgreSQL connection using raw psycopg2 connection pool check
    try:
        conn = psycopg2.connect(settings.DATABASE_URL, connect_timeout=3)
        cur = conn.cursor()
        cur.execute("SELECT 1;")
        cur.fetchone()
        cur.close()
        conn.close()
        db_status = "healthy"
    except Exception as e:
        db_status = "unhealthy"
        details["database_error"] = str(e)
        is_ready = False

    # 2. Probe Redis connection using standard ping
    if settings.REDIS_URL:
        try:
            r = redis.Redis.from_url(settings.REDIS_URL, socket_timeout=3)
            if r.ping():
                redis_status = "healthy"
            else:
                redis_status = "unhealthy"
                is_ready = False
        except Exception as e:
            redis_status = "unhealthy"
            details["redis_error"] = str(e)
            is_ready = False
    else:
        redis_status = "disabled"

    status_code = 200 if is_ready else 503
    return JSONResponse(
        status_code=status_code,
        content={
            "success": is_ready,
            "message": "Readiness check completed." if is_ready else "Service is not ready.",
            "data": {
                "postgres": db_status,
                "redis": redis_status,
                "details": details
            }
        }
    )

@app.get("/metrics")
async def metrics():
    """Prometheus-compatible diagnostic metrics exposing system load and db pool sizes."""
    # Obtain system memory statistics
    mem = psutil.virtual_memory()
    
    # Active DB pool connection count (will be hooked up to SQLAlchemy pool in Phase 1)
    db_pool_active = 0
    
    # Format according to Prometheus standard text specifications
    lines = [
        "# HELP compass_cpu_usage_percent CPU utilization percentage",
        "# TYPE compass_cpu_usage_percent gauge",
        f"compass_cpu_usage_percent {psutil.cpu_percent()}",
        
        "# HELP compass_memory_usage_percent Memory utilization percentage",
        "# TYPE compass_memory_usage_percent gauge",
        f"compass_memory_usage_percent {mem.percent}",
        
        "# HELP compass_db_pool_active_connections Number of active database connections in connection pool",
        "# TYPE compass_db_pool_active_connections gauge",
        f"compass_db_pool_active_connections {db_pool_active}",
        
        "# HELP compass_http_requests_total Total number of HTTP requests processed by the application",
        "# TYPE compass_http_requests_total counter",
        f"compass_http_requests_total {request_counter}"
    ]
    
    return Response(
        content="\n".join(lines) + "\n",
        media_type="text/plain; version=0.0.4"
    )
