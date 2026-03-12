import { useState, FormEvent } from 'react'

export default function Contact() {
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    const fd = new FormData(e.currentTarget)
    const body = {
      name: fd.get('name') as string,
      email: fd.get('email') as string,
      organization: (fd.get('organization') as string) || null,
      subject: fd.get('subject') as string,
      message: fd.get('message') as string,
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error('Submit failed')
      setSuccess('Message sent successfully. We will get back to you soon.')
      e.currentTarget.reset()
    } catch {
      setError('Failed to send message. Please try again.')
    }
  }

  return (
    <>
      <div className="section-header">
        <h2>Get in Touch</h2>
        <p>
          Interested in collaboration, governance tooling, or nurse-led AI initiatives?
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
        <div>
          {success && <div className="alert alert-success">{success}</div>}
          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="card">
            <div className="form-row">
              <div className="form-group">
                <label>Name *</label>
                <input name="name" required placeholder="Your name" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input name="email" type="email" required placeholder="you@example.com" />
              </div>
            </div>
            <div className="form-group">
              <label>Organization</label>
              <input name="organization" placeholder="Hospital, university, or company" />
            </div>
            <div className="form-group">
              <label>Subject *</label>
              <input name="subject" required placeholder="What is this about?" />
            </div>
            <div className="form-group">
              <label>Message *</label>
              <textarea name="message" required placeholder="Tell us more..." />
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>

        <div>
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3>Connect</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.75rem' }}>
              <div>
                <strong>Website</strong>
                <p><a href="https://www.nurseintelligence.com" target="_blank" rel="noopener noreferrer">nurseintelligence.com</a></p>
              </div>
              <div>
                <strong>Email</strong>
                <p><a href="mailto:great.ai.nurses@gmail.com">great.ai.nurses@gmail.com</a></p>
              </div>
              <div>
                <strong>LinkedIn</strong>
                <p><a href="https://www.linkedin.com/in/robert-domondon/" target="_blank" rel="noopener noreferrer">Robert Domondon</a></p>
              </div>
              <div>
                <strong>YouTube</strong>
                <p><a href="https://www.youtube.com/@NurseIntelligence" target="_blank" rel="noopener noreferrer">@NurseIntelligence</a></p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3>Collaboration Areas</h3>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Open-source tooling for governed agentic systems</li>
              <li>Incident reporting pipelines and taxonomy design</li>
              <li>Clinician-friendly governance artifacts</li>
              <li>Healthcare AI safety research</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
