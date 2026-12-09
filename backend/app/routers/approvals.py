from fastapi import APIRouter, Depends, HTTPException, status
from app.schemas.approval import ApprovalCreate, ApprovalResponse
from app.auth.dependencies import require_roles
from app.models.user import Role
from app.database import supabase
from app.utils.audit import log_action

router = APIRouter(prefix="/approvals", tags=["approvals"])


@router.put("", response_model=ApprovalResponse)
def approve_or_reject(
    body: ApprovalCreate,
    user: dict = Depends(require_roles(Role.MANAGER, Role.ADMIN)),
):
    if body.action not in ("approved", "rejected"):
        raise HTTPException(status_code=400, detail="action must be 'approved' or 'rejected'")

    req_resp = supabase.table("requests").select("*").eq("id", body.request_id).execute()
    if not req_resp.data:
        raise HTTPException(status_code=404, detail="Request not found")

    req = req_resp.data[0]
    if req["status"] != "pending":
        raise HTTPException(status_code=400, detail=f"Request already {req['status']}")

    supabase.table("requests").update({
        "status": body.action,
        "updated_at": "now()",
    }).eq("id", body.request_id).execute()

    ap_resp = supabase.table("approvals").insert({
        "request_id": body.request_id,
        "approver_id": user["id"],
        "action": body.action,
        "comment": body.comment,
    }).execute()
    row = ap_resp.data[0]

    log_action(
        user["id"],
        f"{body.action}_request",
        resource_id=body.request_id,
        details=body.comment,
    )
    return ApprovalResponse(
        id=row["id"],
        request_id=row["request_id"],
        approver_id=row["approver_id"],
        action=row["action"],
        comment=row.get("comment"),
        created_at=row["created_at"],
    )
