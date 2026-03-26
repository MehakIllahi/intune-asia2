export const dynamic = 'force-dynamic'

import Link from 'next/link'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import PostCard from '@/components/PostCard'
import Newsletter from '@/components/Newsletter'
import { getAllPosts, getTagCounts } from '@/lib/posts'

const TAG_DISPLAY: Record<string, string> = {
  'intune': 'Intune',
  'entra-id': 'Entra ID',
  'windows': 'Windows',
  'azure': 'Azure',
  'graph-api': 'Graph API',
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params
  const displayTag = TAG_DISPLAY[tag] || tag
  const allPosts = getAllPosts()
  const tagCounts = getTagCounts()
  const filtered = allPosts.filter(p =>
    p.tags.some(t => t.toLowerCase().replace(/ /g, '-') === tag)
  )

  return (
    <>
      <Header />
      <div className="layout">
        <Sidebar postCounts={tagCounts} totalPosts={allPosts.length} />
        <main>
          <div className="hero">
            <h1>{displayTag}</h1>
            <p>{filtered.length} post{filtered.length !== 1 ? 's' : ''} tagged with <strong>{displayTag}</strong></p>
          </div>
          {filtered.length > 0 ? (
            <div className="post-grid">
              {filtered.map(post => <PostCard key={post.slug} post={post} />)}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
              <p>No posts yet for this tag.</p>
            </div>
          )}
        </main>
        <aside className="toc">
          <div className="toc-label">All Topics</div>
          {Object.entries(TAG_DISPLAY).map(([slug, label]) => (
            <Link key={slug} href={`/tag/${slug}`} className={`toc-link ${tag === slug ? 'active' : ''}`}>{label}</Link>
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
