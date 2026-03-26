"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const topics = [
  { label: "All Posts", href: "/" },
  { label: "Intune", href: "/tag/intune" },
  { label: "Entra ID", href: "/tag/entra-id" },
  { label: "Windows", href: "/tag/windows" },
  { label: "Azure", href: "/tag/azure" },
  { label: "Graph API", href: "/tag/graph-api" },
];

const series = [
  { label: "Intune Deep Dives", href: "/series/intune-deep-dives" },
  { label: "Graph API Playbook", href: "/series/graph-api-playbook" },
  { label: "RCA Teardowns", href: "/series/rca-teardowns" },
  { label: "Weekly Troubleshoot", href: "/series/weekly-troubleshoot" },
];

interface SidebarProps {
  postCounts?: Record<string, number>;
  totalPosts?: number;
}

export default function Sidebar({
  postCounts = {},
  totalPosts = 0,
}: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <aside className="sidebar">
      {/* Collapse toggle — visible on mobile/tablet only */}
      <button
        className="sidebar-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span>Browse Topics</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Content — always shown on desktop, toggled on mobile */}
      <div className={`sidebar-content${open ? " sidebar-content--open" : ""}`}>
        <div className="sidebar-section">
          <div className="sidebar-label">Topics</div>
          {topics.map((topic) => {
            const count =
              topic.label === "All Posts"
                ? totalPosts
                : postCounts[topic.label] || 0;
            return (
              <Link
                key={topic.href}
                href={topic.href}
                className={`sidebar-link${pathname === topic.href ? " active" : ""}`}
              >
                <span className="dot" />
                {topic.label}
                {count > 0 && <span className="post-count">{count}</span>}
              </Link>
            );
          })}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Series</div>
          {series.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`sidebar-link${pathname === s.href ? " active" : ""}`}
            >
              <span className="dot" />
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
