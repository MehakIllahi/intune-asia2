export const dynamic = 'force-dynamic'

import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getAllPosts } from '@/lib/posts'
import Header from '@/components/Header'
import Newsletter from '@/components/Newsletter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

async function markdownToHtml(markdown: string) {
  const result = await remark().use(remarkHtml, { sanitize: false }).process(markdown)
  return result.toString()
}

const tagClass = (tag: string) => {
  const map: Record<string, string> = {
    'Intune': 'intune', 'Entra ID': 'entra',
    'Windows': 'windows', 'Azure': 'azure', 'Graph API': 'graph'
  }
  return map[tag] || ''
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const contentHtml = await markdownToHtml(post.content)
  const allPosts = getAllPosts()
  const related = allPosts
    .filter(p => p.slug !== post.slug && p.tags.some(t => post.tags.includes(t)))
    .slice(0, 3)

  return (
    <>
      <Header />
      <div style={{ paddingTop: 'var(--header-h)', maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 240px', gap: '0' }}>
        <div className="post-container">
          <div className="post-header">
            <Link href="/" style={{ fontSize: '13px', color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px', marginBottom: '20px' }}>
              ← Back to all posts
            </Link>
            {post.errorCode && <div className="error-badge">{post.errorCode}</div>}
            <h1>{post.title}</h1>
            <div className="tags" style={{ marginBottom: '12px' }}>
              {post.tags.map(tag => (
                <Link key={tag} href={`/tag/${tag.toLowerCase().replace(' ', '-')}`} className={`tag ${tagClass(tag)}`}>{tag}</Link>
              ))}
            </div>
            <div className="post-meta">
              <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              <span className="sep">·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
          <div className="post-body" dangerouslySetInnerHTML={{ __html: contentHtml }} />
          {related.length > 0 && (
            <div style={{ marginTop: '60px', paddingTop: '40px', borderTop: '1px solid var(--border)' }}>
              <div className="section-title" style={{ marginBottom: '20px' }}>Related Posts</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {related.map(p => (
                  <Link key={p.slug} href={`/blog/${p.slug}`} style={{ textDecoration: 'none', color: 'inherit', padding: '14px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 600, fontFamily: 'Literata, Georgia, serif' }}>{p.title}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{p.readTime} · {new Date(p.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        <aside className="toc">
          <div className="toc-label">On this page</div>
          <a href="#" className="toc-link active">Introduction</a>
          <a href="#" className="toc-link">The Problem</a>
          <a href="#" className="toc-link">Diagnosis</a>
          <a href="#" className="toc-link">The Fix</a>
          <a href="#" className="toc-link">Verification</a>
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
