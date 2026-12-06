// components/WorkCard.tsx
import Image from 'next/image'
import Link from 'next/link'
import DraftBadge from './DraftBadge'
import { withBasePath } from '@/lib/basePath'
import { generateDots, dotPositionStyle } from '@/lib/seedDots'
import type { Project } from '@/data/projects'

/* Flat fill shown when a project has no image yet. */
const TONE_FILL: Record<string, string> = {
  teal:    'var(--teal-500)',
  mustard: 'var(--mustard-400)',
  clay:    'var(--clay-400)',
  sage:    'var(--sage-400)',
  ink:     'var(--cream-deep)',
}

export default function WorkCard({ project }: { project: Project }) {
  const src = project.cardImage ?? project.heroImage
  const dots = generateDots(project.id)

  return (
    <Link href={`/work/${project.id}`} className="wcard">
      <div className="wcard-img" style={{ background: TONE_FILL[project.tone] ?? TONE_FILL.teal }}>
        {src && (
          <Image
            src={withBasePath(src)}
            alt={project.title}
            fill
            sizes="(max-width: 560px) 100vw, (max-width: 860px) 50vw, 33vw"
            style={{ objectFit: 'cover', objectPosition: project.heroImagePosition ?? 'center' }}
            unoptimized={src.endsWith('.gif')}
          />
        )}
      </div>

      {/* Dots — straddle the image border, animate in on hover */}
      <div className="wcard-dots" aria-hidden="true">
        {dots.map((dot, i) => (
          <div key={i} className="wcard-dot" style={dotPositionStyle(dot)} />
        ))}
      </div>

      <div className="wcard-body">
        <h3 className="wcard-title">
          {project.title}
          {project.public === false && <> <DraftBadge /></>}
        </h3>
        <div className="meta">{project.year} · {project.medium}</div>
      </div>
    </Link>
  )
}
