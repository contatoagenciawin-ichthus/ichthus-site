'use client'

import { useEffect, useRef, useState } from 'react'

export function EkcFilm({
  pauseLabel,
  playLabel,
  src = '/work/ekc/ekc-hero.mp4',
  poster = '/work/ekc/ekc-hero-poster.webp',
}: {
  pauseLabel: string
  playLabel: string
  src?: string
  poster?: string
}) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = video.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
      else el.pause()
    }, { threshold: 0.25 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const el = video.current
    if (!el) return
    if (el.paused) el.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    else { el.pause(); setPlaying(false) }
  }

  return (
    <>
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute bottom-5 right-5 z-20 flex size-11 items-center justify-center rounded-full border border-paper/40 text-paper transition hover:bg-paper/10 md:bottom-8 md:right-8"
      >
        {playing ? (
          <span aria-hidden="true" className="flex gap-[3px]"><span className="h-3 w-[2px] bg-current" /><span className="h-3 w-[2px] bg-current" /></span>
        ) : (
          <span aria-hidden="true" className="ml-[2px] h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-current" />
        )}
      </button>
    </>
  )
}
