import type { MetadataRoute } from "next"
import { projects } from "@/content/projects"

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-pro-1-27wk.onrender.com"

// Generated at build time (also required by the static export).
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-06")
  return [
    { url: `${SITE}/`, lastModified: now, priority: 1 },
    { url: `${SITE}/resume`, lastModified: now, priority: 0.6 },
    ...projects.map((p) => ({ url: `${SITE}/projects/${p.slug}`, lastModified: now, priority: 0.8 })),
  ]
}
