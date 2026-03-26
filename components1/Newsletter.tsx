'use client'
import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (email) setSubmitted(true)
  }

  return (
    <div className="newsletter-box">
      <h4>Weekly post in your inbox</h4>
      <p>One deep-dive every week. No noise, no marketing.</p>
      {submitted ? (
        <p style={{ color: '#15803d', fontSize: '13px', fontWeight: 500 }}>
          ✓ You&apos;re subscribed!
        </p>
      ) : (
        <>
          <input
            className="newsletter-input"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
          <button className="btn" onClick={handleSubmit}>Subscribe →</button>
        </>
      )}
    </div>
  )
}
