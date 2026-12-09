from fastapi import APIRouter, Depends
from app.schemas.analytics import AnalyticsResponse
from app.auth.dependencies import require_roles
from app.models.user import Role
from app.database import supabase

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("", response_model=AnalyticsResponse)
def get_analytics():
    requests = supabase.table("requests").select("*").execute().data
    approvals = supabase.table("approvals").select("*").execute().data
    users = supabase.table("app_users").select("*").execute().data

    total = len(requests)
    pending = sum(1 for r in requests if r["status"] == "pending")
    approved = sum(1 for r in requests if r["status"] == "approved")
    rejected = sum(1 for r in requests if r["status"] == "rejected")

    user_role_map = {u["id"]: u["role"] for u in users}
    by_role: dict[str, int] = {}
    for r in requests:
        role = user_role_map.get(r["user_id"], "unknown")
        by_role[role] = by_role.get(role, 0) + 1

    decided = approved + rejected
    approval_rate = round(approved / decided * 100, 2) if decided > 0 else 0.0

    return AnalyticsResponse(
        total_requests=total,
        pending_requests=pending,
        approved_requests=approved,
        rejected_requests=rejected,
        total_approvals=len(approvals),
        requests_by_role=by_role,
        approval_rate=approval_rate,
    )
