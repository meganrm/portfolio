'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import { withBasePath } from '@/lib/basePath'

/** Inline, click-to-play video (no autoplay) with a "view larger" lightbox. */
export default function VideoBlock({ src, poster, caption }: { src: string; poster?: string; caption?: string }) {
  const [open, setOpen] = useState(false)
  const inlineRef = useRef<HTMLVideoElement>(null)

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, close])

  return (
    <>
      <figure className="video-block">
        <div className="video-block-frame">
          <video
            ref={inlineRef}
            src={withBasePath(src)}
            poster={poster ? withBasePath(poster) : undefined}
            controls
            playsInline
            className="video-block-el"
          />
          <button
            type="button"
            className="video-block-expand"
            onClick={() => { inlineRef.current?.pause(); setOpen(true) }}
            aria-label="View larger"
          >
            <Maximize2 size={16} />
          </button>
        </div>
        {caption && <figcaption className="art-gallery-caption">{caption}</figcaption>}
      </figure>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={close}>
          <button type="button" className="lightbox-close" onClick={close} aria-label="Close">
            <X size={24} />
          </button>
          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <video
              src={withBasePath(src)}
              poster={poster ? withBasePath(poster) : undefined}
              controls
              playsInline
              className="lightbox-video"
            />
            {caption && <div className="lightbox-caption">{caption}</div>}
          </div>
        </div>
      )}
    </>
  )
}
