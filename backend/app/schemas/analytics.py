from pydantic import BaseModel


class AnalyticsResponse(BaseModel):
    total_requests: int
    pending_requests: int
    approved_requests: int
    rejected_requests: int
    total_approvals: int
    requests_by_role: dict[str, int]
    approval_rate: float
