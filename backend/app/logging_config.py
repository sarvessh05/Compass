import logging
import json
import time
import os
from typing import Any
from fastapi import Request, Response
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse

# Sensitive keys to mask in request body logging
SENSITIVE_KEYS = {
    "password", "token", "secret", "secret_key", "auth", 
    "security_code", "cvv", "credit_card", "access_key", 
    "password_confirmation", "api_key", "auth_token"
}

class JSONFormatter(logging.Formatter):
    """Custom formatter to format python log records into single-line JSON."""
    def format(self, record: logging.LogRecord) -> str:
        from datetime import datetime, timezone
        timestamp = datetime.fromtimestamp(record.created, tz=timezone.utc).isoformat()
        log_data = {
            "timestamp": timestamp,
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "env": os.getenv("APP_ENV", "development")
        }
        
        # Include exception tracebacks if present
        if record.exc_info:
            log_data["traceback"] = self.formatException(record.exc_info)
            
        # Extract custom fields passed as extra_info in the extra dict
        if hasattr(record, "extra_info"):
            log_data["extra"] = record.extra_info
            
        return json.dumps(log_data)

def setup_logging():
    """Sets up root logging with the JSON Formatter."""
    root_logger = logging.getLogger()
    
    # Clear existing handlers
    for handler in root_logger.handlers[:]:
        root_logger.removeHandler(handler)
        
    console_handler = logging.StreamHandler()
    console_handler.setFormatter(JSONFormatter())
    root_logger.addHandler(console_handler)
    root_logger.setLevel(logging.INFO)
    
    # Silence noisy default uvicorn access logs since we log in our middleware
    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)

def mask_sensitive_data(data: Any) -> Any:
    """Recursively mask sensitive values in dicts/lists based on keys."""
    if isinstance(data, dict):
        return {
            k: "********" if k.lower() in SENSITIVE_KEYS else mask_sensitive_data(v)
            for k, v in data.items()
        }
    elif isinstance(data, list):
        return [mask_sensitive_data(item) for item in data]
    return data

async def get_request_body(request: Request) -> bytes:
    """Reads request body and resets the receive stream so subsequent steps can read it."""
    body = await request.body()
    async def receive():
        return {"type": "http.request", "body": body, "more_body": False}
    request._receive = receive
    return body

class LoggingMiddleware(BaseHTTPMiddleware):
    """Middleware to log incoming requests (with masked bodies) and outgoing responses."""
    async def dispatch(self, request: Request, call_next):
        start_time = time.time()
        
        client_ip = request.client.host if request.client else "unknown"
        user_agent = request.headers.get("user-agent", "unknown")
        
        # Masked request body logger
        body_str = ""
        try:
            content_type = request.headers.get("content-type", "")
            if "application/json" in content_type:
                body_bytes = await get_request_body(request)
                if body_bytes:
                    body_json = json.loads(body_bytes.decode("utf-8"))
                    body_str = json.dumps(mask_sensitive_data(body_json))
        except Exception:
            body_str = "<failed to parse/mask request body>"

        logging.info(
            f"Incoming request: {request.method} {request.url.path}",
            extra={"extra_info": {
                "method": request.method,
                "path": request.url.path,
                "client_ip": client_ip,
                "user_agent": user_agent,
                "body": body_str
            }}
        )
        
        try:
            response = await call_next(request)
            elapsed_time = time.time() - start_time
            logging.info(
                f"Outgoing response: {request.method} {request.url.path} - Status {response.status_code} in {elapsed_time:.4f}s",
                extra={"extra_info": {
                    "method": request.method,
                    "path": request.url.path,
                    "status_code": response.status_code,
                    "elapsed_time_seconds": elapsed_time
                }}
            )
            return response
        except Exception as exc:
            elapsed_time = time.time() - start_time
            logging.error(
                f"Request failed: {request.method} {request.url.path} - Exception: {str(exc)}",
                exc_info=exc,
                extra={"extra_info": {
                    "method": request.method,
                    "path": request.url.path,
                    "elapsed_time_seconds": elapsed_time
                }}
            )
            raise exc

async def global_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    """Catch-all handler for unhandled exceptions to return standardized JSON errors."""
    logging.error(f"Uncaught Exception on {request.method} {request.url.path}: {str(exc)}", exc_info=exc)
    
    # Check debug flag (could be loaded from app config)
    from app.config import settings
    
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "message": "An internal server error occurred.",
            "errors": [
                {
                    "field": "server",
                    "message": str(exc) if settings.DEBUG else "An unexpected error occurred. Please contact support."
                }
            ]
        }
    )
