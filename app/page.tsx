import { Nav } from "@/components/site/nav"
import { Hero } from "@/components/site/hero"
import { About, Skills, Journey, CV, Contact, SiteFooter } from "@/components/site/sections"
import { Showcase } from "@/components/site/showcase"

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="bg-obsidian">
        <Hero />
        <About />
        <Skills />
        <Showcase />
        <Journey />
        <CV />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
