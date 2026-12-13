"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { useT } from "./use-t"

type NetworkInfo = { saveData?: boolean; effectiveType?: string }

function slowConnection() {
  if (typeof navigator === "undefined") return false
  const c = (navigator as Navigator & { connection?: NetworkInfo }).connection
  return !!c && (c.saveData === true || /(^|-)2g$/.test(c.effectiveType ?? ""))
}

/**
 * Short muted demo recorded from the live app (see scripts/record-demos.mjs).
 * - Nothing is downloaded until the frame is close to the viewport, not even the poster
 *   (posters are not lazy-loaded by browsers, and 14 of them weighed ~700 KB on first load).
 * - Plays only while at least a third of it is visible, pauses when it leaves.
 * - No autoplay with prefers-reduced-motion or on a slow / data-saver
 *   connection: the poster (a real frame) stays, and the button starts it.
 */
export function DemoVideo({ base, label, compact = false, className = "" }: { base: string; label: string; compact?: boolean; className?: string }) {
  const { t } = useT()
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  const [load, setLoad] = useState(false)
  const [inView, setInView] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [userPaused, setUserPaused] = useState<boolean | null>(null)
  const [auto, setAuto] = useState(false)

  useEffect(() => setAuto(!reduce && !slowConnection()), [reduce])

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setLoad(true), { rootMargin: "300px 0px" })
    const seen = new IntersectionObserver(([e]) => setInView(e.intersectionRatio >= 0.33), { threshold: [0, 0.33, 0.6] })
    near.observe(el)
    seen.observe(el)
    return () => {
      near.disconnect()
      seen.disconnect()
    }
  }, [])

  // Sources are added late; tell the element to pick one.
  useEffect(() => {
    if (load) ref.current?.load()
  }, [load])

  const wants = inView && (userPaused === null ? auto : !userPaused)
  useEffect(() => {
    const el = ref.current
    if (!el || !load) return
    if (wants) el.play().catch(() => setPlaying(false))
    else el.pause()
  }, [wants, load])

  const toggle = () => {
    if (!load) setLoad(true)
    setUserPaused(playing)
  }

  return (
    <div className={`group relative h-full w-full ${className}`}>
      <video
        ref={ref}
        className="h-full w-full object-cover object-top"
        poster={load ? `${base}.webp` : undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {load && <source src={`${base}.webm`} type="video/webm" />}
        {load && <source src={`${base}.mp4`} type="video/mp4" />}
      </video>
      <span className={`pointer-events-none absolute ${compact ? "bottom-3 start-2 hidden whitespace-nowrap sm:block" : "start-2 top-2"} rounded-full bg-black/55 px-2 py-0.5 text-xs font-medium tracking-wide text-white/85 backdrop-blur`}>
        {t.work.demo}
      </span>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? t.work.pause : t.work.play}
        aria-pressed={playing}
        className={`absolute bottom-2 ${compact ? "end-2 h-8 w-8 sm:h-9 sm:w-9" : "start-2 h-10 w-10 sm:h-11 sm:w-11"} grid place-items-center rounded-full bg-black/55 text-white/90 ring-1 ring-white/15 backdrop-blur transition hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white`}
      >
        {playing ? (
          <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current"><rect x="3" y="2" width="3.5" height="12" rx="1" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" /></svg>
        ) : (
          <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current"><path d="M4 2.5v11a.8.8 0 0 0 1.2.7l9-5.5a.8.8 0 0 0 0-1.4l-9-5.5A.8.8 0 0 0 4 2.5z" /></svg>
        )}
      </button>
    </div>
  )
}
