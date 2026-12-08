"use client"

import Link from "next/link"
import { Nav } from "@/components/site/nav"
import { SiteFooter, Reveal } from "@/components/site/sections"
import { BrowserFrame } from "@/components/site/frames"
import { ProjectLinks } from "@/components/site/showcase"
import { useT } from "@/components/site/use-t"
import { projects } from "@/content/projects"

export function CaseStudy({ index }: { index: number }) {
  const { t, l } = useT()
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <Reveal className="grid gap-4 border-t border-white/10 py-10 md:grid-cols-[14rem_1fr]">
      <h2 className="eyebrow pt-1">{title}</h2>
      <div className="text-lg leading-relaxed text-silver">{children}</div>
    </Reveal>
  )
  return (
    <>
      <Nav />
      <main id="main" className="bg-obsidian">
        <header className="relative isolate overflow-hidden pt-32" style={{ background: `linear-gradient(180deg, ${p.theme.to}, #08090B)` }}>
          <div className="mx-auto max-w-site px-5 pb-16 sm:px-8">
            <Link href="/#projects" className="inline-flex min-h-[44px] items-center text-sm text-titanium hover:text-porcelain">← {t.cs.back}</Link>
            <p className="eyebrow mt-8">{t.work.caseStudy} · {p.year}</p>
            <h1 className="mt-4 text-display font-semibold text-porcelain">{p.name}</h1>
            <p className="mt-4 text-2xl font-medium" style={{ color: p.theme.accent }}>{l(p.tagline)}</p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-silver">{l(p.summary)}</p>
            {p.categories && <ul className="mt-6 flex flex-wrap gap-2" aria-label="Categories">{p.categories.map((c) => <li key={c.en} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: `${p.theme.accent}66`, color: p.theme.accent }}>{l(c)}</li>)}</ul>}
            <div className="mt-8"><ProjectLinks p={p} withCase={false} /></div>
            <a href="#architecture" className="mt-2 inline-flex min-h-[44px] items-center text-sm text-titanium underline-offset-4 hover:underline">{t.cs.arch} ↓</a>
            <div className="mt-14"><BrowserFrame src={p.shots[0].src} alt={l(p.shots[0].alt)} url={p.liveUrl} priority /></div>
          </div>
        </header>

        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
          <Block title={t.cs.context}>{l(p.context)}</Block>
          <Block title={t.cs.problem}>{l(p.problem)}</Block>
          <Block title={t.cs.solution}>{l(p.solution)}</Block>
          <Block title={t.cs.features}>
            <ul className="grid gap-3 sm:grid-cols-2">{p.features.map((f) => <li key={f.en} className="glass rounded-2xl p-4 text-base text-porcelain">{l(f)}</li>)}</ul>
          </Block>
          <div id="architecture">
            <Block title={t.cs.architecture}>
              <ol className="flex flex-col gap-3 md:flex-row md:items-stretch" aria-label={t.cs.architecture}>
                {p.architecture.map((a, i) => (
                  <li key={a.label} className="flex flex-1 items-center gap-3 md:flex-col md:items-stretch">
                    <div className="glass flex-1 rounded-2xl p-5">
                      <p className="font-semibold text-porcelain" dir="ltr">{a.label}</p>
                      <p className="mt-2 text-sm text-titanium">{l(a.detail)}</p>
                    </div>
                    {i < p.architecture.length - 1 && <span aria-hidden className="text-center text-2xl text-steel md:hidden">↓</span>}
                  </li>
                ))}
              </ol>
              <ul className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} dir="ltr" className="rounded-full border border-white/10 px-3 py-1 text-sm text-silver">{s}</li>)}</ul>
            </Block>
          </div>
          <Block title={t.cs.challenges}><ul className="space-y-3">{p.challenges.map((c) => <li key={c.en}>{l(c)}</li>)}</ul></Block>
          <Block title={t.cs.quality}>{l(p.quality)}</Block>
          <Block title={t.cs.limits}>{l(p.limits)}</Block>
          <Block title={t.cs.ai}>{l(p.ai)}</Block>
          <Block title={t.cs.screens}>
            <div className="grid gap-6">{p.shots.filter((s) => s.device === "desktop").slice(1).map((s) => <BrowserFrame key={s.src} src={s.src} alt={l(s.alt)} url={p.liveUrl} />)}</div>
          </Block>
          <Reveal className="mt-16">
            <Link href={`/projects/${next.slug}`} className="glass group block rounded-3xl p-8 transition hover:bg-white/[0.06]">
              <p className="eyebrow">{t.cs.next}</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight text-porcelain">{next.name} <span className="inline-block transition group-hover:translate-x-1 rtl:rotate-180">→</span></p>
            </Link>
          </Reveal>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
