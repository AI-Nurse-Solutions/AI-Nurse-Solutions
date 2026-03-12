import { useEffect, useState, FormEvent } from 'react'

interface Incident {
  id: number
  title: string
  severity: string
  category: string
  description: string
  contributing_factors: string | null
  lessons_learned: string | null
  reported_by: string
  status: string
  created_at: string
}

export default function Incidents() {
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [showForm, setShowForm] = useState(false)
  const [filterSeverity, setFilterSeverity] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const fetchIncidents = () => {
    const params = new URLSearchParams()
    if (filterSeverity) params.set('severity', filterSeverity)
    if (filterStatus) params.set('status', filterStatus)
    fetch(`/api/incidents?${params}`)
      .then(r => r.json())
      .then(setIncidents)
      .catch(() => setError('Failed to load incidents'))
  }

  useEffect(() => { fetchIncidents() }, [filterSeverity, filterStatus])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    const fd = new FormData(e.currentTarget)
    const body = {
      title: fd.get('title') as string,
      severity: fd.get('severity') as string,
      category: fd.get('category') as string,
      description: fd.get('description') as string,
      contributing_factors: fd.get('contributing_factors') as string || null,
      lessons_learned: fd.get('lessons_learned') as string || null,
      reported_by: fd.get('reported_by') as string,
    }
    try {
      const res = await fetch('/api/incidents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error('Submit failed')
      setSuccess('Incident reported successfully. Thank you for contributing to safer AI in healthcare.')
      setShowForm(false)
      fetchIncidents()
    } catch {
      setError('Failed to submit incident report. Please try again.')
    }
  }

  return (
    <>
      <div className="section-header">
        <h2>CAIRLN &mdash; Clinical AI Incident Reporting</h2>
        <p>De-identified, just-culture learning from real-world AI deployment in healthcare</p>
      </div>

      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="filter-bar">
          <select value={filterSeverity} onChange={e => setFilterSeverity(e.target.value)}>
            <option value="">All Severities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">All Statuses</option>
            <option value="open">Open</option>
            <option value="under_review">Under Review</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Report Incident'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>New Incident Report</h3>
          <form onSubmit={handleSubmit} className="form-layout">
            <div className="form-row">
              <div className="form-group">
                <label>Title *</label>
                <input name="title" required placeholder="Brief incident title" />
              </div>
              <div className="form-group">
                <label>Reported By *</label>
                <input name="reported_by" required placeholder="Your role (de-identified)" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Severity *</label>
                <select name="severity" required>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select name="category" required>
                  <option value="wrong_recommendation">Wrong Recommendation</option>
                  <option value="data_quality">Data Quality Issue</option>
                  <option value="workflow_disruption">Workflow Disruption</option>
                  <option value="access_control">Access Control Failure</option>
                  <option value="bias_detected">Bias Detected</option>
                  <option value="system_failure">System Failure</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea name="description" required placeholder="What happened? Include relevant context without identifying information." />
            </div>
            <div className="form-group">
              <label>Contributing Factors</label>
              <textarea name="contributing_factors" placeholder="What conditions or factors contributed to this incident?" style={{ minHeight: '80px' }} />
            </div>
            <div className="form-group">
              <label>Lessons Learned</label>
              <textarea name="lessons_learned" placeholder="What can we learn from this to prevent future occurrences?" style={{ minHeight: '80px' }} />
            </div>
            <button type="submit" className="btn btn-primary">Submit Report</button>
          </form>
        </div>
      )}

      {incidents.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--slate-500)' }}>
            No incidents reported yet. Be the first to contribute to safer AI in healthcare.
          </p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Severity</th>
                <th>Category</th>
                <th>Status</th>
                <th>Reported</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map(inc => (
                <tr key={inc.id}>
                  <td>#{inc.id}</td>
                  <td><strong>{inc.title}</strong></td>
                  <td><span className={`badge badge-${inc.severity}`}>{inc.severity}</span></td>
                  <td>{inc.category.replace(/_/g, ' ')}</td>
                  <td><span className={`badge badge-${inc.status}`}>{inc.status.replace(/_/g, ' ')}</span></td>
                  <td>{new Date(inc.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
