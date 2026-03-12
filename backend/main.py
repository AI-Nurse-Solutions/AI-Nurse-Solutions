from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from typing import Optional

from database import database, init_db
from models import (
    IncidentCreate,
    IncidentResponse,
    ContactCreate,
    ContactResponse,
    ResourceResponse,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    await database.connect()
    yield
    await database.disconnect()


app = FastAPI(
    title="AI Nurse Solutions API",
    description="Nurse Intelligence Network — Governance-first AI orchestration for healthcare",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Health ──────────────────────────────────────────────────────────────────

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "service": "AI Nurse Solutions API"}


# ── NAIO Framework ──────────────────────────────────────────────────────────

@app.get("/api/naio")
async def get_naio_framework():
    """Return the NAIO Framework phases and principles."""
    return {
        "name": "NAIO Framework",
        "tagline": "Navigate, Assess, Integrate, Orchestrate",
        "description": "A governance-first methodology for deploying AI with nursing-centered governance in high-stakes healthcare environments.",
        "phases": [
            {
                "id": "navigate",
                "name": "Navigate",
                "icon": "compass",
                "description": "Map the landscape — understand the clinical environment, stakeholders, existing workflows, and identify where AI can add value without introducing unacceptable risk.",
                "key_activities": [
                    "Stakeholder mapping and engagement",
                    "Clinical workflow analysis",
                    "Risk landscape assessment",
                    "Regulatory and compliance review",
                    "Define governance boundaries",
                ],
            },
            {
                "id": "assess",
                "name": "Assess",
                "icon": "clipboard-check",
                "description": "Evaluate readiness — score AI tools against safety, ethics, auditability, and operational criteria using structured rubrics before any deployment.",
                "key_activities": [
                    "AI tool capability evaluation",
                    "Safety case development",
                    "Ethical impact assessment",
                    "Data governance audit",
                    "Risk-tiered classification",
                ],
            },
            {
                "id": "integrate",
                "name": "Integrate",
                "icon": "puzzle-piece",
                "description": "Deploy with governance — embed AI into clinical workflows with human-in-the-loop controls, approval gates, and audit trails built in from day one.",
                "key_activities": [
                    "Workflow integration design",
                    "Human-in-the-loop controls setup",
                    "Approval gate implementation",
                    "Audit trail configuration",
                    "Staff training and onboarding",
                ],
            },
            {
                "id": "orchestrate",
                "name": "Orchestrate",
                "icon": "conductor",
                "description": "Operate and learn — continuously monitor, report incidents, capture institutional learning, and evolve governance as the system matures.",
                "key_activities": [
                    "Continuous monitoring and alerting",
                    "Incident reporting and learning loops",
                    "Performance metrics and KPIs",
                    "Governance artifact maintenance",
                    "Iterative improvement cycles",
                ],
            },
        ],
        "principles": [
            "Human judgment is the safety mechanism",
            "Procedures over prompts",
            "Memory beats models",
            "Governance is the substrate",
            "Replace agents, not governance",
            "Consent + least privilege",
        ],
    }


# ── Incidents (CAIRLN) ─────────────────────────────────────────────────────

@app.get("/api/incidents", response_model=list[IncidentResponse])
async def list_incidents(
    status: Optional[str] = None,
    severity: Optional[str] = None,
):
    query = "SELECT * FROM incidents"
    filters = []
    values = {}

    if status:
        filters.append("status = :status")
        values["status"] = status
    if severity:
        filters.append("severity = :severity")
        values["severity"] = severity

    if filters:
        query += " WHERE " + " AND ".join(filters)

    query += " ORDER BY created_at DESC"
    rows = await database.fetch_all(query=query, values=values)
    return [dict(r) for r in rows]


@app.post("/api/incidents", response_model=IncidentResponse, status_code=201)
async def create_incident(incident: IncidentCreate):
    query = """
        INSERT INTO incidents (title, severity, category, description,
                               contributing_factors, lessons_learned, reported_by)
        VALUES (:title, :severity, :category, :description,
                :contributing_factors, :lessons_learned, :reported_by)
    """
    last_id = await database.execute(
        query=query,
        values={
            "title": incident.title,
            "severity": incident.severity.value,
            "category": incident.category,
            "description": incident.description,
            "contributing_factors": incident.contributing_factors,
            "lessons_learned": incident.lessons_learned,
            "reported_by": incident.reported_by,
        },
    )
    row = await database.fetch_one(
        query="SELECT * FROM incidents WHERE id = :id", values={"id": last_id}
    )
    return dict(row)


@app.get("/api/incidents/{incident_id}", response_model=IncidentResponse)
async def get_incident(incident_id: int):
    row = await database.fetch_one(
        query="SELECT * FROM incidents WHERE id = :id", values={"id": incident_id}
    )
    if not row:
        raise HTTPException(status_code=404, detail="Incident not found")
    return dict(row)


# ── Resources ───────────────────────────────────────────────────────────────

@app.get("/api/resources", response_model=list[ResourceResponse])
async def list_resources(category: Optional[str] = None):
    if category:
        rows = await database.fetch_all(
            query="SELECT * FROM resources WHERE category = :category ORDER BY created_at DESC",
            values={"category": category},
        )
    else:
        rows = await database.fetch_all(
            query="SELECT * FROM resources ORDER BY created_at DESC"
        )
    return [dict(r) for r in rows]


# ── Contact ─────────────────────────────────────────────────────────────────

@app.post("/api/contact", response_model=ContactResponse, status_code=201)
async def submit_contact(contact: ContactCreate):
    query = """
        INSERT INTO contact_submissions (name, email, organization, subject, message)
        VALUES (:name, :email, :organization, :subject, :message)
    """
    last_id = await database.execute(
        query=query,
        values={
            "name": contact.name,
            "email": contact.email,
            "organization": contact.organization,
            "subject": contact.subject,
            "message": contact.message,
        },
    )
    row = await database.fetch_one(
        query="SELECT * FROM contact_submissions WHERE id = :id",
        values={"id": last_id},
    )
    return dict(row)


# ── Stats ───────────────────────────────────────────────────────────────────

@app.get("/api/stats")
async def get_stats():
    """Dashboard statistics."""
    incidents_total = await database.fetch_one("SELECT COUNT(*) as count FROM incidents")
    incidents_open = await database.fetch_one(
        "SELECT COUNT(*) as count FROM incidents WHERE status = 'open'"
    )
    incidents_resolved = await database.fetch_one(
        "SELECT COUNT(*) as count FROM incidents WHERE status = 'resolved'"
    )
    resources_total = await database.fetch_one("SELECT COUNT(*) as count FROM resources")

    return {
        "incidents": {
            "total": incidents_total["count"],
            "open": incidents_open["count"],
            "resolved": incidents_resolved["count"],
        },
        "resources": resources_total["count"],
    }
