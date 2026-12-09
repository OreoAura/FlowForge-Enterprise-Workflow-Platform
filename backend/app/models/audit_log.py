from datetime import datetime
from uuid import UUID
from pydantic import BaseModel


class AuditLog(BaseModel):
    id: UUID
    user_id: UUID | None = None
    action: str
    resource_id: UUID | None = None
    details: str | None = None
    created_at: datetime

    class Config:
        from_attributes = True
