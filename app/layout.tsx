import type { Metadata, Viewport } from "next"
import { Inter, Heebo } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/lib/language-context"
import { profile } from "@/content/site"
import { projects } from "@/content/projects"

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" })
const heebo = Heebo({ subsets: ["hebrew"], variable: "--font-heebo", display: "swap" })

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-pro-1-27wk.onrender.com"
const description = "Shay Acoca — Full Stack Developer in Jerusalem. React, Next.js, TypeScript, Node.js, Express, Django, MongoDB and PostgreSQL. Seven deployed projects with case studies."

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Shay Acoca — Full Stack Developer", template: "%s" },
  description,
  keywords: ["Shay Acoca", "Full Stack Developer", "React", "Next.js", "TypeScript", "Node.js", "Django", "Jerusalem", "Israel", "Junior developer"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Shay Acoca — Full Stack Developer",
    description,
    type: "website",
    url: SITE,
    locale: "en_US",
    alternateLocale: ["fr_FR", "he_IL", "ru_RU"],
    images: [{ url: "/projects/futuristcards-landing.jpg", width: 1440, height: 900, alt: "FuturistCards, a project by Shay Acoca" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: "#08090B", colorScheme: "dark" }

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: profile.name,
      jobTitle: "Full Stack Developer",
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Jerusalem", addressCountry: "IL" },
      sameAs: [profile.links.github, profile.links.linkedin],
      knowsLanguage: ["fr", "he", "en"],
      alumniOf: { "@type": "EducationalOrganization", name: "HackerU" },
    },
    ...projects.map((p) => ({ "@type": "CreativeWork", name: p.name, url: p.liveUrl, description: p.summary.en, creator: { "@type": "Person", name: profile.name } })),
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${heebo.variable}`}>
      <body className="bg-obsidian font-[family-name:var(--font-inter),var(--font-heebo),system-ui,sans-serif] text-porcelain antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
