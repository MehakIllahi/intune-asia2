import Link from 'next/link'
import Sidebar from '@/components/Sidebar'
import PostCard from '@/components/PostCard'
import Newsletter from '@/components/Newsletter'
import { getAllPosts, getTagCounts } from '@/lib/posts'
import Header from '@/components/Header'
import AdminEditor from '@/components/AdminEditor'

export default function HomePage() {
  const allPosts = getAllPosts()
  const tagCounts = getTagCounts()
  const featured = allPosts.find(p => p.featured) || allPosts[0]
  const rest = allPosts.filter(p => p.slug !== featured?.slug).slice(0, 6)

  const tagClass = (tag: string) => {
    const map: Record<string, string> = {
      'Intune': 'intune', 'Entra ID': 'entra',
      'Windows': 'windows', 'Azure': 'azure', 'Graph API': 'graph'
    }
    return map[tag] || ''
  }

  return (
    <>
      <Header />
      <div className="layout">
        <Sidebar postCounts={tagCounts} totalPosts={allPosts.length} />

        <main>
          {/* Hero */}
          <div className="hero">
            <h1>Real-World IT Fixes from the Escalation Desk</h1>
            <p>Step-by-step guides for Windows, Intune, SCCM, Azure, Entra ID, and enterprise device management — based on real escalation cases.

Learn faster with practical troubleshooting insights, expert tips, and detailed video tutorials designed for IT professionals.</p>
          </div>

          {/* Featured Post */}
          {featured && (
            <>
              <div className="section-header">
                <div className="section-title">Featured</div>
              </div>
              <Link href={`/blog/${featured.slug}`} className="featured-card">
                <div className="featured-content">
                  <div className="featured-badge">⭐ Featured Post</div>
                  <h2>{featured.title}</h2>
                  <p>{featured.summary}</p>
                  <div className="tags">
                    {featured.tags.map(tag => (
                      <span key={tag} className={`tag ${tagClass(tag)}`}>{tag}</span>
                    ))}
                  </div>
                  <div className="post-meta" style={{ marginTop: '16px' }}>
                    <span>{new Date(featured.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span className="sep">·</span>
                    <span>{featured.readTime}</span>
                  </div>
                </div>
                <div className="featured-visual">
                  <div className="visual-code">
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>1</span><span style={{ color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}># Check SCP in registry</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>2</span><span style={{ color: '#93c5fd' }}>$scp</span><span> = </span><span style={{ color: '#6ee7b7' }}>Get-ItemProperty</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>3</span><span style={{ color: '#fde68a' }}>  &quot;HKLM:\SOFTWARE\...&quot;</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>4</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>5</span><span style={{ color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}># Validate MDM authority</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>6</span><span style={{ color: '#6ee7b7' }}>dsregcmd</span><span> /status</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>7</span><span style={{ color: '#93c5fd' }}>| Select-String</span><span style={{ color: '#fde68a' }}> &quot;MDM&quot;</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>8</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>9</span><span style={{ color: 'rgba(255,255,255,0.4)', fontStyle: 'italic' }}># Graph: check enrollment</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>10</span><span style={{ color: '#6ee7b7' }}>GET</span><span> /deviceManagement</span></div>
                    <div style={{ display: 'flex', gap: '12px' }}><span style={{ color: 'rgba(255,255,255,0.3)' }}>11</span><span style={{ color: '#fde68a' }}>  /managedDevices</span></div>
                  </div>
                </div>
              </Link>
            </>
          )}

          {/* Post Grid */}
          {rest.length > 0 && (
            <>
              <div className="section-header">
                <div className="section-title">Latest Posts</div>
                <Link href="/blog" className="view-all">View all →</Link>
              </div>
              <div className="post-grid">
                {rest.map(post => <PostCard key={post.slug} post={post} />)}
              </div>
            </>
          )}

          {allPosts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '15px' }}>No posts yet — add your first <code>.md</code> file to the <code>/posts</code> folder!</p>
            </div>
          )}
        </main>

        {/* Right TOC */}
        <aside className="toc">
          <div className="toc-label">Explore</div>
          <Link href="/" className="toc-link active">All Posts</Link>
          <Link href="/tag/intune" className="toc-link">Intune</Link>
          <Link href="/tag/graph-api" className="toc-link">Graph API Series</Link>
          <Link href="/tag/entra-id" className="toc-link">Entra ID</Link>
          <hr className="toc-divider" />
          <Newsletter />
        </aside>
      </div>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Intune Asia · Built for engineers, by engineers</p>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/furqaanmaqbool/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/furqaanamaqbool" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="/rss" target="_blank" rel="noopener noreferrer">RSS</a>
          <Link href="/about">About</Link>
           <a href="/admin" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
      
    </a>
        </div>
      </footer>
    </>
  )
}
