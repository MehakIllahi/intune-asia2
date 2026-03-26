import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { filename, content, password } = await req.json()

    // Auth check
    if (password !== process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const token = process.env.GITHUB_TOKEN
    const repo = process.env.GITHUB_REPO // e.g. "furqaanamaqbool/intune-asia2"

    if (!token || !repo) {
      return NextResponse.json(
        { error: 'GitHub token or repo not configured. Add GITHUB_TOKEN and GITHUB_REPO to your environment variables.' },
        { status: 500 }
      )
    }

    const encodedContent = Buffer.from(content).toString('base64')
    const filePath = `posts/${filename}.md`

    // Check if file already exists (needed to get SHA for updates)
    let sha: string | undefined
    const checkRes = await fetch(
      `https://api.github.com/repos/${repo}/contents/${filePath}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
        },
      }
    )
    if (checkRes.ok) {
      const existing = await checkRes.json()
      sha = existing.sha
    }

    // Create or update the file
    const body: Record<string, string> = {
      message: `Add post: ${filename}`,
      content: encodedContent,
    }
    if (sha) {
      body.sha = sha
      body.message = `Update post: ${filename}`
    }

    const response = await fetch(
      `https://api.github.com/repos/${repo}/contents/${filePath}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Accept: 'application/vnd.github+json',
        },
        body: JSON.stringify(body),
      }
    )

    if (!response.ok) {
      const err = await response.json()
      return NextResponse.json({ error: err.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
