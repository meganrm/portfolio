'use client'

import { useState } from 'react'
import WorkCard from '@/components/WorkCard'
import type { Project } from '@/data/projects'

const FILTERS = ['All', 'Sci-Vis', 'Research', 'Civic Tech', 'Fine Art']

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState('All')

  const visible = projects.filter((p) =>
    active === 'All' || p.tags.some((t) => t.label === active)
  )

  return (
    <main>
      <div className="container">
        <header className="writing-head">
          <h1 className="detail-title">
            Work
          </h1>
        </header>

        <div className="filter-bar">
          {FILTERS.map((label) => (
            <button
              key={label}
              className={`filter-pill${active === label ? ' active' : ''}`}
              aria-pressed={active === label}
              onClick={() => setActive(label)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="work-grid-full">
          {projects.map((p) => (
            <div key={p.id} style={{ display: visible.includes(p) ? undefined : 'none' }}>
              <WorkCard project={p} />
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
