import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>
          Governance-First <span>AI Orchestration</span> for Healthcare
        </h1>
        <p>
          Nurse-led, safety-by-default. We build governed, auditable AI workflows
          so capability can scale without leaving judgment, ethics, and
          accountability behind.
        </p>
        <div className="hero-actions">
          <Link to="/framework" className="btn btn-primary">
            Explore NAIO Framework
          </Link>
          <Link to="/incidents" className="btn btn-outline">
            Report an Incident
          </Link>
        </div>
      </section>

      <section className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon">N</div>
          <h3>Nurse Intelligence Network</h3>
          <p>
            Community and education for nurse-led AI governance and operational
            excellence. Empowering frontline clinicians to lead AI adoption safely.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">F</div>
          <h3>Florence-X Runtime</h3>
          <p>
            A governance-first orchestration runtime &mdash; the conductor &amp;
            instruments model &mdash; for AI systems in regulated environments.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">C</div>
          <h3>CAIRLN Incident Reporting</h3>
          <p>
            Clinical AI Incident Reporting &amp; Learning Network. De-identified,
            just-culture learning from real-world AI deployment in healthcare.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">E</div>
          <h3>EDENA Ethics Engine</h3>
          <p>
            Ethical Decision Engine &mdash; ethics as operational infrastructure
            under pressure. Not a checklist, but a decision substrate.
          </p>
        </div>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <div className="section-header">
          <h2>Operating Principles</h2>
          <p>Non-negotiable foundations for every system we build</p>
        </div>
        <div className="principles-grid">
          {[
            { title: 'Human judgment is the safety mechanism', desc: 'AI can propose, draft, summarize, and simulate \u2014 humans authorize.' },
            { title: 'Procedures over prompts', desc: 'Repeatable workflows beat clever instructions every time.' },
            { title: 'Memory beats models', desc: 'Institutional learning outlasts any vendor or tool.' },
            { title: 'Governance is the substrate', desc: 'Auditability, permissions, and evidence are built-in \u2014 not bolted on.' },
            { title: 'Replace agents, not governance', desc: 'Instruments are swappable; the control plane is durable.' },
            { title: 'Consent + least privilege', desc: 'Data access is explicit, scoped, and logged.' },
          ].map((p, i) => (
            <div key={i} className="principle-card">
              <div className="principle-number">{i + 1}</div>
              <div>
                <strong>{p.title}</strong>
                <p style={{ color: 'var(--slate-500)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
