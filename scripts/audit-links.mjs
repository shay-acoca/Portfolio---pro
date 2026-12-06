// Opens every public demo link of the GitHub account in a fresh, signed-out
// browser and records what a visitor actually gets.
// Usage: node audit-links.mjs <output dir>
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const OWNER = 'shay-acoca';
const out = process.argv[2] ?? 'audit';
mkdirSync(`${out}/shots`, { recursive: true });

const gh = (path, accept = 'application/vnd.github+json') =>
  fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: accept,
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
  });

// Hosts that serve demos. Plain github.com links are source links, not demos.
const DEMO_HOST = /(vercel\.app|onrender\.com|netlify\.app|github\.io|railway\.app|herokuapp\.com|pages\.dev|surge\.sh|fly\.dev)$/i;

const extra = (process.env.EXTRA_URLS ?? '').split(/\s+/).filter(Boolean);

async function inventory() {
  const repos = await (await gh(`/users/${OWNER}/repos?per_page=100&type=owner&sort=pushed`)).json();
  const list = [];
  for (const r of repos) {
    let readme = '';
    const res = await gh(`/repos/${OWNER}/${r.name}/readme`, 'application/vnd.github.raw');
    if (res.ok) readme = await res.text();
    const links = [...new Set((readme.match(/https?:\/\/[^\s)"'<>\]]+/g) ?? [])
      .map((u) => u.replace(/[.,;:]+$/, ''))
      .filter((u) => { try { return DEMO_HOST.test(new URL(u).hostname); } catch { return false; } }))];
    list.push({ repo: r.name, fork: r.fork, archived: r.archived, pushed: r.pushed_at, homepage: r.homepage || '', description: r.description || '', readmeLinks: links });
  }
  return list;
}

const slug = (u) => u.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').slice(0, 80);

async function check(browser, url) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const consoleErrors = [];
  const failed = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 200)); });
  page.on('requestfailed', (r) => failed.push(`${r.failure()?.errorText ?? 'failed'} ${r.url().slice(0, 140)}`));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url().slice(0, 140)}`); });
  const result = { url, ok: false };
  const started = Date.now();
  try {
    const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 150000 });
    result.status = resp?.status() ?? null;
    // Render shows its own wake-up page first, then reloads into the app.
    await page.waitForFunction(() => !/APPLICATION LOADING|SERVICE WAKING UP/i.test(document.body?.innerText ?? ''), null, { timeout: 180000 }).catch(() => { result.stuckWaking = true; });
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(2500);
    result.finalUrl = page.url();
    result.title = await page.title();
    const text = (await page.evaluate(() => document.body?.innerText ?? '')).replace(/\s+/g, ' ').trim();
    result.textLength = text.length;
    result.textStart = text.slice(0, 220);
    result.blank = text.length < 40;
    result.images = await page.evaluate(() => [...document.images].map((i) => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0 })).slice(0, 40));
    result.brokenImages = result.images.filter((i) => !i.ok && !/^data:/.test(i.src)).map((i) => i.src);
    result.links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.href))].slice(0, 60));
    await page.screenshot({ path: `${out}/shots/${slug(url)}.jpg`, type: 'jpeg', quality: 60 });
    result.ok = !!result.status && result.status < 400 && !result.blank && !result.stuckWaking;
  } catch (e) {
    result.error = String(e.message).split('\n')[0].slice(0, 240);
  }
  result.seconds = Math.round((Date.now() - started) / 1000);
  result.consoleErrors = consoleErrors.slice(0, 5);
  result.failedRequests = [...new Set(failed)].slice(0, 8);
  await ctx.close();
  return result;
}

const repos = await inventory();
const urls = [...new Set([
  ...repos.flatMap((r) => [r.homepage, ...r.readmeLinks]).filter(Boolean),
  ...extra,
])];
writeFileSync(`${out}/repos.json`, JSON.stringify(repos, null, 2));

const browser = await chromium.launch();
const results = [];
const queue = [...urls];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    const r = await check(browser, url);
    console.log(`${r.ok ? 'OK  ' : 'FAIL'} ${url} status=${r.status ?? '-'} ${r.error ?? ''} ${r.blank ? 'BLANK' : ''} ${r.stuckWaking ? 'STUCK_WAKING' : ''}`);
    results.push(r);
  }
}));
await browser.close();
results.sort((a, b) => a.url.localeCompare(b.url));
writeFileSync(`${out}/results.json`, JSON.stringify(results, null, 2));
console.log(`checked ${results.length} urls, ${results.filter((r) => r.ok).length} ok`);
