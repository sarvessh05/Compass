import os
import sys
from typing import List, Optional
from pydantic_settings import BaseSettings, SettingsConfigDict

# Determine environment from system environment variables
APP_ENV = os.getenv("APP_ENV", "development").lower()

# Locate env file: check current directory and workspace root
env_filename = f".env.{APP_ENV}"
env_file_path = env_filename

if not os.path.exists(env_file_path):
    # Try one level up (if running from backend directory)
    env_file_path = os.path.join("..", env_filename)
    if not os.path.exists(env_file_path):
        # Fallback to local .env or default dev env
        env_file_path = env_filename

class Settings(BaseSettings):
    APP_ENV: str = "development"
    DEBUG: bool = True

    # Database
    DATABASE_URL: str
    DB_SSLMODE: str = "require"
    DB_POOL_SIZE: int = 20
    DB_MAX_OVERFLOW: int = 10
    DB_POOL_RECYCLE: int = 1800
    DB_POOL_TIMEOUT: int = 30

    # Redis
    REDIS_URL: Optional[str] = None

    # JWT
    JWT_SECRET: str
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRE_MINUTES: int = 60

    # Storage
    STORAGE_ENDPOINT: Optional[str] = None
    STORAGE_BUCKET: Optional[str] = None
    STORAGE_ACCESS_KEY: Optional[str] = None
    STORAGE_SECRET_KEY: Optional[str] = None

    # Email/SMS
    RESEND_API_KEY: Optional[str] = None
    TWILIO_ACCOUNT_SID: Optional[str] = None
    TWILIO_AUTH_TOKEN: Optional[str] = None

    # Observability
    SENTRY_DSN: Optional[str] = None

    # CORS
    CORS_ORIGINS: str = "http://localhost:5173,http://localhost:3000"

    @property
    def cors_origins_list(self) -> List[str]:
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",") if origin.strip()]

    model_config = SettingsConfigDict(
        env_file=env_file_path,
        env_file_encoding="utf-8",
        extra="ignore"
    )

# Attempt to load configuration
try:
    settings = Settings()
except Exception as e:
    print(f"CRITICAL CONFIGURATION ERROR: Failed to load settings from environment/config file {env_filename}.", file=sys.stderr)
    print(f"Error details: {e}", file=sys.stderr)
    sys.exit(1)

# Startup Environment Validation Check
def validate_environment():
    # If in production, ensure critical environment variables are set and not empty
    if settings.APP_ENV.lower() == "production":
        critical_settings = {
            "DATABASE_URL": settings.DATABASE_URL,
            "JWT_SECRET": settings.JWT_SECRET,
        }
        missing_keys = [k for k, v in critical_settings.items() if not v or "placeholder" in v or "change-me" in v]
        if missing_keys:
            print(f"CRITICAL STARTUP FAILURE: The following production settings are missing or invalid: {', '.join(missing_keys)}", file=sys.stderr)
            sys.exit(1)

validate_environment()
