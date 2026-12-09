from enum import Enum
from datetime import datetime
from uuid import UUID
from pydantic import BaseModel


class RequestStatus(str, Enum):
    PENDING = "pending"
    APPROVED = "approved"
    REJECTED = "rejected"


class Request(BaseModel):
    id: UUID
    title: str
    description: str | None = None
    status: RequestStatus
    user_id: UUID
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
