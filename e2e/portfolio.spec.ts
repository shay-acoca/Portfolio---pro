import { test, expect, type Page } from "@playwright/test"
import { mkdirSync } from "node:fs"

const WIDTHS = [320, 375, 390, 430, 768, 1024, 1440, 1920, 2560]
const LANGS = ["en", "fr", "he", "ru"] as const
const PAGES = ["/", "/projects/elysium", "/projects/futuristcards", "/projects/flavors-of-israel", "/projects/fitwell", "/projects/opticglass", "/projects/aureus", "/resume"]
const SHOTS = process.env.SHOTS_DIR

async function setLang(page: Page, lang: string) {
  await page.addInitScript((l) => localStorage.setItem("language", l), lang)
}

// Elements wider than the viewport (ignoring decorative, clipped layers).
const overflow = () => {
  const vw = document.documentElement.clientWidth
  return [...document.querySelectorAll("body *")]
    .filter((el) => {
      const r = el.getBoundingClientRect()
      if (!r.width || getComputedStyle(el).position === "fixed") return false
      let p: Element | null = el.parentElement
      while (p) { const s = getComputedStyle(p); if (s.overflow.includes("hidden") || s.overflowX === "hidden" || s.overflowX === "auto") return false; p = p.parentElement }
      return r.right > vw + 1 || r.left < -1
    })
    .slice(0, 5)
    .map((el) => `${el.tagName}.${String((el as HTMLElement).className).slice(0, 50)}`)
}

test.describe("pages, languages and widths", () => {
  for (const lang of LANGS) {
    test(`every page renders in ${lang} without errors, broken images or overflow`, async ({ page }) => {
      const errors: string[] = []
      page.on("pageerror", (e) => errors.push(e.message))
      page.on("console", (m) => m.type() === "error" && !/Failed to load resource.*(onrender|github)/.test(m.text()) && errors.push(m.text()))
      await setLang(page, lang)
      for (const path of PAGES) {
        await page.goto(path)
        await page.waitForLoadState("networkidle")
        await expect(page.locator("html")).toHaveAttribute("lang", lang)
        await expect(page.locator("html")).toHaveAttribute("dir", lang === "he" ? "rtl" : "ltr")
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) } })
        const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src))
        expect(broken, `${path} broken images`).toEqual([])
      }
      expect(errors).toEqual([])
    })
  }

  for (const width of WIDTHS) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      for (const lang of ["en", "he"]) {
        await setLang(page, lang)
        for (const path of ["/", "/projects/flavors-of-israel"]) {
          await page.goto(path)
          await page.waitForLoadState("networkidle")
          expect(await page.evaluate(overflow), `${path} ${lang} at ${width}px`).toEqual([])
          const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
          expect(sw, `${path} ${lang} scroll width at ${width}px`).toBeLessThanOrEqual(1)
        }
      }
    })
  }
})

test("navigation, CV and contact work", async ({ page, request }) => {
  await setLang(page, "en")
  await page.goto("/")
  for (const file of ["/Shay_Acoca_CV_EN.pdf", "/Shay_Acoca_CV_HE.pdf", "/Shay_Acoca_CV_FR.pdf", "/Shay_Acoca_Cover_Letter_EN.pdf", "/Shay_Acoca_Cover_Letter_HE.pdf", "/Shay_Acoca_Cover_Letter_FR.pdf"]) {
    const res = await request.get(file)
    expect(res.status()).toBe(200)
    expect(res.headers()["content-type"]).toContain("pdf")
  }
  // Contact goes through LinkedIn: no personal email address on the public site
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0)
  await expect(page.locator('#contact a[href="https://www.linkedin.com/in/shay-acoca-046311302/"]')).toHaveCount(1)
  await expect(page.locator('a[href="#projects"]').first()).toBeVisible()
  for (const slug of ["elysium", "futuristcards", "flavors-of-israel", "fitwell", "opticglass", "aureus", "voltroute"]) {
    await expect(page.locator(`a[href="/projects/${slug}"]`)).toHaveCount(1)
  }
  // ELYSIUM: invitation-only area, no source-code button
  await expect(page.locator('a[href="https://elysium-luxury-estate.onrender.com/access"]')).toHaveCount(1)
  await expect(page.locator('a[href="/launch/elysium"]')).toHaveCount(1)
  const internal = await page.evaluate(() => [...new Set([...document.querySelectorAll("a[href^='/']")].map((a) => (a as HTMLAnchorElement).getAttribute("href")!))])
  for (const href of internal.filter((h) => !h.startsWith("/launch/"))) {
    const res = await request.get(href.split("#")[0])
    expect(res.status(), href).toBeLessThan(400)
  }
  expect((await request.get("/sitemap.xml")).status()).toBe(200)
  expect((await request.get("/robots.txt")).status()).toBe(200)
})

test("keyboard: skip link and mobile menu", async ({ page }) => {
  await setLang(page, "en")
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused()
  await page.getByRole("button", { name: "Menu" }).click()
  const dialog = page.getByRole("dialog", { name: "Menu" })
  await expect(dialog).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
})

test("screenshots for the docs", async ({ page }) => {
  test.skip(!SHOTS, "set SHOTS_DIR to capture")
  mkdirSync(SHOTS!, { recursive: true })
  for (const [name, w, h] of [["desktop", 1440, 900], ["tablet", 820, 1180], ["mobile", 390, 844]] as const) {
    await page.setViewportSize({ width: w, height: h })
    for (const lang of ["en", "he"]) {
      await setLang(page, lang)
      await page.goto("/")
      await page.waitForLoadState("networkidle")
      await page.waitForTimeout(1500)
      await page.screenshot({ path: `${SHOTS}/home-${lang}-${name}.jpg`, type: "jpeg", quality: 75 })
      await page.goto("/#projects")
      await page.waitForTimeout(1800)
      await page.screenshot({ path: `${SHOTS}/projects-${lang}-${name}.jpg`, type: "jpeg", quality: 75 })
    }
    await setLang(page, "en")
    await page.goto("/projects/futuristcards")
    await page.waitForTimeout(1500)
    await page.screenshot({ path: `${SHOTS}/case-futuristcards-${name}.jpg`, type: "jpeg", quality: 75 })
  }
})

test("content stays visible all the way down while scrolling (mobile and desktop)", async ({ page }) => {
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    await page.setViewportSize({ width: w, height: h })
    await setLang(page, "en")
    await page.goto("/")
    await page.waitForLoadState("networkidle")
    const total = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < total; y += Math.round(h * 0.8)) {
      await page.mouse.wheel(0, Math.round(h * 0.8))
      await page.waitForTimeout(700)
      const visible = await page.evaluate(() => {
        const vh = window.innerHeight
        return [...document.querySelectorAll("main h1, main h2, main h3, main p, main li, main img, main video, footer p")].some((el) => {
          const r = el.getBoundingClientRect()
          if (r.bottom < 0 || r.top > vh || !r.height) return false
          let n: Element | null = el
          while (n) { if (Number(getComputedStyle(n).opacity) < 0.05) return false; n = n.parentElement }
          return true
        })
      })
      if (SHOTS) await page.screenshot({ path: `${SHOTS}/scroll-${w}-${y}.jpg`, type: "jpeg", quality: 50 })
      expect(visible, `nothing visible at ${y}px (${w}px wide)`).toBe(true)
    }
  }
})

test.describe("demo videos", () => {
  test("load only near the viewport, play when visible and can be paused", async ({ page }) => {
    await setLang(page, "en")
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    const sources = page.locator("#projects video source")
    await expect(sources).toHaveCount(0)
    const scene = page.locator("#projects article").first()
    await scene.scrollIntoViewIfNeeded()
    const video = scene.locator("video").first()
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0), { timeout: 20000 }).toBe(true)
    expect(await video.evaluate((v: HTMLVideoElement) => v.currentSrc)).toMatch(/\/videos\/.+\.(webm|mp4)$/)
    // Videos further down the page are still not loaded.
    const total = await page.locator("#projects video").count()
    expect(await sources.count()).toBeLessThan(total * 2)
    await scene.getByRole("button", { name: "Pause the demo video" }).first().click()
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true)
  })

  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" })
    test("do not start on their own", async ({ page }) => {
      await setLang(page, "en")
      await page.goto("/")
      const scene = page.locator("#projects article").first()
      await scene.scrollIntoViewIfNeeded()
      await page.waitForTimeout(2500)
      expect(await scene.locator("video").first().evaluate((v: HTMLVideoElement) => v.paused)).toBe(true)
      await expect(scene.getByRole("button", { name: "Play the demo video" }).first()).toBeVisible()
    })
  })
})

test("mobile: readable text and touch targets on every page", async ({ page }) => {
  for (const lang of ["fr", "he"]) {
    await setLang(page, lang)
    await page.setViewportSize({ width: 375, height: 812 })
    for (const path of PAGES) {
      await page.goto(path)
      await page.waitForLoadState("networkidle")
      const issues = await page.evaluate(() => {
        const visible = (el: Element) => {
          const r = el.getBoundingClientRect()
          const s = getComputedStyle(el)
          return r.width > 2 && r.height > 2 && s.visibility !== "hidden" && !el.closest(".sr-only, [aria-hidden='true']")
        }
        const small = [...document.querySelectorAll("body *")]
          .filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim()) && visible(el))
          .filter((el) => parseFloat(getComputedStyle(el).fontSize) < 12)
          .map((el) => `text ${getComputedStyle(el).fontSize}: ${(el as HTMLElement).innerText.slice(0, 30)}`)
        const tiny = [...document.querySelectorAll("a, button")]
          .filter(visible)
          .filter((el) => { const r = el.getBoundingClientRect(); return r.height < 24 || r.width < 24 })
          .map((el) => `target ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}: ${(el as HTMLElement).innerText.slice(0, 30)}`)
        return [...small, ...tiny].slice(0, 10)
      })
      expect(issues, `${lang} ${path}`).toEqual([])
    }
  }
})
