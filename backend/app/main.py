from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime
import os

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+psycopg://postgres:postgres@localhost:5432/completecare")
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(Integer, primary_key=True)
    name = Column(String(120), nullable=False)
    phone = Column(String(30), nullable=False)
    email = Column(String(120))
    service = Column(String(120))
    message = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

class Contact(Base):
    __tablename__ = "contacts"
    id = Column(Integer, primary_key=True)
    name = Column(String(120), nullable=False)
    email = Column(String(120))
    phone = Column(String(30))
    message = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Complete Care API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class ApptIn(BaseModel):
    name: str
    phone: str
    email: str | None = None
    service: str | None = None
    message: str | None = None

class ContactIn(BaseModel):
    name: str
    email: str | None = None
    phone: str | None = None
    message: str | None = None

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/appointments")
def create_appointment(data: ApptIn):
    db = SessionLocal()
    row = Appointment(**data.model_dump())
    db.add(row); db.commit(); db.refresh(row); db.close()
    return {"id": row.id}

@app.get("/appointments")
def list_appointments():
    db = SessionLocal()
    rows = db.query(Appointment).all()
    db.close()
    return rows

@app.post("/contacts")
def create_contact(data: ContactIn):
    db = SessionLocal()
    row = Contact(**data.model_dump())
    db.add(row); db.commit(); db.refresh(row); db.close()
    return {"id": row.id}
