from typing import Any, Dict, Generic, List, Optional, Type, TypeVar
from sqlalchemy.ext.asyncio import AsyncSession
from sqlmodel import SQLModel, select
from datetime import datetime, timezone
import uuid

ModelType = TypeVar("ModelType", bound=SQLModel)

class BaseRepository(Generic[ModelType]):
    """Generic repository implementing standardized DB transactions and soft-delete handlers."""
    
    def __init__(self, model: Type[ModelType], session: AsyncSession):
        self.model = model
        self.session = session

    async def get(self, id: Any) -> Optional[ModelType]:
        """Fetch active record by ID."""
        return await self.session.get(self.model, id)

    async def get_including_deleted(self, id: Any) -> Optional[ModelType]:
        """Fetch record by ID, including soft-deleted entries."""
        stmt = select(self.model).where(self.model.id == id).execution_options(include_deleted=True)
        res = await self.session.execute(stmt)
        return res.scalar_one_or_none()

    async def list(self, skip: int = 0, limit: int = 100) -> List[ModelType]:
        """Fetch list of active records."""
        stmt = select(self.model).offset(skip).limit(limit)
        res = await self.session.execute(stmt)
        return list(res.scalars().all())

    async def add(self, entity: ModelType) -> ModelType:
        """Persist new entity."""
        self.session.add(entity)
        await self.session.commit()
        await self.session.refresh(entity)
        return entity

    async def archive(self, entity: ModelType, user_id: Optional[uuid.UUID] = None) -> ModelType:
        """Soft-deletes the entity by stamping deleted_at and deleted_by."""
        if hasattr(entity, "deleted_at"):
            entity.deleted_at = datetime.now(timezone.utc)
        if hasattr(entity, "deleted_by"):
            entity.deleted_by = user_id
        self.session.add(entity)
        await self.session.commit()
        await self.session.refresh(entity)
        return entity

    async def restore(self, entity: ModelType) -> ModelType:
        """Restores a soft-deleted entity by clearing stamps."""
        if hasattr(entity, "deleted_at"):
            entity.deleted_at = None
        if hasattr(entity, "deleted_by"):
            entity.deleted_by = None
        self.session.add(entity)
        await self.session.commit()
        await self.session.refresh(entity)
        return entity

    async def purge(self, entity: ModelType) -> None:
        """Hard-deletes (permanently drops) the entity from the database."""
        await self.session.delete(entity)
        await self.session.commit()
