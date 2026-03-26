'use client'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Intune Asia. Real-world fixes from the escalation queue.</p>
      <div className="footer-links">
        <a href="/about">About</a>
        <a href="/rss" target="_blank">RSS</a>
        <a href="https://www.linkedin.com/in/furqaanmaqbool/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <Link
          href="/admin"
          title="Admin"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '12.5px',
            color: 'var(--text-muted)',
            textDecoration: 'none',
            transition: 'color 0.15s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          Admin
        </Link>
      </div>
    </footer>
  )
}
