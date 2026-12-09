from fastapi import APIRouter, HTTPException, status
from app.schemas.user import LoginRequest, LoginResponse, CreateUserRequest, UserResponse
from app.auth.jwt_handler import hash_password, verify_password, create_access_token
from app.database import supabase
from app.utils.audit import log_action

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register(body: CreateUserRequest):
    existing = supabase.table("app_users").select("id").eq("email", body.email).execute()
    if existing.data:
        raise HTTPException(status_code=400, detail="Email already registered")

    valid_roles = {"employee", "manager", "admin"}
    if body.role not in valid_roles:
        raise HTTPException(status_code=400, detail=f"Invalid role. Must be one of: {valid_roles}")

    resp = supabase.table("app_users").insert({
        "email": body.email,
        "password_hash": hash_password(body.password),
        "role": body.role,
    }).execute()
    row = resp.data[0]
    return UserResponse(id=row["id"], email=row["email"], role=row["role"])


@router.post("/login", response_model=LoginResponse)
def login(body: LoginRequest):
    resp = supabase.table("app_users").select("*").eq("email", body.email).execute()
    if not resp.data:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    user = resp.data[0]
    if not verify_password(body.password, user["password_hash"]):
        log_action(user["id"], "login_failed", details=f"Failed login for {body.email}")
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": user["id"], "role": user["role"], "email": user["email"]})
    log_action(user["id"], "login")
    return LoginResponse(access_token=token, role=user["role"], email=user["email"])
