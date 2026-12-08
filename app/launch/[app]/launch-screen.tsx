"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import type { LaunchTarget } from "@/lib/launch-targets"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

const POLL_MS = 2500
const GIVE_UP_S = 90 // after this, open the site anyway: Render shows its own page

export function LaunchScreen({ target }: { target: LaunchTarget }) {
  const { language } = useLanguage()
  const t = translations[language].launch
  const [elapsed, setElapsed] = useState(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let done = false
    const started = Date.now()
    const open = () => {
      if (done) return
      done = true
      setReady(true)
      setTimeout(() => window.location.replace(target.url), 600)
    }
    const probe = () => {
      const img = new Image()
      img.onload = open
      img.src = `${target.probe}?wake=${Date.now()}`
    }
    probe()
    const poll = setInterval(probe, POLL_MS)
    const clock = setInterval(() => {
      const s = Math.round((Date.now() - started) / 1000)
      setElapsed(s)
      if (s >= GIVE_UP_S) open()
    }, 1000)
    return () => {
      done = true
      clearInterval(poll)
      clearInterval(clock)
    }
  }, [target])

  // Eases towards 95 % over about a minute, jumps to 100 % when the app answers.
  const progress = ready ? 100 : Math.min(95, Math.round(100 * (1 - Math.exp(-elapsed / 25))))

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md text-center"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-gray-500 mb-4">{t.eyebrow}</p>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{target.name}</h1>
        <p className="text-sm md:text-base text-gray-400 leading-relaxed mb-8" aria-live="polite">
          {ready ? t.ready : t.waking}
        </p>

        <div
          className="h-1.5 w-full rounded-full bg-gray-800 overflow-hidden mb-3"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label={t.eyebrow}
        >
          <div className="h-full rounded-full bg-white transition-all duration-700 ease-out" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-xs text-gray-500 mb-10 tabular-nums">{ready ? t.opening : `${elapsed} s`}</p>

        <div className="flex gap-3 justify-center">
          <a
            href={target.url}
            className="px-4 py-2 bg-white hover:bg-gray-100 text-black text-sm font-medium rounded-lg transition-all"
          >
            {t.openNow}
          </a>
          {/* A full page load lands on the projects section; kept as a plain link on purpose. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/#projects"
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium rounded-lg transition-all border border-gray-700"
          >
            {t.back}
          </a>
        </div>
        <p className="text-[11px] text-gray-600 mt-8">{t.why}</p>
      </motion.div>
    </main>
  )
}
