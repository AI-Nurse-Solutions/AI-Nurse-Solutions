import databases
import sqlite3
import os

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./data.db")

database = databases.Database(DATABASE_URL)


def init_db():
    """Initialize the SQLite database with required tables."""
    db_path = DATABASE_URL.replace("sqlite:///", "")
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS incidents (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            severity TEXT NOT NULL CHECK(severity IN ('low', 'medium', 'high', 'critical')),
            category TEXT NOT NULL,
            description TEXT NOT NULL,
            contributing_factors TEXT,
            lessons_learned TEXT,
            reported_by TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open', 'under_review', 'resolved', 'closed')),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS contact_submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            organization TEXT,
            subject TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS resources (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            category TEXT NOT NULL,
            url TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Seed resources if empty
    cursor.execute("SELECT COUNT(*) FROM resources")
    if cursor.fetchone()[0] == 0:
        seed_resources = [
            ("NAIO Framework Overview", "A comprehensive guide to the Navigate, Assess, Integrate, Orchestrate methodology for deploying AI with nursing-centered governance.", "framework", None),
            ("Governance Checklist Template", "Step-by-step checklist for evaluating AI tool readiness in clinical environments, covering safety, ethics, and accountability.", "template", None),
            ("Florence-X Architecture Guide", "Technical reference for the governance-first orchestration runtime — the conductor + instruments model for AI in regulated environments.", "architecture", None),
            ("Clinical AI Risk Assessment Rubric", "Structured rubric for tiered risk assessment of AI systems in healthcare, aligned with existing safety culture.", "template", None),
            ("CAIRLN Reporting Guide", "How to submit de-identified incident reports to the Clinical AI Incident Reporting & Learning Network.", "guide", None),
            ("EDENA Ethics Framework", "Documentation on the Ethical Decision Engine — embedding ethics as operational infrastructure under pressure.", "framework", None),
            ("Bedside AI Integration Patterns", "Practical patterns for integrating AI workflows at the point of care without disrupting the 30-second reality.", "guide", None),
            ("Audit Trail Design Patterns", "Reference patterns for building auditable, evidence-based AI systems that meet regulatory requirements.", "architecture", None),
        ]
        cursor.executemany(
            "INSERT INTO resources (title, description, category, url) VALUES (?, ?, ?, ?)",
            seed_resources,
        )

    conn.commit()
    conn.close()
