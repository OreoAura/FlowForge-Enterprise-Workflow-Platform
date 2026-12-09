from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth, requests, approvals, analytics

app = FastAPI(
    title="Request Approval API",
    description="FastAPI backend with JWT auth, role-based access, and request approval workflow.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(requests.router)
app.include_router(approvals.router)
app.include_router(analytics.router)


@app.get("/")
def root():
    return {"message": "Request Approval API is running", "docs": "/docs"}
