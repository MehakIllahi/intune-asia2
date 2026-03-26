'use client'

import { useState } from 'react'
import AdminPanel from '@/components/AdminPanel'
import Link from 'next/link'

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [lockState, setLockState] = useState<'locked' | 'unlocking' | 'unlocked' | 'wrong'>('locked')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    setTimeout(() => {
      if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
        setLockState('unlocking')
        setTimeout(() => {
          setLockState('unlocked')
          setTimeout(() => setAuthed(true), 600)
        }, 600)
      } else {
        setLockState('wrong')
        setError('Incorrect password')
        setTimeout(() => setLockState('locked'), 800)
      }
      setLoading(false)
    }, 400)
  }

  if (!authed) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Instrument Sans', sans-serif",
      }}>
        <style>{`
          @keyframes shake {
            0%,100%{transform:translateX(0)}
            15%{transform:translateX(-6px) rotate(-3deg)}
            30%{transform:translateX(6px) rotate(3deg)}
            45%{transform:translateX(-5px) rotate(-2deg)}
            60%{transform:translateX(5px) rotate(2deg)}
            75%{transform:translateX(-3px)}
            90%{transform:translateX(3px)}
          }
          @keyframes unlockShackle {
            0%{transform:translateY(0) rotate(0deg)}
            40%{transform:translateY(-5px) rotate(-15deg)}
            100%{transform:translateY(-5px) rotate(-15deg)}
          }
          @keyframes fadeUp {
            from{opacity:0;transform:translateY(14px)}
            to{opacity:1;transform:translateY(0)}
          }
          @keyframes pulse {
            0%,100%{box-shadow:0 0 0 0 rgba(15,108,189,0.25)}
            50%{box-shadow:0 0 0 10px rgba(15,108,189,0)}
          }
          .admin-card { animation: fadeUp 0.4s ease both; }
          .lock-wrong { animation: shake 0.6s ease; }
          .lock-unlocking { animation: unlockShackle 0.5s ease forwards; }
          .lock-unlocked { animation: unlockShackle 0.5s ease forwards; }
          .lock-wrap-unlocking, .lock-wrap-unlocked {
            background: #f0fdf4 !important;
            border-color: #86efac !important;
            animation: pulse 0.6s ease;
          }
          .lock-wrap-wrong {
            background: #fef2f2 !important;
            border-color: #fca5a5 !important;
          }
          [data-theme="dark"] .lock-wrap-unlocking,
          [data-theme="dark"] .lock-wrap-unlocked {
            background: #052e16 !important;
            border-color: #166534 !important;
          }
          [data-theme="dark"] .lock-wrap-wrong {
            background: #2d0a0a !important;
            border-color: #7f1d1d !important;
          }
          .admin-input:focus {
            border-color: var(--accent) !important;
            box-shadow: 0 0 0 3px var(--accent-subtle) !important;
          }
          .back-link:hover { color: var(--text-primary) !important; }
        `}</style>

        <div className="admin-card" style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '16px',
          padding: '44px 40px 40px',
          width: '100%',
          maxWidth: '380px',
          boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
        }}>

          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
            <div style={{
              width: '30px', height: '30px',
              background: 'var(--accent)', borderRadius: '7px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6L12 2z" fill="rgba(255,255,255,0.15)"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--text-primary)', letterSpacing: '-0.2px' }}>Intune Asia</div>
              <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Admin Panel</div>
            </div>
          </div>

          {/* Animated Lock */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
            <div
              className={`lock-wrap-${lockState}`}
              style={{
                width: '72px', height: '72px',
                background: 'var(--accent-light)',
                border: '1px solid var(--accent-subtle)',
                borderRadius: '18px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.3s, border-color 0.3s',
              }}
            >
              <div className={`lock-${lockState}`}>
                <svg
                  width="32" height="32"
                  viewBox="0 0 24 24" fill="none"
                  stroke={
                    lockState === 'wrong' ? '#dc2626' :
                    (lockState === 'unlocking' || lockState === 'unlocked') ? '#16a34a' :
                    'var(--accent)'
                  }
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                >
                  {/* Lock body — always visible */}
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>

                  {/* Shackle — closed when locked/wrong, open when unlocking/unlocked */}
                  {(lockState === 'locked' || lockState === 'wrong') ? (
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  ) : (
                    <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
                  )}

                  {/* Keyhole dot when unlocked */}
                  {(lockState === 'unlocked') && (
                    <circle cx="12" cy="16" r="1.5" fill="#16a34a" stroke="none"/>
                  )}
                </svg>
              </div>
            </div>
          </div>

          <h1 style={{
            fontSize: '20px', fontWeight: 600,
            color: 'var(--text-primary)', letterSpacing: '-0.4px',
            marginBottom: '6px', textAlign: 'center',
          }}>
            {lockState === 'unlocked' || lockState === 'unlocking' ? 'Welcome back!' : 'Sign in'}
          </h1>
          <p style={{
            fontSize: '13.5px', color: 'var(--text-secondary)',
            marginBottom: '28px', textAlign: 'center', lineHeight: '1.5',
          }}>
            {lockState === 'unlocked' ? 'Opening admin panel...' :
             lockState === 'unlocking' ? 'Unlocking...' :
             'Enter your admin password to continue.'}
          </p>

          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError('') }}
              autoFocus
              className="admin-input"
              style={{
                width: '100%',
                padding: '10px 14px',
                background: 'var(--bg)',
                border: `1px solid ${error ? '#fca5a5' : 'var(--border-strong)'}`,
                borderRadius: '8px',
                color: 'var(--text-primary)',
                fontSize: '14px',
                fontFamily: 'inherit',
                outline: 'none',
                marginBottom: '8px',
                boxSizing: 'border-box' as const,
                transition: 'border-color 0.15s, box-shadow 0.15s',
              }}
            />

            {error && (
              <p style={{
                color: '#dc2626', fontSize: '12.5px',
                margin: '0 0 10px',
                display: 'flex', alignItems: 'center', gap: '5px',
              }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || lockState === 'unlocking' || lockState === 'unlocked'}
              className="btn"
              style={{
                marginTop: '8px',
                opacity: (loading || lockState === 'unlocking' || lockState === 'unlocked') ? 0.7 : 1,
                cursor: (loading || lockState === 'unlocking' || lockState === 'unlocked') ? 'not-allowed' : 'pointer',
                borderRadius: '8px',
                fontSize: '14px',
                padding: '10px',
                transition: 'all 0.15s',
              }}
            >
              {loading ? 'Checking...' :
               lockState === 'unlocking' ? '🔓 Unlocking...' :
               lockState === 'unlocked' ? '✓ Opening...' :
               'Sign in →'}
            </button>
          </form>
        </div>

        <Link href="/" className="back-link" style={{
          marginTop: '20px', fontSize: '13px',
          color: 'var(--text-muted)', textDecoration: 'none',
          display: 'flex', alignItems: 'center', gap: '5px',
          transition: 'color 0.15s',
        }}>
          ← Back to site
        </Link>
      </div>
    )
  }

  return <AdminPanel />
}
