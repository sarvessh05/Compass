from typing import Any, Dict, List, Optional
from pydantic import BaseModel, Field, field_validator
from fastapi import Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

# Standard payload schemas
class StandardResponse(BaseModel):
    success: bool = True
    message: str = "Action completed successfully."
    data: Dict[str, Any] = Field(default_factory=dict)

class ErrorDetail(BaseModel):
    field: str
    message: str

class StandardErrorResponse(BaseModel):
    success: bool = False
    message: str = "An error occurred."
    errors: List[ErrorDetail] = Field(default_factory=list)

# Custom exception handler for RequestValidationError (FastAPI query/body validation fails)
async def validation_exception_handler(request: Request, exc: RequestValidationError) -> JSONResponse:
    errors_list = []
    for error in exc.errors():
        # Format the field location path to be user-friendly
        loc = error.get("loc", [])
        field_name = "body"
        if len(loc) > 1:
            field_name = ".".join(str(x) for x in loc[1:])
        elif len(loc) == 1:
            field_name = str(loc[0])
            
        errors_list.append(
            ErrorDetail(field=field_name, message=error.get("msg", "Invalid value"))
        )
        
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content=StandardErrorResponse(
            success=False,
            message="A validation error occurred.",
            errors=errors_list
        ).model_dump()
    )

# Reusable query param helper schemas
class PaginationParams(BaseModel):
    page: int = Field(default=1, ge=1, description="Page number (1-indexed)")
    limit: int = Field(default=20, ge=1, le=100, description="Items per page (max 100)")

    @property
    def offset(self) -> int:
        return (self.page - 1) * self.limit

class SortingParams(BaseModel):
    sort_by: Optional[str] = Field(default=None, description="Field name to sort by")
    sort_order: str = Field(default="asc", description="Sort order: 'asc' or 'desc'")

    @field_validator("sort_order")
    @classmethod
    def validate_sort_order(cls, v: str) -> str:
        if v.lower() not in ("asc", "desc"):
            raise ValueError("sort_order must be 'asc' or 'desc'")
        return v.lower()

class FilteringParams(BaseModel):
    search: Optional[str] = Field(default=None, description="Dynamic dynamic search query")
    filter_by: Optional[str] = Field(default=None, description="Comma-separated field:value filter string (e.g. status:active,category:parts)")

    @property
    def filter_dict(self) -> Dict[str, str]:
        """Parses the comma-separated key:value filter_by parameter into a Python dictionary."""
        if not self.filter_by:
            return {}
        result = {}
        for part in self.filter_by.split(","):
            if ":" in part:
                k, v = part.split(":", 1)
                result[k.strip()] = v.strip()
        return result
