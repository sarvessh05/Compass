import uuid
from datetime import datetime, timezone
from typing import Optional
from sqlmodel import Field, SQLModel
from sqlalchemy import Column, DateTime, text

class TimestampMixin(SQLModel):
    """Abstract base mixin adding timezone-aware created_at and updated_at database columns."""
    __abstract__ = True
    
    created_at: datetime = Field(
        sa_column=Column(
            DateTime(timezone=True),
            nullable=False,
            server_default=text("CURRENT_TIMESTAMP")
        )
    )
    updated_at: datetime = Field(
        sa_column=Column(
            DateTime(timezone=True),
            nullable=False,
            server_default=text("CURRENT_TIMESTAMP"),
            onupdate=lambda: datetime.now(timezone.utc)
        )
    )

class SoftDeleteMixin(SQLModel):
    """Abstract base mixin adding soft delete columns to database records."""
    __abstract__ = True
    
    deleted_at: Optional[datetime] = Field(
        sa_column=Column(
            DateTime(timezone=True),
            nullable=True,
            index=True
        )
    )
    deleted_by: Optional[uuid.UUID] = Field(
        default=None,
        nullable=True,
        index=True
    )
