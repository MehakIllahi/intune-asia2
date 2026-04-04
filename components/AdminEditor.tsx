'use client'
import { useState } from 'react'
import { useAdmin } from './AdminContext'

const TAGS = ['Intune', 'Entra ID', 'Windows', 'Azure', 'Graph API']

// These reflect your actual posts — in a real setup you'd fetch this from an API
// For now, admin sees this list and gets instructions to delete the file manually
const KNOWN_POSTS = [
  { slug: 'hybrid-aad-join-0x80180026', title: 'Why Hybrid AAD Join Breaks Silently', date: '2026-02-24', tags: ['Intune', 'Entra ID', 'Windows'] },
  { slug: 'graph-compliance-dashboard', title: 'Build a Real-Time Compliance Dashboard with Microsoft Graph', date: '2026-02-05', tags: ['Graph API', 'Intune'] },
]

const TEMPLATE = `## The Problem

Describe what the issue is and who it affects.

## Why It Happens

Explain the root cause.

## The Fix

\`\`\`powershell
# Your PowerShell or command here
\`\`\`

## Verification

How to confirm the fix worked.

## Summary

| Symptom | Cause | Fix |
|---------|-------|-----|
| ... | ... | ... |
`

export default function AdminEditor() {
  const { isAdmin, login, logout } = useAdmin()
  const [showLogin, setShowLogin] = useState(false)
  const [showEditor, setShowEditor] = useState(false)
  const [showManage, setShowManage] = useState(false)
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [deletedSlugs, setDeletedSlugs] = useState<string[]>([])

  // Post fields
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')
  const [content, setContent] = useState(TEMPLATE)
  const [tags, setTags] = useState<string[]>([])
  const [errorCode, setErrorCode] = useState('')
  const [readTime, setReadTime] = useState('8 min read')
  const [featured, setFeatured] = useState(false)
  const [copied, setCopied] = useState(false)

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  const today = new Date().toISOString().split('T')[0]

  const frontmatter = `---
title: "${title}"
date: "${today}"
summary: "${summary}"
tags: [${tags.map(t => `"${t}"`).join(', ')}]${errorCode ? `\nerrorCode: "${errorCode}"` : ''}
readTime: "${readTime}"
featured: ${featured}
---

${content}`

  const toggleTag = (tag: string) =>
    setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])

  const handleLogin = () => {
    if (login(password)) {
      setShowLogin(false); setPassword(''); setLoginError(false)
    } else { setLoginError(true) }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(frontmatter)
    setCopied(true); setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    if (!slug) return alert('Please enter a title first')
    const blob = new Blob([frontmatter], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = `${slug}.md`; a.click()
    URL.revokeObjectURL(url)
  }

  // ── LOGIN MODAL ──
  if (showLogin) return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: 'var(--surface)', borderRadius: '14px', width: '100%', maxWidth: '380px', padding: '32px', border: '1px solid var(--border)', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
          <div style={{ width: '32px', height: '32px', background: 'var(--accent)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6L12 2z" fill="rgba(255,255,255,0.15)"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '15px' }}>Admin Login</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Intune Asia</div>
          </div>
        </div>
        <label style={labelStyle}>Password</label>
        <input style={{ ...inputStyle, marginBottom: '8px', borderColor: loginError ? '#dc2626' : undefined }}
          type="password" placeholder="Enter admin password" value={password}
          onChange={e => { setPassword(e.target.value); setLoginError(false) }}
          onKeyDown={e => e.key === 'Enter' && handleLogin()} autoFocus
        />
        {loginError && <p style={{ fontSize: '12px', color: '#dc2626', marginBottom: '8px' }}>Incorrect password. Try again.</p>}
        <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
          <button onClick={() => { setShowLogin(false); setPassword(''); setLoginError(false) }} style={{ ...btnSecondary, flex: 1 }}>Cancel</button>
          <button onClick={handleLogin} style={{ ...btnPrimary, flex: 1 }}>Login →</button>
        </div>
      </div>
    </div>
  )

  // ── NOT LOGGED IN — tiny lock icon, barely visible ──
  if (!isAdmin) return (
    <button onClick={() => setShowLogin(true)} title="Admin login"
      style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 999, width: '32px', height: '32px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.12, transition: 'opacity 0.2s' }}
      onMouseEnter={e => (e.currentTarget.style.opacity = '0.5')}
      onMouseLeave={e => (e.currentTarget.style.opacity = '0.12')}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    </button>
  )

  // ── MANAGE POSTS MODAL ──
  const ManageModal = () => (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1001, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ background: 'var(--surface)', borderRadius: '14px', width: '100%', maxWidth: '560px', maxHeight: '80vh', display: 'flex', flexDirection: 'column', border: '1px solid var(--border)', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '28px', height: '28px', background: 'var(--accent)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </div>
            <span style={{ fontWeight: 600, fontSize: '15px' }}>Manage Posts</span>
            <span style={{ fontSize: '12px', color: 'var(--accent)', background: 'var(--accent-light)', padding: '2px 8px', borderRadius: '20px', fontWeight: 500 }}>● Admin</span>
          </div>
          <button onClick={() => { setShowManage(false); setDeleteConfirm(null) }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '20px' }}>×</button>
        </div>

        {/* Post list */}
        <div style={{ overflowY: 'auto', padding: '16px', flex: 1 }}>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '14px', padding: '10px 12px', background: 'var(--accent-light)', borderRadius: '8px', border: '1px solid var(--accent-subtle)', lineHeight: 1.6 }}>
            ℹ️ Mark posts for deletion here, then manually delete the <code style={{ fontSize: '11px' }}>.md</code> file from <code style={{ fontSize: '11px' }}>/posts</code> and run <code style={{ fontSize: '11px' }}>git push</code> to redeploy.
          </div>

          {deletedSlugs.length > 0 && (
            <div style={{ marginBottom: '12px', padding: '10px 12px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', fontSize: '12px', color: '#dc2626', lineHeight: 1.7 }}>
              <strong>Files to delete from /posts:</strong>
              {deletedSlugs.map(s => <div key={s} style={{ fontFamily: 'Geist Mono, monospace', fontSize: '11px', marginTop: '2px' }}>📄 {s}.md</div>)}
            </div>
          )}

          {KNOWN_POSTS.map(post => (
            <div key={post.slug} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px', borderRadius: '8px', border: `1px solid ${deletedSlugs.includes(post.slug) ? '#fecaca' : 'var(--border)'}`, marginBottom: '8px', background: deletedSlugs.includes(post.slug) ? '#fef2f2' : 'var(--bg)', transition: 'all 0.15s' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '13.5px', fontWeight: 600, color: deletedSlugs.includes(post.slug) ? '#dc2626' : 'var(--text-primary)', marginBottom: '3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textDecoration: deletedSlugs.includes(post.slug) ? 'line-through' : 'none' }}>
                  {post.title}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'Geist Mono, monospace' }}>
                  {post.slug}.md · {post.date} · {post.tags.join(', ')}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '6px', flexShrink: 0, marginLeft: '12px' }}>
                {deleteConfirm === post.slug ? (
                  <>
                    <button onClick={() => setDeleteConfirm(null)} style={{ ...btnSecondary, fontSize: '11px', padding: '5px 10px' }}>Cancel</button>
                    <button onClick={() => { setDeletedSlugs(p => [...p, post.slug]); setDeleteConfirm(null) }}
                      style={{ padding: '5px 10px', background: '#dc2626', color: 'white', border: 'none', borderRadius: '6px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                      Confirm
                    </button>
                  </>
                ) : deletedSlugs.includes(post.slug) ? (
                  <button onClick={() => setDeletedSlugs(p => p.filter(s => s !== post.slug))} style={{ ...btnSecondary, fontSize: '11px', padding: '5px 10px' }}>Undo</button>
                ) : (
                  <button onClick={() => setDeleteConfirm(post.slug)}
                    style={{ padding: '5px 12px', background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '6px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer hint */}
        <div style={{ padding: '14px 24px', borderTop: '1px solid var(--border)', flexShrink: 0, background: 'var(--surface)', fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center' }}>
          {deletedSlugs.length > 0 ? `${deletedSlugs.length} post(s) marked — remember to delete the .md files and git push` : 'No posts marked for deletion'}
        </div>
      </div>
    </div>
  )

  // ── LOGGED IN — Admin toolbar ──
  if (!showEditor) return (
    <>
      {showManage && <ManageModal />}
      <div style={{ position: 'fixed', bottom: '28px', right: '28px', zIndex: 999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
        <button onClick={() => logout()} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px', padding: '5px 10px', fontSize: '11px', color: 'var(--text-muted)', cursor: 'pointer', fontFamily: 'inherit' }}>
          Logout
        </button>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => setShowManage(true)}
            style={{ background: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border-strong)', borderRadius: '50px', padding: '12px 18px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '7px', fontFamily: 'inherit', transition: 'all 0.2s' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            Manage
          </button>
          <button onClick={() => setShowEditor(true)}
            style={{ background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '50px', padding: '12px 22px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 20px rgba(15,108,189,0.4)', fontFamily: 'inherit', transition: 'all 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
            New Post
          </button>
        </div>
      </div>
    </>
  )

  // ── NEW POST EDITOR MODAL ──
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ background: 'var(--surface)', borderRadius: '14px', width: '100%', maxWidth: '960px', height: '90vh', display: 'flex', flexDirection: 'column', border: '1px solid var(--border)', boxShadow: '0 20px 60px rgba(0,0,0,0.3)', overflow: 'hidden' }}>

        {/* Header */}
        <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '28px', height: '28px', background: 'var(--accent)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
            </div>
            <span style={{ fontWeight: 600, fontSize: '15px' }}>New Post</span>
            {slug && <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'Geist Mono, monospace', background: 'var(--tag-bg)', padding: '2px 8px', borderRadius: '4px' }}>{slug}.md</span>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', color: 'var(--accent)', background: 'var(--accent-light)', padding: '3px 10px', borderRadius: '20px', fontWeight: 500 }}>● Admin</span>
            <button onClick={() => setShowEditor(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '20px', lineHeight: 1, padding: '4px' }}>×</button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '320px 1fr', overflow: 'hidden' }}>
          {/* Left metadata */}
          <div style={{ borderRight: '1px solid var(--border)', padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div><label style={labelStyle}>Post Title *</label><input style={inputStyle} placeholder="e.g. Why Hybrid AAD Join Breaks" value={title} onChange={e => setTitle(e.target.value)} /></div>
            <div><label style={labelStyle}>Summary *</label><textarea style={{ ...inputStyle, height: '72px', resize: 'vertical' }} placeholder="One sentence description..." value={summary} onChange={e => setSummary(e.target.value)} /></div>
            <div>
              <label style={labelStyle}>Tags</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {TAGS.map(tag => (
                  <button key={tag} onClick={() => toggleTag(tag)} style={{ padding: '4px 10px', borderRadius: '4px', fontSize: '12px', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit', border: tags.includes(tag) ? '1px solid var(--accent)' : '1px solid var(--border)', background: tags.includes(tag) ? 'var(--accent-light)' : 'var(--tag-bg)', color: tags.includes(tag) ? 'var(--accent)' : 'var(--tag-text)', transition: 'all 0.15s' }}>{tag}</button>
                ))}
              </div>
            </div>
            <div><label style={labelStyle}>Error Code <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span></label><input style={inputStyle} placeholder="e.g. 0x80180026" value={errorCode} onChange={e => setErrorCode(e.target.value)} /></div>
            <div><label style={labelStyle}>Read Time</label><input style={inputStyle} value={readTime} onChange={e => setReadTime(e.target.value)} /></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input type="checkbox" id="featured" checked={featured} onChange={e => setFeatured(e.target.checked)} style={{ width: '16px', height: '16px', accentColor: 'var(--accent)', cursor: 'pointer' }} />
              <label htmlFor="featured" style={{ fontSize: '13px', fontWeight: 500, cursor: 'pointer' }}>Feature on homepage</label>
            </div>
            <div style={{ background: 'var(--accent-light)', border: '1px solid var(--accent-subtle)', borderRadius: '8px', padding: '12px', fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--accent)', display: 'block', marginBottom: '6px' }}>How to publish</strong>
              1. Write your post →<br/>2. Click <strong>Download .md</strong><br/>3. Move into <code style={{ fontSize: '11px' }}>/posts</code> folder<br/>4. <code style={{ fontSize: '11px' }}>git push</code> → auto-deploys ✓
            </div>
          </div>

          {/* Right editor */}
          <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', fontSize: '12px', color: 'var(--text-muted)', flexShrink: 0 }}>
              Markdown — use ## for headings, ```powershell for code blocks
            </div>
            <textarea style={{ flex: 1, border: 'none', outline: 'none', resize: 'none', padding: '20px 24px', fontSize: '13.5px', lineHeight: 1.8, fontFamily: 'Geist Mono, monospace', color: 'var(--text-primary)', background: 'var(--bg)' }}
              value={content} onChange={e => setContent(e.target.value)} spellCheck={false} />
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: '14px 24px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end', gap: '10px', flexShrink: 0, background: 'var(--surface)' }}>
          <button onClick={() => setShowEditor(false)} style={btnSecondary}>Cancel</button>
          <button onClick={handleCopy} style={btnSecondary}>{copied ? '✓ Copied!' : 'Copy Markdown'}</button>
          <button onClick={handleDownload} style={btnPrimary}>⬇ Download .md</button>
        </div>
      </div>
    </div>
  )
}

const labelStyle: React.CSSProperties = { display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }
const inputStyle: React.CSSProperties = { width: '100%', padding: '8px 10px', border: '1px solid var(--border-strong)', borderRadius: '6px', fontSize: '13px', fontFamily: 'inherit', color: 'var(--text-primary)', background: 'var(--bg)', outline: 'none' }
const btnPrimary: React.CSSProperties = { padding: '8px 20px', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '7px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }
const btnSecondary: React.CSSProperties = { padding: '8px 16px', background: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border-strong)', borderRadius: '7px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }
