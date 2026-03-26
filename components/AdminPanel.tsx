"use client";

import { useState } from "react";
import { useTheme } from "./ThemeContext";
import Link from "next/link";

const TAGS = ["Intune", "Entra ID", "Windows", "Azure", "Graph API"];

const SERIES = [
  { label: "Intune Deep Dives", value: "intune-deep-dives" },
  { label: "Graph API Playbook", value: "graph-api-playbook" },
  { label: "RCA Teardowns", value: "rca-teardowns" },
  { label: "Weekly Troubleshoot", value: "weekly-troubleshoot" },
];

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function AdminPanel() {
  const { theme, toggle } = useTheme();
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [errorCode, setErrorCode] = useState("");
  const [readTime, setReadTime] = useState("");
  const [series, setSeries] = useState("");
  const [featured, setFeatured] = useState(false);
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<
    "idle" | "publishing" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState(false);
  const [metaOpen, setMetaOpen] = useState(false); // mobile sidebar toggle

  const today = new Date().toISOString().split("T")[0];

  const toggleTag = (tag: string) =>
    setTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

  const buildMarkdown = () =>
    [
      "---",
      `title: "${title}"`,
      `date: "${today}"`,
      `summary: "${summary}"`,
      `tags: [${tags.map((t) => `"${t}"`).join(", ")}]`,
      readTime ? `readTime: "${readTime}"` : null,
      errorCode ? `errorCode: "${errorCode}"` : null,
      series ? `series: "${series}"` : null,
      `featured: ${featured}`,
      "---",
      "",
      content,
    ]
      .filter((line) => line !== null)
      .join("\n");

  const handlePublish = async () => {
    if (!title.trim()) {
      setMessage("Title is required");
      setStatus("error");
      return;
    }
    if (!summary.trim()) {
      setMessage("Summary is required");
      setStatus("error");
      return;
    }
    if (tags.length === 0) {
      setMessage("Select at least one tag");
      setStatus("error");
      return;
    }
    if (!content.trim()) {
      setMessage("Content is required");
      setStatus("error");
      return;
    }

    setStatus("publishing");
    setMessage("");

    const password = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
    const filename = slugify(title);
    const markdown = buildMarkdown();

    try {
      const res = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename, content: markdown, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setMessage(
          `✓ Post "${title}" published! Vercel will deploy in ~30 seconds.`,
        );
        setTitle("");
        setSummary("");
        setTags([]);
        setErrorCode("");
        setReadTime("");
        setFeatured(false);
        setContent("");
        setSeries("");
      } else {
        setStatus("error");
        setMessage(data.error || "Failed to publish");
      }
    } catch {
      setStatus("error");
      setMessage("Network error — check your connection");
    }
  };

  const handleDownload = () => {
    if (!title.trim()) {
      setMessage("Add a title first");
      setStatus("error");
      return;
    }
    const blob = new Blob([buildMarkdown()], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slugify(title)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-panel">
      {/* Header */}
      <header className="admin-panel-header">
        {/* Left */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Link href="/" className="logo" style={{ fontSize: "15px" }}>
            <div className="logo-icon">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M12 2L3 6v6c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V6L12 2z"
                  fill="rgba(255,255,255,0.15)"
                />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            Intune Asia
          </Link>
          <span style={{ color: "var(--border-strong)" }}>/</span>
          <span
            style={{
              color: "var(--text-muted)",
              fontSize: "13.5px",
              fontWeight: 500,
            }}
          >
            New Post
          </span>
        </div>

        {/* Right — actions */}
        <div className="admin-panel-actions">
          <button
            onClick={toggle}
            className="theme-toggle"
            title="Toggle theme"
          >
            {theme === "dark" ? (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Meta toggle — mobile only */}
          <button
            onClick={() => setMetaOpen((o) => !o)}
            className="admin-meta-toggle"
            title="Post settings"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>

          <button
            onClick={() => setPreview(!preview)}
            className="admin-action-btn"
          >
            {preview ? "✎ Edit" : "⊞ Preview"}
          </button>
          <button onClick={handleDownload} className="admin-action-btn">
            ↓ Download
          </button>
          <button
            onClick={handlePublish}
            disabled={status === "publishing"}
            className="admin-publish-btn"
          >
            {status === "publishing" ? "◌ Publishing..." : "↑ Publish Live"}
          </button>
        </div>
      </header>

      {/* Status message */}
      {message && (
        <div
          className={`admin-status ${status === "success" ? "admin-status--ok" : "admin-status--err"}`}
        >
          {message}
        </div>
      )}

      {/* Layout */}
      <div className="admin-layout">
        {/* Editor */}
        <div className="admin-editor-pane">
          <input
            type="text"
            placeholder="Post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="admin-title-input"
          />
          <input
            type="text"
            placeholder="One line summary..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="admin-summary-input"
          />

          <div className="admin-md-hint">
            <span>## Heading</span>
            <span>**bold**</span>
            <span>*italic*</span>
            <span>`code`</span>
            <span>```block```</span>
            <span>- list</span>
            <span>[link](url)</span>
          </div>

          {preview ? (
            <div className="admin-preview">
              {content || (
                <span
                  style={{ color: "var(--text-muted)", fontStyle: "italic" }}
                >
                  Nothing to preview yet...
                </span>
              )}
            </div>
          ) : (
            <textarea
              className="admin-textarea"
              placeholder={`## Introduction\n\nWrite your post here using Markdown...\n\n## Root Cause\n\n## Fix\n\n## Summary`}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          )}
        </div>

        {/* Meta sidebar — toggled on mobile */}
        <div
          className={`admin-meta-sidebar${metaOpen ? " admin-meta-sidebar--open" : ""}`}
        >
          <div className="sidebar-section">
            <div className="sidebar-label">Date</div>
            <div className="admin-date-badge">{today}</div>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">Tags</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  style={{
                    padding: "4px 10px",
                    background: tags.includes(tag)
                      ? "var(--accent-light)"
                      : "var(--tag-bg)",
                    border: `1px solid ${tags.includes(tag) ? "var(--accent)" : "var(--border)"}`,
                    borderRadius: "4px",
                    color: tags.includes(tag)
                      ? "var(--accent)"
                      : "var(--text-secondary)",
                    fontSize: "11.5px",
                    fontFamily: "'Geist Mono', monospace",
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">Series (optional)</div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              {SERIES.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setSeries(series === s.value ? "" : s.value)}
                  style={{
                    padding: "6px 10px",
                    background:
                      series === s.value
                        ? "var(--accent-light)"
                        : "var(--tag-bg)",
                    border: `1px solid ${series === s.value ? "var(--accent)" : "var(--border)"}`,
                    borderRadius: "6px",
                    color:
                      series === s.value
                        ? "var(--accent)"
                        : "var(--text-secondary)",
                    fontSize: "12.5px",
                    fontFamily: "inherit",
                    fontWeight: series === s.value ? 600 : 400,
                    cursor: "pointer",
                    textAlign: "left" as const,
                    transition: "all 0.15s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {s.label}
                  {series === s.value && (
                    <span style={{ fontSize: "11px", opacity: 0.7 }}>
                      ✓ selected
                    </span>
                  )}
                </button>
              ))}
              {series && (
                <button
                  onClick={() => setSeries("")}
                  style={{
                    padding: "4px 8px",
                    background: "transparent",
                    border: "none",
                    color: "var(--text-muted)",
                    fontSize: "12px",
                    cursor: "pointer",
                    fontFamily: "inherit",
                    textAlign: "left" as const,
                  }}
                >
                  ✕ Remove series
                </button>
              )}
            </div>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">Read Time</div>
            <input
              type="text"
              placeholder="e.g. 8 min read"
              value={readTime}
              onChange={(e) => setReadTime(e.target.value)}
              className="newsletter-input"
              style={{ marginBottom: 0 }}
            />
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">Error Code (optional)</div>
            <input
              type="text"
              placeholder="e.g. 0x80180026"
              value={errorCode}
              onChange={(e) => setErrorCode(e.target.value)}
              className="newsletter-input"
              style={{ marginBottom: 0, fontFamily: "'Geist Mono', monospace" }}
            />
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">Featured Post</div>
            <div
              onClick={() => setFeatured(!featured)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "20px",
                  background: featured ? "var(--accent)" : "var(--tag-bg)",
                  borderRadius: "10px",
                  position: "relative",
                  transition: "background 0.2s",
                  border: "1px solid var(--border-strong)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "2px",
                    left: featured ? "16px" : "2px",
                    width: "14px",
                    height: "14px",
                    background: "#fff",
                    borderRadius: "50%",
                    transition: "left 0.2s",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  }}
                />
              </div>
              <span
                style={{
                  color: featured ? "var(--accent)" : "var(--text-muted)",
                  fontSize: "13px",
                }}
              >
                {featured ? "Yes" : "No"}
              </span>
            </div>
          </div>

          {title && (
            <div className="sidebar-section">
              <div className="sidebar-label">URL Slug</div>
              <div
                className="admin-date-badge"
                style={{ wordBreak: "break-all" }}
              >
                /blog/
                <span style={{ color: "var(--accent)" }}>{slugify(title)}</span>
              </div>
            </div>
          )}

          <Link href="/" className="sidebar-link" style={{ marginTop: "8px" }}>
            <span className="dot" />← Back to site
          </Link>
        </div>
      </div>
    </div>
  );
}
