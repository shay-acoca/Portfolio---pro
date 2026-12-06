"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion"
import { DemoVideo } from "./demo-video"

/** Browser window with a real screenshot or a recorded demo; tilts gently towards the pointer on desktop. */
export function BrowserFrame({ src, alt, url, video, priority = false, tilt = true, className = "" }: { src: string; alt: string; url: string; video?: string; priority?: boolean; tilt?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 140, damping: 18 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 140, damping: 18 })
  const onMove = (e: React.PointerEvent) => {
    if (!tilt || reduce || e.pointerType !== "mouse" || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "")
  return (
    <div style={{ perspective: 1600 }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => { x.set(0); y.set(0) }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="overflow-hidden rounded-2xl bg-graphite shadow-float ring-1 ring-white/10"
      >
        <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-2.5" dir="ltr">
          <span className="flex gap-1.5" aria-hidden>
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" /><i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </span>
          <span className="mx-auto max-w-[70%] truncate rounded-md bg-white/5 px-3 py-0.5 text-center text-[11px] text-titanium">{host}</span>
        </div>
        <div className="relative aspect-[16/10] bg-obsidian">
          {video
            ? <DemoVideo base={video} label={alt} />
            : <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 60vw" className="object-cover object-top" priority={priority} />}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08)_0%,transparent_32%)]" />
        </div>
      </motion.div>
    </div>
  )
}

/** Phone with a real mobile capture or a recorded mobile demo. */
export function PhoneFrame({ src, alt, video, className = "" }: { src: string; alt: string; video?: string; className?: string }) {
  return (
    <div className={`relative aspect-[390/844] w-full overflow-hidden rounded-[2.2rem] bg-obsidian p-[6px] shadow-float ring-1 ring-white/15 ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[1.8rem]">
        {video
          ? <DemoVideo base={video} label={alt} compact />
          : <Image src={src} alt={alt} fill sizes="(max-width: 768px) 40vw, 18vw" className="object-cover object-top" />}
        <span aria-hidden className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-obsidian" />
      </div>
    </div>
  )
}
