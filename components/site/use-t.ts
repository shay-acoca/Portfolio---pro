"use client"
import { useLanguage } from "@/lib/language-context"
import { ui } from "@/content/ui"
import type { L10n, Lang } from "@/content/site"

export function useT() {
  const { language, setLanguage } = useLanguage()
  const lang = (language as Lang) || "en"
  return { lang, setLanguage, t: ui[lang], l: (v: L10n) => v[lang] || v.en, rtl: lang === "he" }
}
