from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
from enum import Enum


class Severity(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"
    critical = "critical"


class IncidentStatus(str, Enum):
    open = "open"
    under_review = "under_review"
    resolved = "resolved"
    closed = "closed"


class IncidentCreate(BaseModel):
    title: str
    severity: Severity
    category: str
    description: str
    contributing_factors: Optional[str] = None
    lessons_learned: Optional[str] = None
    reported_by: str


class IncidentResponse(BaseModel):
    id: int
    title: str
    severity: str
    category: str
    description: str
    contributing_factors: Optional[str]
    lessons_learned: Optional[str]
    reported_by: str
    status: str
    created_at: str
    updated_at: str


class ContactCreate(BaseModel):
    name: str
    email: str
    organization: Optional[str] = None
    subject: str
    message: str


class ContactResponse(BaseModel):
    id: int
    name: str
    email: str
    organization: Optional[str]
    subject: str
    message: str
    created_at: str


class ResourceResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    url: Optional[str]
    created_at: str
