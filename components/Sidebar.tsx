'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const topics = [
  { label: 'All Posts', href: '/', count: null },
  { label: 'Intune', href: '/tag/intune', count: null },
  { label: 'Entra ID', href: '/tag/entra-id', count: null },
  { label: 'Windows', href: '/tag/windows', count: null },
  { label: 'Azure', href: '/tag/azure', count: null },
  { label: 'Graph API', href: '/tag/graph-api', count: null },
]

const series = [
  { label: 'Intune Deep Dives', href: '/series/intune-deep-dives' },
  { label: 'Graph API Playbook', href: '/series/graph-api-playbook' },
  { label: 'RCA Teardowns', href: '/series/rca-teardowns' },
  { label: 'Weekly Troubleshoot', href: '/series/weekly-troubleshoot' },
]

interface SidebarProps {
  postCounts?: Record<string, number>
  totalPosts?: number
}

export default function Sidebar({ postCounts = {}, totalPosts = 0 }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <div className="sidebar-label">Topics</div>
        {topics.map(topic => {
          const count = topic.label === 'All Posts'
            ? totalPosts
            : postCounts[topic.label] || 0
          return (
            <Link
              key={topic.href}
              href={topic.href}
              className={`sidebar-link ${pathname === topic.href ? 'active' : ''}`}
            >
              <span className="dot"></span>
              {topic.label}
              {count > 0 && <span className="post-count">{count}</span>}
            </Link>
          )
        })}
      </div>

      <div className="sidebar-section">
        <div className="sidebar-label">Series</div>
        {series.map(s => (
          <Link
            key={s.href}
            href={s.href}
            className={`sidebar-link ${pathname === s.href ? 'active' : ''}`}
          >
            <span className="dot"></span>
            {s.label}
          </Link>
        ))}
      </div>
    </aside>
  )
}
