"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { useT } from "./use-t"
import { LANGS, type Lang } from "@/content/site"

const SECTIONS = ["home", "about", "skills", "projects", "journey", "cv", "contact"] as const

export function Nav() {
  const { t, lang, setLanguage } = useT()
  const pathname = usePathname()
  const onHome = pathname === "/"
  const [active, setActive] = useState<string>("home")
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!onHome) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    SECTIONS.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [onHome])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = "" }
  }, [open])

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`)

  const LangSwitch = ({ compact = false }: { compact?: boolean }) => (
    <div role="group" aria-label={t.nav.language} className={`flex items-center rounded-full ${compact ? "gap-1" : "gap-0.5 bg-white/5 p-0.5"}`}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLanguage(l.code as Lang)}
          aria-pressed={lang === l.code}
          lang={l.code}
          className={`min-h-[32px] min-w-[36px] rounded-full px-2 text-xs font-medium transition ${lang === l.code ? "bg-porcelain text-obsidian" : "text-titanium hover:text-porcelain"}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  )

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-porcelain focus:px-4 focus:py-2 focus:text-obsidian">{t.skip}</a>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5"
      >
        <nav aria-label="Main" className={`glass flex w-full max-w-5xl items-center justify-between gap-2 rounded-full ps-4 pe-2 py-1.5 transition-all duration-500 ${scrolled ? "max-w-4xl" : ""}`}>
          <Link href="/" className="flex min-h-[44px] min-w-[44px] items-center gap-2 font-semibold tracking-tight text-porcelain" aria-label="Shay Acoca — home">
            <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-silver to-steel text-xs font-bold text-obsidian">SA</span>
            <span className="hidden sm:inline">Shay Acoca</span>
          </Link>
          <ul className="hidden items-center gap-0.5 lg:flex">
            {SECTIONS.slice(1).map((id) => (
              <li key={id}>
                <a
                  href={href(id)}
                  aria-current={onHome && active === id ? "true" : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-[13px] transition ${onHome && active === id ? "text-porcelain" : "text-titanium hover:text-porcelain"}`}
                >
                  {onHome && active === id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-white/10" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block"><LangSwitch /></div>
          <button type="button" onClick={() => setOpen(true)} className="btn-ghost min-h-[44px] px-4 lg:hidden" aria-expanded={open} aria-controls="mobile-menu">{t.nav.menu}</button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-obsidian/80 backdrop-blur-2xl lg:hidden"
          >
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="flex h-full flex-col px-6 pb-10 pt-6">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-porcelain">Shay Acoca</span>
                <button type="button" onClick={() => setOpen(false)} className="btn-ghost min-h-[44px]" autoFocus>{t.nav.close}</button>
              </div>
              <ul className="mt-10 space-y-1">
                {SECTIONS.map((id, i) => (
                  <motion.li key={id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                    <a href={href(id)} onClick={() => setOpen(false)} className="block rounded-2xl px-3 py-3 text-3xl font-semibold tracking-tight text-porcelain hover:bg-white/5">{t.nav[id]}</a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto"><p className="eyebrow mb-3">{t.nav.language}</p><LangSwitch compact /></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
