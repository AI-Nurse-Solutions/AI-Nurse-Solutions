import { useEffect, useState } from 'react'

interface Phase {
  id: string
  name: string
  description: string
  key_activities: string[]
}

interface NaioData {
  name: string
  tagline: string
  description: string
  phases: Phase[]
  principles: string[]
}

export default function Framework() {
  const [data, setData] = useState<NaioData | null>(null)

  useEffect(() => {
    fetch('/api/naio')
      .then(r => r.json())
      .then(setData)
      .catch(console.error)
  }, [])

  if (!data) return <p>Loading framework...</p>

  return (
    <>
      <div className="section-header" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2>{data.name}</h2>
        <p style={{ fontSize: '1.25rem', color: 'var(--teal-700)', fontWeight: 600 }}>
          {data.tagline}
        </p>
        <p style={{ maxWidth: '700px', margin: '0.75rem auto 0' }}>{data.description}</p>
      </div>

      <div className="phases-grid">
        {data.phases.map((phase, i) => (
          <div key={phase.id} className="phase-card">
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--teal-600)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
              Phase {i + 1}
            </div>
            <h3>{phase.name}</h3>
            <p>{phase.description}</p>
            <ul>
              {phase.key_activities.map((a, j) => (
                <li key={j}>{a}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section style={{ marginTop: '3rem' }}>
        <div className="section-header">
          <h2>Core Principles</h2>
        </div>
        <div className="principles-grid">
          {data.principles.map((p, i) => (
            <div key={i} className="principle-card">
              <div className="principle-number">{i + 1}</div>
              <div><strong>{p}</strong></div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
