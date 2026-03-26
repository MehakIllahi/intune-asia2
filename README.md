# Intune Asia — intune.asia

A clean, minimal technical blog for Microsoft Intune, Entra ID, Windows, and Azure.

## Tech Stack
- **Next.js 14** (App Router, dynamic routes)
- **TypeScript**
- **Markdown** posts via `gray-matter` + `remark`
- **Vercel** hosting (free tier)

---

## 🚀 Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## 🚀 Deploy to Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/intune-asia.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → sign up free
2. **Add New Project** → import your GitHub repo
3. Click **Deploy** — done in ~60 seconds

### 3. Connect intune.asia
1. Vercel dashboard → project → **Settings** → **Domains** → add `intune.asia`
2. Copy DNS records → add to your domain registrar
3. Wait 5–30 min → live at **intune.asia** 🚀

---

## ✍️ Writing Posts

### Option A — Use the built-in editor (easiest)
1. Run `npm run dev` and open `http://localhost:3000`
2. Click the **+ New Post** button (bottom-right corner)
3. Fill in the title, tags, summary
4. Write your post in the Markdown editor
5. Click **Download .md**
6. Move the downloaded file into `/posts/`
7. The page auto-refreshes with your new post

### Option B — Create manually
Create a file in `/posts/your-slug.md`:

```markdown
---
title: "Your Post Title"
date: "2026-03-15"
summary: "One sentence description."
tags: ["Intune", "Entra ID"]
errorCode: "0x80180026"   # optional
readTime: "8 min read"
featured: false
---

## Your content here
```

---

## Available Tags
- `Intune`
- `Entra ID`
- `Windows`
- `Azure`
- `Graph API`

---

## Project Structure
```
intune-asia/
├── app/
│   ├── layout.tsx          # Root layout (AdminEditor lives here)
│   ├── page.tsx            # Homepage
│   ├── globals.css         # All styles
│   ├── blog/[slug]/        # Individual post pages
│   ├── tag/[tag]/          # Tag filter pages
│   └── about/              # About page
├── components/
│   ├── AdminEditor.tsx     # Floating + New Post editor
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── PostCard.tsx
│   └── Newsletter.tsx
├── lib/
│   └── posts.ts            # Markdown parser
├── posts/                  # ← YOUR BLOG POSTS GO HERE
└── next.config.js
```
