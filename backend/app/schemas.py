from pydantic import BaseModel
from datetime import datetime


class IntakeCreate(BaseModel):
    source: str = "email"
    sender: str
    subject: str
    body: str


class RequestOut(BaseModel):
    id: int
    sender: str
    subject: str
    body: str
    status: str

    ai_intent: str | None
    ai_department: str | None
    ai_confidence: int | None
    ai_engine: str | None
    priority: str | None

    assigned_to: str | None
    reply_draft: str | None
    created_at: datetime

    class Config:
        from_attributes = True


class RequestUpdate(BaseModel):
    status: str | None = None
    assigned_to: str | None = None
    override_reason: str | None = None


class TaskOut(BaseModel):
    id: int
    request_id: int
    department: str
    title: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class TaskUpdate(BaseModel):
    status: str | None = None


# ⭐ SETTINGS SCHEMAS

class DepartmentEmailIn(BaseModel):
    department: str
    email: str


class DepartmentEmailOut(BaseModel):
    department: str
    email: str

    class Config:
        from_attributes = True
