from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlmodel import select
from typing import Dict, Any, List
from app.database import get_db

router = APIRouter(prefix="/api/recycle-bin", tags=["Recycle Bin"])

# Global registry for soft-deletable models to be queried dynamically
SOFT_DELETE_REGISTRY: Dict[str, Any] = {}

def register_soft_delete_model(name: str, model_cls: Any):
    """Utility to register models with the recycle bin as they are defined."""
    SOFT_DELETE_REGISTRY[name.lower()] = model_cls

@router.get("")
async def get_recycle_bin(db: AsyncSession = Depends(get_db)):
    """Retrieve all soft-deleted records across registered models."""
    results = []
    for name, model in SOFT_DELETE_REGISTRY.items():
        # Bypass global query filters using include_deleted=True
        stmt = select(model).where(model.deleted_at != None).execution_options(include_deleted=True)
        res = await db.execute(stmt)
        records = res.scalars().all()
        for r in records:
            results.append({
                "resource_type": name,
                "resource_id": str(r.id),
                "deleted_at": r.deleted_at.isoformat() if r.deleted_at else None,
                "deleted_by": str(r.deleted_by) if r.deleted_by else None,
                "display_name": getattr(r, "name", getattr(r, "title", str(r.id)))
            })
            
    return {
        "success": True,
        "message": "Recycle bin items retrieved successfully.",
        "data": results
    }

@router.post("/{resource_type}/{resource_id}/restore")
async def restore_resource(
    resource_type: str,
    resource_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Restore a soft-deleted resource by updating timestamps and clearing flags."""
    model = SOFT_DELETE_REGISTRY.get(resource_type.lower())
    if not model:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Resource type '{resource_type}' is not supported or registered in Recycle Bin."
        )
        
    stmt = select(model).where(model.id == resource_id).execution_options(include_deleted=True)
    res = await db.execute(stmt)
    record = res.scalar_one_or_none()
    
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Resource of type '{resource_type}' with ID {resource_id} not found."
        )
        
    if getattr(record, "deleted_at", None) is None:
        return {
            "success": True,
            "message": "Resource is not deleted.",
            "data": {"id": resource_id}
        }
        
    # Clear soft-delete properties
    record.deleted_at = None
    record.deleted_by = None
    
    db.add(record)
    await db.commit()
    
    return {
        "success": True,
        "message": f"Resource of type '{resource_type}' successfully restored.",
        "data": {"id": resource_id}
    }

@router.delete("/{resource_type}/{resource_id}/purge")
async def purge_resource(
    resource_type: str,
    resource_id: str,
    db: AsyncSession = Depends(get_db)
):
    """Permanently delete / purge a record from the database (restricted action)."""
    model = SOFT_DELETE_REGISTRY.get(resource_type.lower())
    if not model:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Resource type '{resource_type}' is not supported or registered in Recycle Bin."
        )
        
    stmt = select(model).where(model.id == resource_id).execution_options(include_deleted=True)
    res = await db.execute(stmt)
    record = res.scalar_one_or_none()
    
    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Resource of type '{resource_type}' with ID {resource_id} not found."
        )
        
    await db.delete(record)
    await db.commit()
    
    return {
        "success": True,
        "message": f"Resource of type '{resource_type}' permanently purged from database.",
        "data": {"id": resource_id}
    }
