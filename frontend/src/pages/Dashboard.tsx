import { useEffect, useState } from 'react'

interface Stats {
  incidents: { total: number; open: number; resolved: number }
  resources: number
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => {
    fetch('/api/stats')
      .then(r => r.json())
      .then(setStats)
      .catch(console.error)
  }, [])

  if (!stats) return <p>Loading dashboard...</p>

  return (
    <>
      <div className="section-header">
        <h2>Governance Dashboard</h2>
        <p>Real-time overview of AI governance operations</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.incidents.total}</div>
          <div className="stat-label">Total Incidents</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.incidents.open}</div>
          <div className="stat-label">Open Incidents</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.incidents.resolved}</div>
          <div className="stat-label">Resolved</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.resources}</div>
          <div className="stat-label">Resources Available</div>
        </div>
      </div>

      <div className="card-grid">
        <div className="card">
          <h3>Governance Health</h3>
          <p style={{ marginBottom: '1rem' }}>
            Current system governance posture based on incident trends and resolution rates.
          </p>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            padding: '1rem', background: 'var(--green-100)', borderRadius: 'var(--radius)',
          }}>
            <span style={{ fontSize: '1.5rem' }}>&#x2713;</span>
            <div>
              <strong style={{ color: '#166534' }}>Operational</strong>
              <p style={{ fontSize: '0.8125rem', color: '#166534', margin: 0 }}>
                All governance controls are active and functioning within expected parameters.
              </p>
            </div>
          </div>
        </div>
        <div className="card">
          <h3>Quick Actions</h3>
          <p>Common governance operations</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
            <a href="/incidents" className="btn btn-outline" style={{ justifyContent: 'center' }}>
              View Incident Reports
            </a>
            <a href="/resources" className="btn btn-outline" style={{ justifyContent: 'center' }}>
              Browse Resources
            </a>
            <a href="/framework" className="btn btn-outline" style={{ justifyContent: 'center' }}>
              Review NAIO Framework
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
