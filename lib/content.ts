import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Project } from '@/data/projects'
import type { Post } from '@/data/posts'

function loadContent<T>(dir: string): T[] {
  const folder = path.join(process.cwd(), dir)
  return fs.readdirSync(folder)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const { data } = matter(fs.readFileSync(path.join(folder, f), 'utf8'))
      return { id: f.replace(/\.md$/, ''), ...data } as T
    })
    // Drafts (public: false) stay visible in `next dev` so they can be
    // edited before publishing, but are excluded from any real build
    // (`next build`, including local static-export testing, and the
    // GitHub Actions build both set NODE_ENV=production).
    .filter((item: any) => item.public !== false || process.env.NODE_ENV === 'development')
}

// A project's year is a single year or a range ("2015–2016",
// "2013–present"). Reverse chronological means by when it ended
// (ongoing first), then by when it started.
function yearRange(year: string | number): [number, number] {
  const [startRaw, endRaw = startRaw] = String(year).split(/[–-]/).map((s) => s.trim())
  const start = parseInt(startRaw) || 0
  const end = /present/i.test(endRaw) ? Infinity : parseInt(endRaw) || start
  return [start, end]
}

export const PROJECTS = loadContent<Project>('content/projects')
  .sort((a, b) => {
    const [aStart, aEnd] = yearRange(a.year)
    const [bStart, bEnd] = yearRange(b.year)
    return bEnd - aEnd || bStart - aStart || a.title.localeCompare(b.title)
  })
export const POSTS    = loadContent<Post>('content/posts')
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
