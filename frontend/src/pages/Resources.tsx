import { useEffect, useState } from 'react'

interface Resource {
  id: number
  title: string
  description: string
  category: string
  url: string | null
  created_at: string
}

export default function Resources() {
  const [resources, setResources] = useState<Resource[]>([])
  const [filterCategory, setFilterCategory] = useState('')

  useEffect(() => {
    const params = filterCategory ? `?category=${filterCategory}` : ''
    fetch(`/api/resources${params}`)
      .then(r => r.json())
      .then(setResources)
      .catch(console.error)
  }, [filterCategory])

  return (
    <>
      <div className="section-header">
        <h2>Resources &amp; Templates</h2>
        <p>Governance artifacts, frameworks, and guides for nurse-led AI deployment</p>
      </div>

      <div className="filter-bar">
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="framework">Frameworks</option>
          <option value="template">Templates</option>
          <option value="architecture">Architecture</option>
          <option value="guide">Guides</option>
        </select>
      </div>

      <div className="card-grid">
        {resources.map(r => (
          <div key={r.id} className="card">
            <div style={{ marginBottom: '0.75rem' }}>
              <span className={`badge badge-${r.category}`}>{r.category}</span>
            </div>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
          </div>
        ))}
      </div>

      {resources.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', marginTop: '1.5rem' }}>
          <p style={{ color: 'var(--slate-500)' }}>No resources found for this category.</p>
        </div>
      )}
    </>
  )
}
