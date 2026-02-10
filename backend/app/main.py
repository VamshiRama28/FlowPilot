from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import func

from .db import SessionLocal, engine, Base
from .models import RequestItem, TaskItem, DepartmentEmail
from .schemas import (
    IntakeCreate, RequestOut, RequestUpdate,
    TaskOut, TaskUpdate,
    DepartmentEmailIn, DepartmentEmailOut
)
from .ai.hybrid_engine import analyze_message
from .rules import decide

Base.metadata.create_all(bind=engine)

app = FastAPI(title="FlowPilot Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def root():
    return {"status": "FlowPilot backend running"}


# ---------- PRIORITY ----------
def get_priority(dept: str, confidence: int):
    if dept in ["Security", "Finance", "Legal"]:
        return "high"
    if confidence < 60:
        return "high"
    if confidence < 75:
        return "medium"
    return "low"


# ---------- INTAKE ----------
@app.post("/intake", response_model=RequestOut)
def intake(payload: IntakeCreate, db: Session = Depends(get_db)):
    full_text = f"{payload.subject} {payload.body}"
    ai = analyze_message(full_text)
    decision = decide(ai)
    priority = get_priority(ai["department"], ai["confidence"])

    req = RequestItem(
        source=payload.source,
        sender=payload.sender,
        subject=payload.subject,
        body=payload.body,
        ai_intent=ai["intent"],
        ai_department=ai["department"],
        ai_confidence=ai["confidence"],
        ai_engine=ai["engine"],
        priority=priority,
        assigned_to=decision["assigned_to"],
        status=decision["status"],
        reply_draft=decision["reply"],
    )

    db.add(req)
    db.commit()
    db.refresh(req)

    task = TaskItem(
        request_id=req.id,
        department=req.assigned_to,
        title=req.subject,
        status="pending",
    )
    db.add(task)
    db.commit()

    return req


# ---------- AUTOMATION PAYLOAD ----------
@app.get("/automation/outbox/{id}")
def automation_payload(id: int, db: Session = Depends(get_db)):
    item = db.query(RequestItem).filter(RequestItem.id == id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Not found")

    return {
    "request_id": item.id,
    "sender": item.sender,
    "subject": item.subject,
    "body": item.body,          # ⭐ ADD THIS LINE
    "department": item.assigned_to,
    "priority": item.priority,
    "reply": item.reply_draft,
}


# ⭐ NEW — SAVE SETTINGS (FROM UI)
@app.put("/settings/departments")
def save_departments(payload: list[DepartmentEmailIn], db: Session = Depends(get_db)):
    db.query(DepartmentEmail).delete()
    for item in payload:
        db.add(DepartmentEmail(department=item.department, email=item.email))
    db.commit()
    return {"message": "Department emails saved"}


# ⭐ NEW — GET SETTINGS (FOR UI)
@app.get("/settings/departments", response_model=list[DepartmentEmailOut])
def get_departments(db: Session = Depends(get_db)):
    return db.query(DepartmentEmail).all()


# ⭐ NEW — FOR n8n ROUTING 🔥
@app.get("/department-email/{dept}")
def get_department_email(dept: str, db: Session = Depends(get_db)):
    item = db.query(DepartmentEmail).filter(
        DepartmentEmail.department == dept
    ).first()

    if not item:
        raise HTTPException(status_code=404, detail="Department email not set")

    return {"email": item.email}


# ---------- REQUESTS ----------
@app.get("/requests", response_model=list[RequestOut])
def list_requests(db: Session = Depends(get_db)):
    return db.query(RequestItem).order_by(RequestItem.id.desc()).all()

@app.get("/requests/{id}", response_model=RequestOut)
def get_request(id: int, db: Session = Depends(get_db)):
    item = db.query(RequestItem).filter(RequestItem.id == id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    return item

@app.patch("/requests/{id}", response_model=RequestOut)
def update_request(id: int, payload: RequestUpdate, db: Session = Depends(get_db)):
    item = db.query(RequestItem).filter(RequestItem.id == id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Not found")

    if payload.status:
        item.status = payload.status
    if payload.assigned_to:
        item.assigned_to = payload.assigned_to
    if payload.override_reason:
        item.override_reason = payload.override_reason

    db.commit()
    db.refresh(item)
    return item


# ---------- TASKS ----------
@app.get("/tasks", response_model=list[TaskOut])
def list_tasks(db: Session = Depends(get_db)):
    return db.query(TaskItem).order_by(TaskItem.id.desc()).all()

@app.patch("/tasks/{id}", response_model=TaskOut)
def update_task(id: int, payload: TaskUpdate, db: Session = Depends(get_db)):
    task = db.query(TaskItem).filter(TaskItem.id == id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Not found")

    if payload.status:
        task.status = payload.status

    db.commit()
    db.refresh(task)
    return task
