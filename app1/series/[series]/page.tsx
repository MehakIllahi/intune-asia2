export const dynamic = 'force-dynamic'

import Link from 'next/link'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import PostCard from '@/components/PostCard'
import Newsletter from '@/components/Newsletter'
import { getAllPosts, getTagCounts } from '@/lib/posts'

const SERIES: Record<string, { title: string; description: string; tags: string[] }> = {
  'intune-deep-dives': {
    title: 'Intune Deep Dives',
    description: 'Long-form architectural breakdowns of Microsoft Intune — enrollment flows, policy engines, conflict resolution, and everything the docs gloss over.',
    tags: ['Intune'],
  },
  'graph-api-playbook': {
    title: 'Graph API Playbook',
    description: 'Practical Microsoft Graph API scripts and patterns for endpoint management — queries, automation, reporting, and bulk operations.',
    tags: ['Graph API'],
  },
  'rca-teardowns': {
    title: 'RCA Teardowns',
    description: 'Root cause analysis walkthroughs of real escalation cases. Full diagnostic trees, what we ruled out, and the actual fix.',
    tags: ['Intune', 'Entra ID', 'Windows', 'Azure'],
  },
  'weekly-troubleshoot': {
    title: 'Weekly Troubleshoot',
    description: 'One troubleshooting case every week — error codes, policy conflicts, enrollment failures, and identity issues from the field.',
    tags: ['Intune', 'Entra ID', 'Windows'],
  },
}

export default async function SeriesPage({ params }: { params: Promise<{ series: string }> }) {
  const { series } = await params
  const seriesData = SERIES[series]
  const allPosts = getAllPosts()
  const tagCounts = getTagCounts()

  if (!seriesData) {
    return (
      <>
        <Header />
        <div style={{ paddingTop: 'var(--header-h)', maxWidth: '600px', margin: '80px auto', textAlign: 'center', color: 'var(--text-muted)' }}>
          <h2 style={{ fontFamily: 'Literata, Georgia, serif', marginBottom: '12px' }}>Series not found</h2>
          <Link href="/" style={{ color: 'var(--accent)' }}>← Back to all posts</Link>
        </div>
      </>
    )
  }

  const filtered = allPosts.filter(p =>
    p.tags.some(t => seriesData.tags.includes(t))
  )

  return (
    <>
      <Header />
      <div className="layout">
        <Sidebar postCounts={tagCounts} totalPosts={allPosts.length} />
        <main>
          <div className="hero">
            <div style={{ display: 'inline-flex', alignItems: 'center', fontSize: '12px', fontWeight: 500, color: 'var(--accent)', background: 'var(--accent-light)', border: '1px solid var(--accent-subtle)', padding: '3px 10px', borderRadius: '20px', marginBottom: '16px' }}>
              Series
            </div>
            <h1>{seriesData.title}</h1>
            <p>{seriesData.description}</p>
          </div>
          {filtered.length > 0 ? (
            <>
              <div className="section-header">
                <div className="section-title">{filtered.length} Post{filtered.length !== 1 ? 's' : ''}</div>
              </div>
              <div className="post-grid">
                {filtered.map(post => <PostCard key={post.slug} post={post} />)}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '15px', marginBottom: '8px' }}>No posts in this series yet.</p>
              <p style={{ fontSize: '13px' }}>Posts tagged with <strong>{seriesData.tags.join(', ')}</strong> will appear here automatically.</p>
            </div>
          )}
        </main>
        <aside className="toc">
          <div className="toc-label">All Series</div>
          {Object.entries(SERIES).map(([slug, s]) => (
            <Link key={slug} href={`/series/${slug}`} className={`toc-link ${series === slug ? 'active' : ''}`}>{s.title}</Link>
          ))}
          <hr className="toc-divider" />
          <Newsletter />
        </aside>
      </div>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Intune Asia · Built for engineers, by engineers</p>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/furqaanmaqbool/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/furqaanamaqbool" target="_blank" rel="noopener noreferrer">GitHub</a>
          <Link href="/about">About</Link>
        </div>
      </footer>
    </>
  )
}
