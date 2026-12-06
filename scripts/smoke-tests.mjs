// Functional checks of each public demo, signed out, as a visitor would use it.
// Usage: node smoke-tests.mjs <output dir>
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.argv[2] ?? 'audit';
mkdirSync(`${out}/smoke`, { recursive: true });

const WAKE = /APPLICATION LOADING|SERVICE WAKING UP/i;
async function open(page, url) {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 150000 });
  await page.waitForFunction((re) => !new RegExp(re, 'i').test(document.body?.innerText ?? ''), WAKE.source, { timeout: 180000 });
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
}
async function json(request, url) {
  for (let i = 0; i < 6; i++) {
    const r = await request.get(url, { timeout: 120000 }).catch(() => null);
    if (r && r.ok()) return r.json();
    await new Promise((s) => setTimeout(s, 15000));
  }
  throw new Error(`no JSON from ${url}`);
}
const brokenImages = (page) => page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && !i.src.startsWith('data:')).map((i) => i.src));

const tests = {
  async 'Portfolio: home, 5 projects, case studies, 4 languages'(page) {
    await open(page, 'https://portfolio-pro-1-27wk.onrender.com/');
    for (let y = 0; y < 12000; y += 800) { await page.mouse.wheel(0, 800); await page.waitForTimeout(80); }
    const live = await page.locator('#projects a', { hasText: /Live demo/ }).count();
    const cases = await page.locator('#projects a[href^="/projects/"]').count();
    if (live < 5 || cases < 5) throw new Error(`${live} demos, ${cases} case studies`);
    const broken = await brokenImages(page);
    if (broken.length) throw new Error(`broken: ${broken.join(', ')}`);
    for (const slug of ['futuristcards', 'flavors-of-israel', 'fitwell', 'opticglass', 'body-institut']) {
      const r = await page.request.get(`https://portfolio-pro-1-27wk.onrender.com/projects/${slug}`);
      if (r.status() !== 200) throw new Error(`/projects/${slug} ${r.status()}`);
    }
    const langs = [];
    for (const l of ['fr', 'he', 'ru']) {
      await page.getByRole('button', { name: l === 'he' ? 'עב' : l.toUpperCase(), exact: true }).first().click();
      langs.push(`${l}:${await page.locator('html').getAttribute('dir')}`);
    }
    return `${live} live demos, ${cases} case studies, 0 broken images, ${langs.join(' ')}`;
  },
  async 'Portfolio: waiting screen opens FitWell'(page) {
    await page.goto('https://portfolio-pro-1-27wk.onrender.com/launch/fitwell', { timeout: 150000 });
    await page.waitForURL(/app-fitwell\.onrender\.com/, { timeout: 150000 });
    await page.waitForLoadState('domcontentloaded');
    return `landed on ${page.url()}`;
  },
  async 'FitWell: one-click demo reaches the dashboard'(page) {
    await open(page, 'https://app-fitwell.onrender.com/en/');
    await page.getByTestId('demo-button').first().click({ timeout: 60000 });
    await page.waitForURL(/dashboard/, { timeout: 60000 });
    const banner = await page.getByText(/demo/i).first().isVisible();
    return `dashboard ${page.url()}, demo banner ${banner}`;
  },
  async 'Flavors: restaurant list and detail page'(page) {
    await open(page, 'https://flavors-of-israel.onrender.com/restaurants');
    const count = await page.getByText(/\d+ restaurants/i).first().innerText();
    await open(page, 'https://flavors-of-israel.onrender.com/restaurants/machneyuda-jerusalem');
    const title = await page.locator('h1').first().innerText();
    return `${count}; detail "${title}"`;
  },
  async 'Flavors: API health'(page) {
    const r = await json(page.request, 'https://restaurant-app-wm0p.onrender.com/api/health');
    return JSON.stringify(r).slice(0, 120);
  },
  async 'FuturistCards: API and database'(page) {
    const r = await json(page.request, 'https://futuristcards.onrender.com/api/health');
    if (!/connected/.test(JSON.stringify(r))) throw new Error(JSON.stringify(r));
    return JSON.stringify(r).slice(0, 120);
  },
  async 'FuturistCards: explore shows sample cards'(page) {
    await open(page, 'https://futuristcards-web.onrender.com/explore');
    await page.waitForTimeout(4000);
    const cards = await page.locator('a[href*="/c/"], a[href*="/card"]').count();
    return `${cards} card links`;
  },
  async 'OpticGlass: API products'(page) {
    const r = await json(page.request, 'https://opticglass.onrender.com/api/products?limit=100');
    const list = r.products ?? r.data ?? r;
    return `${Array.isArray(list) ? list.length : '?'} products (total ${r.total ?? r.count ?? '-'})`;
  },
  async 'OpticGlass: collection page, photos'(page) {
    const resp = await page.goto('https://opticglass-web.onrender.com/glasses', { timeout: 150000 });
    await page.waitForLoadState('networkidle', { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(3000);
    for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 1500); await page.waitForTimeout(700); }
    const broken = await brokenImages(page);
    if (broken.length) throw new Error(`HTTP ${resp?.status()}, broken: ${broken.slice(0, 3).join(', ')}`);
    return `HTTP ${resp?.status()}, ${await page.locator('img').count()} images, none broken`;
  },
  async 'Body Institut: page and photos'(page) {
    await open(page, 'https://bodyinstitut.onrender.com/');
    const broken = await brokenImages(page);
    if (broken.length) throw new Error(`broken: ${broken.join(', ')}`);
    return `"${await page.title()}", ${await page.locator('img').count()} images, none broken`;
  },
};

const browser = await chromium.launch();
const results = [];
for (const [name, fn] of Object.entries(tests)) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const started = Date.now();
  try {
    const detail = await fn(page);
    results.push({ name, ok: true, detail, seconds: Math.round((Date.now() - started) / 1000) });
    console.log(`PASS ${name} — ${detail}`);
  } catch (e) {
    results.push({ name, ok: false, detail: String(e.message).split('\n')[0].slice(0, 300) });
    console.log(`FAIL ${name} — ${String(e.message).split('\n')[0].slice(0, 300)}`);
    await page.screenshot({ path: `${out}/smoke/${name.replace(/[^a-z0-9]+/gi, '-')}.jpg`, type: 'jpeg', quality: 60 }).catch(() => {});
  }
  await ctx.close();
}
await browser.close();
writeFileSync(`${out}/smoke.json`, JSON.stringify(results, null, 2));
console.log(`${results.filter((r) => r.ok).length}/${results.length} passed`);
