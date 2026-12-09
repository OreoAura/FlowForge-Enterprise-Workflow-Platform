from enum import Enum
from datetime import datetime
from uuid import UUID
from pydantic import BaseModel


class ApprovalAction(str, Enum):
    APPROVED = "approved"
    REJECTED = "rejected"


class Approval(BaseModel):
    id: UUID
    request_id: UUID
    approver_id: UUID
    action: ApprovalAction
    comment: str | None = None
    created_at: datetime

    class Config:
        from_attributes = True
