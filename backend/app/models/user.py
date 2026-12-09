from enum import Enum
from datetime import datetime
from uuid import UUID
from pydantic import BaseModel


class Role(str, Enum):
    EMPLOYEE = "employee"
    MANAGER = "manager"
    ADMIN = "admin"


class User(BaseModel):
    id: UUID
    email: str
    role: Role
    created_at: datetime

    class Config:
        from_attributes = True


class UserInDB(User):
    password_hash: str
