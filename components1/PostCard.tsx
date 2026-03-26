import Link from 'next/link'
import { PostMeta } from '@/lib/posts'

export default function PostCard({ post }: { post: PostMeta }) {
  const tagClass = (tag: string) => {
    const map: Record<string, string> = {
      'Intune': 'intune', 'Entra ID': 'entra',
      'Windows': 'windows', 'Azure': 'azure', 'Graph API': 'graph'
    }
    return map[tag] || ''
  }

  return (
    <Link href={`/blog/${post.slug}`} className="post-card">
      {post.errorCode && (
        <div className="error-badge">{post.errorCode}</div>
      )}
      <h3>{post.title}</h3>
      <p>{post.summary}</p>
      <div className="tags">
        {post.tags.map(tag => (
          <span key={tag} className={`tag ${tagClass(tag)}`}>{tag}</span>
        ))}
      </div>
      <div className="post-meta" style={{ marginTop: '12px' }}>
        <span className="read-time">{post.readTime}</span>
        <span className="sep">·</span>
        <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
      </div>
    </Link>
  )
}
