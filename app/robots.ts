import type { MetadataRoute } from "next"

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-pro-1-27wk.onrender.com"

// Generated at build time (also required by the static export).
export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/launch/"] }], sitemap: `${SITE}/sitemap.xml` }
}
