import Link from 'next/link'
import type { Metadata } from 'next'
import DraftBadge from '@/components/DraftBadge'
import { POSTS } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Notebook — Megan Riel-Mehan',
}

export default function NotebookPage() {
  return (
    <main>
      <div className="container">
        <header className="writing-head">
          <h1 className="detail-title">
            Notebook
          </h1>
          <p className="hero-lead" style={{ marginTop: 20 }}>
            Publication write-ups, research updates, and technical notes.
          </p>
        </header>

        <div className="post-list">
          {POSTS.map((post) => (
            <Link key={post.id} href={`/notebook/${post.id}`} className="post-row">
              <span className="date">{post.date}<br />{post.tag.label}</span>
              <div>
                <h3 className="ptitle">{post.title}{post.public === false && <> <DraftBadge /></>}</h3>
                <p className="pexcerpt">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
