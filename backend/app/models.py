from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from datetime import datetime
from .db import Base


class RequestItem(Base):
    __tablename__ = "requests"

    id = Column(Integer, primary_key=True, index=True)
    source = Column(String(50), default="email")
    sender = Column(String(200))
    subject = Column(String(300))
    body = Column(Text)

    status = Column(String(50), default="received")
    created_at = Column(DateTime, default=datetime.utcnow)

    ai_intent = Column(String(50))
    ai_department = Column(String(50))
    ai_confidence = Column(Integer)
    ai_engine = Column(String(50))
    priority = Column(String(20))

    assigned_to = Column(String(50))
    reply_draft = Column(Text)

    overridden = Column(Integer, default=0)
    override_reason = Column(Text, nullable=True)


class TaskItem(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    request_id = Column(Integer, ForeignKey("requests.id"))
    department = Column(String(50))
    title = Column(String(200))
    status = Column(String(30), default="pending")
    created_at = Column(DateTime, default=datetime.utcnow)


# ⭐ NEW TABLE — COMPANY EMAIL DIRECTORY
class DepartmentEmail(Base):
    __tablename__ = "department_emails"

    id = Column(Integer, primary_key=True, index=True)
    department = Column(String(50), unique=True)
    email = Column(String(200))
