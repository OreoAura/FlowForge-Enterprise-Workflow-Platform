from app.database import supabase


def log_action(user_id: str | None, action: str, resource_id: str | None = None, details: str | None = None):
    supabase.table("audit_logs").insert({
        "user_id": user_id,
        "action": action,
        "resource_id": resource_id,
        "details": details,
    }).execute()
