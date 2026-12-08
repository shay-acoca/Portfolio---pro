import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { projects } from "@/content/projects"
import { CaseStudy } from "./case-study"

export const dynamicParams = false
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = projects.find((x) => x.slug === slug)
  if (!p) return {}
  return {
    title: `${p.name} — case study | Shay Acoca`,
    description: p.summary.en,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.name} — Shay Acoca`, description: p.summary.en, images: [{ url: p.shots[0].src, width: 1440, height: 900 }] },
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = projects.findIndex((x) => x.slug === slug)
  if (index < 0) notFound()
  return <CaseStudy index={index} />
}
