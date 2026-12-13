"use client"

import Image from "next/image"
import Link from "next/link"
import { Nav } from "@/components/site/nav"
import { SiteFooter, Reveal } from "@/components/site/sections"
import { useT } from "@/components/site/use-t"
import { profile } from "@/content/site"

// Printable CV page: the same PDFs as the CV section, one card per language.
// The PDF is the source of truth (one A4 page, selectable text, ATS-friendly).
export default function ResumePage() {
  const { t, lang } = useT()
  const ordered = [...profile.cv].sort((a, b) => (a.lang === lang ? -1 : b.lang === lang ? 1 : 0))

  // Opens the PDF in a new tab, where the browser's viewer prints it as an A4 page.
  const print = (file: string) => {
    window.open(file, "_blank")
  }

  return (
    <>
      <Nav />
      <main id="main" className="bg-obsidian">
        <section className="section">
          <Link href="/#cv" className="inline-flex min-h-[44px] items-center text-sm text-titanium underline-offset-4 hover:text-porcelain hover:underline">
            ← {t.cv.back}
          </Link>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-porcelain md:text-5xl">CV · Shay Acoca</h1>
          <p className="mt-3 max-w-2xl text-titanium">{t.cv.subtitle}</p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ordered.map((c, i) => (
              <Reveal key={c.file} delay={i * 0.05}>
                <article className={`glass flex h-full flex-col gap-4 rounded-3xl p-4 ${c.lang === lang ? "ring-1 ring-electric/50" : ""}`}>
                  <a href={c.file} target="_blank" rel="noreferrer" className="relative block aspect-[1/1.414] w-full overflow-hidden rounded-2xl bg-graphite" aria-label={`${t.cv.open} — CV ${c.label}`}>
                    <Image src={c.preview} alt={`CV ${c.label}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top" priority={i === 0} />
                  </a>
                  <div className="flex items-center justify-between gap-2 px-2">
                    <p className="text-lg font-semibold text-porcelain" lang={c.lang} dir={c.lang === "he" ? "rtl" : "ltr"}>CV · {c.label}</p>
                    <span className="text-sm text-titanium">PDF · A4</span>
                  </div>
                  <div className="flex flex-wrap gap-2 px-2 pb-2">
                    <a href={c.file} download className="btn-primary">{t.cv.download}</a>
                    <a href={c.file} target="_blank" rel="noreferrer" className="btn-ghost">{t.cv.open}</a>
                    <button type="button" onClick={() => print(c.file)} className="btn-ghost">{t.cv.print}</button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="glass mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6">
            <p className="text-lg font-semibold text-porcelain">{t.cv.letter} · PDF</p>
            <div className="flex flex-wrap gap-2">
              {profile.letters.map((l) => (
                <a key={l.file} href={l.file} target="_blank" rel="noreferrer" className="btn-ghost" lang={l.lang}>{l.label}</a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
