from pydantic import BaseModel


class RequestCreate(BaseModel):
    title: str
    description: str | None = None


class RequestResponse(BaseModel):
    id: str
    title: str
    description: str | None
    status: str
    user_id: str
    created_at: str
    updated_at: str


class RequestListResponse(BaseModel):
    requests: list[RequestResponse]
    total: int
