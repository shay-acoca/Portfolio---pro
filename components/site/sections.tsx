"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { useT } from "./use-t"
import { profile, journey, skills } from "@/content/site"

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Heading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <Reveal className="mb-14 max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-headline font-semibold text-porcelain">{title}</h2>
      {subtitle && <p className="mt-5 text-lg leading-relaxed text-titanium">{subtitle}</p>}
    </Reveal>
  )
}

export function About() {
  const { t, l } = useT()
  return (
    <section id="about" className="section">
      <Heading eyebrow={t.about.eyebrow} title={t.about.title} />
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-6 text-lg leading-relaxed text-silver">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <p className="text-porcelain">{t.about.p3}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="glass divide-y divide-white/10 rounded-3xl">
            <div className="p-6"><dt className="eyebrow">{t.about.location}</dt><dd className="mt-2 text-porcelain">{l(profile.location)}</dd></div>
            <div className="p-6"><dt className="eyebrow">{t.about.languages}</dt><dd className="mt-2 space-y-1 text-porcelain">{profile.spoken.map((s) => <p key={s.en}>{l(s)}</p>)}</dd></div>
            <div className="p-6"><dt className="eyebrow">{t.about.focus}</dt><dd className="mt-2 text-porcelain">{t.about.focusValue}</dd></div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

export function Skills() {
  const { t, l } = useT()
  return (
    <section id="skills" className="section">
      <Heading eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />
      <div className="grid auto-rows-fr gap-4 md:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.key} delay={i * 0.05} className={s.wide ? "md:col-span-2" : ""}>
            <article className="glass group relative h-full overflow-hidden rounded-3xl p-7 transition duration-500 hover:bg-white/[0.06]">
              <div aria-hidden className="pointer-events-none absolute -end-20 -top-20 h-56 w-56 rounded-full bg-electric/10 opacity-0 blur-3xl transition duration-700 group-hover:opacity-100" />
              <h3 className="text-xl font-semibold tracking-tight text-porcelain">{l(s.title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-titanium">{l(s.note)}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.items.map((it) => <li key={it} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[13px] text-silver" dir="ltr">{it}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Journey() {
  const { t, l } = useT()
  return (
    <section id="journey" className="section">
      <Heading eyebrow={t.journey.eyebrow} title={t.journey.title} />
      <ol className="relative ms-3 border-s border-white/10">
        {journey.map((j, i) => (
          <li key={j.period + i} className="relative pb-12 ps-8 last:pb-0">
            <span aria-hidden className="absolute -start-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-obsidian bg-silver ring-4 ring-white/5" />
            <Reveal delay={i * 0.06}>
              <p className="text-sm font-medium tabular-nums text-electric-soft" dir="ltr">{j.period.replace("present", t.journey.present)}</p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight text-porcelain">{l(j.title)}</h3>
              <p className="text-titanium">{l(j.place)}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-silver">{l(j.text)}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function CV() {
  const { t, lang } = useT()
  const preferred = profile.cv.find((c) => c.lang === lang) || profile.cv[0]
  return (
    <section id="cv" className="section">
      <Heading eyebrow={t.cv.eyebrow} title={t.cv.title} subtitle={t.cv.subtitle} />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-4">
          {profile.cv.map((c) => (
            <div key={c.file} className={`glass flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6 ${c.file === preferred.file ? "ring-1 ring-electric/50" : ""}`}>
              <div><p className="text-lg font-semibold text-porcelain">CV · {c.label}</p><p className="text-sm text-titanium">PDF</p></div>
              <div className="flex gap-2">
                <a href={c.file} target="_blank" rel="noreferrer" className="btn-ghost">{t.cv.open}</a>
                <a href={c.file} download className="btn-primary">{t.cv.download}</a>
              </div>
            </div>
          ))}
          <div className="glass rounded-3xl p-6">
            <p className="text-lg font-semibold text-porcelain">{t.cv.letter}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {profile.letters.map((l) => (
                <a key={l.file} href={l.file} target="_blank" rel="noreferrer" className="btn-ghost" lang={l.lang}>{l.label}</a>
              ))}
            </div>
          </div>
          <a href="/resume" className="inline-flex min-h-[44px] items-center text-sm text-titanium underline-offset-4 hover:text-porcelain hover:underline">{t.cv.print} →</a>
          <div className="flex gap-3 pt-2">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn ↗</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub ↗</a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="glass overflow-hidden rounded-3xl p-2">
            <a href={preferred.file} target="_blank" rel="noreferrer" className="relative block aspect-[1/1.414] w-full overflow-hidden rounded-2xl bg-graphite" aria-label={`${t.cv.open} — CV ${preferred.label}`}>
              {/* A picture of page 1, not an embedded PDF: embedded PDFs stay blank on iOS. */}
              <Image src={preferred.preview} alt={`CV ${preferred.label}`} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Contact() {
  const { t, l } = useT()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* clipboard blocked: the mailto link still works */ }
  }
  return (
    <section id="contact" className="section">
      <div className="glass relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-12 md:py-24">
        <div aria-hidden className="absolute inset-x-0 -top-32 mx-auto h-64 w-[40rem] max-w-full rounded-full bg-electric/20 blur-3xl" />
        <Reveal>
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-headline font-semibold text-porcelain">{t.contact.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-titanium">{t.contact.subtitle}</p>
          <p className="mt-10 text-2xl font-medium tracking-tight text-porcelain sm:text-4xl" dir="ltr">{profile.email}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">{t.contact.email}</a>
            <button type="button" onClick={copy} className="btn-ghost" aria-live="polite">{copied ? `✓ ${t.contact.copied}` : t.contact.copy}</button>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">LinkedIn ↗</a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub ↗</a>
          </div>
          <p className="mt-8 text-sm text-titanium">{t.contact.location} {l(profile.location)}</p>
        </Reveal>
      </div>
    </section>
  )
}

export function SiteFooter() {
  const { t } = useT()
  return (
    <footer className="mx-auto w-full max-w-site px-5 pb-12 sm:px-8">
      <div className="hairline mb-8" />
      <div className="flex flex-col items-start justify-between gap-4 text-sm text-titanium sm:flex-row sm:items-center">
        <p>© 2026 Shay Acoca · {t.footer.built}</p>
        <a href="#home" className="inline-flex min-h-[44px] items-center hover:text-porcelain">{t.footer.top} ↑</a>
      </div>
    </footer>
  )
}
