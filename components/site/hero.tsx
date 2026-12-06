"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useT } from "./use-t"
import { profile } from "@/content/site"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const { t, l, lang } = useT()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0])
  const cv = profile.cv.find((c) => c.lang === lang) || profile.cv[0]
  const words = "SHAY ACOCA".split("")

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      {/* Spatial background: soft light fields and a fine engineering grid. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-40 start-1/2 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(71,118,230,0.20),transparent)] rtl:translate-x-1/2" />
        <div className="absolute bottom-[-20rem] end-[-10rem] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(197,203,211,0.10),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>

      <motion.div style={{ y, opacity: fade }} className="mx-auto w-full max-w-site px-5 pb-20 pt-36 sm:px-8">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="eyebrow">
          {t.hero.eyebrow} · {l(profile.location)}
        </motion.p>
        <h1 className="mt-6 text-display font-semibold text-porcelain" aria-label="Shay Acoca" dir="ltr">
          {words.map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden
              initial={reduce ? false : { opacity: 0, y: "0.4em", filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.035, ease }}
              className="inline-block bg-gradient-to-b from-porcelain via-porcelain to-silver/60 bg-clip-text text-transparent"
            >
              {ch === " " ? " " : ch}
            </motion.span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-5 max-w-3xl text-lg font-medium text-silver md:text-xl">
          {l(profile.role)}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.7, ease }} className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="max-w-2xl text-2xl font-medium leading-snug tracking-tight text-porcelain md:text-[1.75rem]" lang="en" dir="ltr">{t.hero.title}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-titanium md:text-lg">{t.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">{t.hero.projects}</a>
              <a href={cv.file} download className="btn-ghost">{t.hero.cv}</a>
              <a href="#contact" className="btn-ghost">{t.hero.contact}</a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost">{t.hero.github} ↗</a>
            </div>
          </div>
          <dl className="glass grid grid-cols-3 divide-x divide-white/10 rounded-3xl rtl:divide-x-reverse">
            {t.hero.stats.map(([n, label]) => (
              <div key={label} className="px-4 py-5 text-center">
                <dt className="sr-only">{label}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-porcelain">{n}</dd>
                <dd className="mt-1 text-[11px] leading-tight text-titanium">{label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute bottom-6 start-1/2 -translate-x-1/2 rtl:translate-x-1/2">
        <motion.div animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }} className="h-10 w-6 rounded-full border border-white/20 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-silver" />
        </motion.div>
      </div>
    </section>
  )
}
