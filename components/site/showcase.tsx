"use client"

import Link from "next/link"
import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useT } from "./use-t"
import { Heading } from "./sections"
import { BrowserFrame, PhoneFrame } from "./frames"
import { projects, type CaseProject } from "@/content/projects"
import { profile } from "@/content/site"

export const demoHref = (p: CaseProject) => (p.launch ? `/launch/${p.launch}` : p.liveUrl)

export function ProjectLinks({ p, withCase = true }: { p: CaseProject; withCase?: boolean }) {
  const { t } = useT()
  return (
    <div className="flex flex-wrap gap-3">
      <a href={demoHref(p)} target="_blank" rel="noreferrer" className="btn-primary">{p.liveLabel === "experience" ? t.work.experience : t.work.live} ↗</a>
      {p.privateAccessUrl ? (
        <>
          {withCase && <Link href={`/projects/${p.slug}`} className="btn-ghost">{t.work.caseStudy} →</Link>}
          <a href={p.privateAccessUrl} target="_blank" rel="noreferrer" className="btn-ghost">{t.work.requestAccess} ↗</a>
        </>
      ) : (
        <>
          {p.githubUrl
            ? <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost">{t.work.code} ↗</a>
            : <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">{t.work.private} ↗</a>}
          {withCase && <Link href={`/projects/${p.slug}`} className="btn-ghost">{t.work.caseStudy} →</Link>}
        </>
      )}
    </div>
  )
}

function ProjectScene({ p, index }: { p: CaseProject; index: number }) {
  const { t, l } = useT()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 0.35], [reduce ? 1 : 0.92, 1])
  const lift = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 60, reduce ? 0 : -60])
  const back = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 90, reduce ? 0 : -30])
  // The phone slides in from the side as the scene arrives (movement only, never hidden).
  const slide = useTransform(scrollYProgress, [0.05, 0.4], [reduce ? 0 : 48, 0])
  const dark = p.theme.ink === "dark"
  const c = p.card ?? p
  const main = p.shots[0]
  const second = p.shots[1]
  const phone = p.shots.find((s) => s.device === "mobile")

  return (
    <article ref={ref} aria-labelledby={`p-${p.slug}`} className="relative isolate flex flex-col justify-center overflow-hidden rounded-[2.5rem] ring-1 ring-white/10" style={{ background: `linear-gradient(160deg, ${p.theme.from}, ${p.theme.to})` }}>
      <div aria-hidden className="absolute -top-40 end-0 -z-10 h-[36rem] w-[36rem] rounded-full opacity-30 blur-3xl" style={{ background: p.theme.accent }} />
      <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-14 lg:p-14">
        <div className={dark ? "text-obsidian" : "text-porcelain"}>
          <p className={`text-xs font-semibold uppercase tracking-[0.28em] ${dark ? "text-obsidian/60" : "text-titanium"}`}>{String(index + 1).padStart(2, "0")} · {p.year}</p>
          <h3 id={`p-${p.slug}`} className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{p.card?.name ?? p.name}</h3>
          <p className="mt-3 text-xl font-medium" style={{ color: p.theme.accent }}>{l(c.tagline)}</p>
          <p className={`mt-5 leading-relaxed ${dark ? "text-obsidian/75" : "text-silver"}`}>{l(c.summary)}</p>
          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] opacity-70">{t.work.features}</p>
          <ul className="mt-3 space-y-2">
            {c.features.slice(0, 4).map((f) => (
              <li key={f.en} className={`flex gap-3 text-[15px] ${dark ? "text-obsidian/85" : "text-silver"}`}>
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.theme.accent }} />{l(f)}
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={t.work.stack}>
            {p.stack.slice(0, 7).map((s) => <li key={s} dir="ltr" className={`rounded-full px-2.5 py-1 text-xs ${dark ? "bg-obsidian/10 text-obsidian/80" : "bg-white/10 text-silver"}`}>{s}</li>)}
          </ul>
          <div className="mt-8"><ProjectLinks p={p} /></div>
          {p.launch && <p className={`mt-3 text-xs ${dark ? "text-obsidian/60" : "text-titanium"}`}>{t.work.wakes}</p>}
        </div>
        <div className="relative min-h-[16rem] pb-24 sm:pb-0">
          {second && (
            <motion.div style={{ y: back }} className="absolute -end-4 top-0 hidden w-[70%] opacity-70 md:block">
              <BrowserFrame src={second.src} alt={l(second.alt)} url={p.liveUrl} tilt={false} />
            </motion.div>
          )}
          <motion.div style={{ scale, y: lift }} className="relative md:mt-16 md:w-[88%]">
            <BrowserFrame src={main.src} alt={l(main.alt)} url={p.liveUrl} video={p.video ? `/videos/${p.video}-desktop` : undefined} />
          </motion.div>
          {phone && (
            <motion.div style={{ y: back, x: slide }} className="absolute bottom-0 end-1 w-[30%] min-w-[96px] max-w-[180px] sm:-bottom-6 sm:end-2 sm:w-[26%] sm:min-w-[104px]">
              <PhoneFrame src={phone.src} alt={l(phone.alt)} video={p.video ? `/videos/${p.video}-mobile` : undefined} />
            </motion.div>
          )}
        </div>
      </div>
    </article>
  )
}

export function Showcase() {
  const { t } = useT()
  return (
    <section id="projects" className="section">
      <Heading eyebrow={t.work.eyebrow} title={t.work.title} subtitle={t.work.subtitle} />
      {/* Equal rows: every project card takes the height of the tallest one, content centred inside. */}
      <div className="grid gap-10 [grid-auto-rows:1fr] md:gap-16">
        {projects.map((p, i) => <ProjectScene key={p.slug} p={p} index={i} />)}
      </div>
    </section>
  )
}
