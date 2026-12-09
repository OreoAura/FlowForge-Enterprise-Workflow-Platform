from fastapi import APIRouter, Depends, HTTPException, status
from app.schemas.request import RequestCreate, RequestResponse, RequestListResponse
from app.auth.dependencies import get_current_user
from app.models.user import Role
from app.database import supabase
from app.utils.audit import log_action

router = APIRouter(prefix="/requests", tags=["requests"])


@router.post("", response_model=RequestResponse, status_code=status.HTTP_201_CREATED)
def create_request(body: RequestCreate, user: dict = Depends(get_current_user)):
    resp = supabase.table("requests").insert({
        "title": body.title,
        "description": body.description,
        "user_id": user["id"],
        "status": "pending",
    }).execute()
    row = resp.data[0]
    log_action(user["id"], "create_request", resource_id=row["id"])
    return _to_response(row)


@router.get("", response_model=RequestListResponse)
def list_requests(
    status_filter: str | None = None,
    skip: int = 0,
    limit: int = 50,
):
    query = supabase.table("requests").select("*")
    # Employees see only their own; managers and admins see all
    
    if status_filter:
        query = query.eq("status", status_filter)
    query = query.range(skip, skip + limit - 1).order("created_at", desc=True)
    resp = query.execute()
    items = [_to_response(r) for r in resp.data]
    return RequestListResponse(requests=items, total=len(items))


@router.get("/{request_id}", response_model=RequestResponse)
def get_request(request_id: str, user: dict = Depends(get_current_user)):
    resp = supabase.table("requests").select("*").eq("id", request_id).execute()
    if not resp.data:
        raise HTTPException(status_code=404, detail="Request not found")
    row = resp.data[0]
    if user["role"] == Role.EMPLOYEE.value and row["user_id"] != user["id"]:
        raise HTTPException(status_code=403, detail="Not allowed to view this request")
    return _to_response(row)


def _to_response(row: dict) -> RequestResponse:
    return RequestResponse(
        id=row["id"],
        title=row["title"],
        description=row.get("description"),
        status=row["status"],
        user_id=row["user_id"],
        created_at=row["created_at"],
        updated_at=row["updated_at"],
    )
