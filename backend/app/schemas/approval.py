from pydantic import BaseModel


class ApprovalCreate(BaseModel):
    request_id: str
    action: str  # "approved" or "rejected"
    comment: str | None = None


class ApprovalResponse(BaseModel):
    id: str
    request_id: str
    approver_id: str
    action: str
    comment: str | None
    created_at: str
