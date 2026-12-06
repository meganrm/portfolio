import type { CSSProperties } from 'react'

type Tone = 'teal' | 'mustard' | 'clay' | 'sage' | 'ink'

/* One flat brand color until a real image replaces it: [fill, label color]. */
const FILLS: Record<Tone, [string, string]> = {
  teal:    ['var(--teal-500)', '#FFFFFF'],
  mustard: ['var(--mustard-400)', 'var(--ink)'],
  clay:    ['var(--clay-400)', '#FFFFFF'],
  sage:    ['var(--sage-400)', 'var(--ink)'],
  ink:     ['var(--cream-deep)', 'var(--ink-2)'],
}

export default function ImagePlaceholder({
  tone = 'teal',
  label = 'Image',
  style,
}: {
  tone?: Tone
  label?: string
  /** Kept for compatibility; placeholders no longer draw decorative dots. */
  nodes?: boolean
  style?: CSSProperties
}) {
  const [bg, fg] = FILLS[tone] ?? FILLS.teal
  return (
    <div className="imgph" style={{ background: bg, ...style }}>
      <span className="imgph-label" style={{ color: fg }}>{label}</span>
    </div>
  )
}
