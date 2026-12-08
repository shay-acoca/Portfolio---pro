// Records short demo videos of the live projects for the portfolio.
//
// Runs in GitHub Actions (.github/workflows/demo-videos.yml), which can reach
// the public URLs. Each demo is a scripted visit of the real, deployed app in
// Chromium: real pages, real clicks, no mock-ups. A small cursor and a click
// ripple are drawn on top so viewers can follow the interactions.
//
// Loading time (free Render services wake up slowly) is cut out: the script
// records which time ranges show the app being used, and FFmpeg keeps only
// those. If the result is still longer than ~11 s it is sped up (at most 1.8×).
//
// Usage: node record-demos.mjs <output-dir>     ONLY=aureus,flavors to limit.
import { mkdirSync, writeFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';

const OUT = process.argv[2] || 'public/videos';
const ONLY = (process.env.ONLY || '').split(',').map((s) => s.trim()).filter(Boolean);
const RAW = '/tmp/raw-videos';
const TARGET_SECONDS = 11;
const MAX_SECONDS = 12.5;
mkdirSync(OUT, { recursive: true });
mkdirSync(RAW, { recursive: true });

const SIZES = {
  desktop: { viewport: { width: 1280, height: 800 }, scale: 1, record: { width: 1280, height: 800 }, out: 1280 },
  // Playwright records at CSS-pixel size, so the mobile video is 390 px wide.
  mobile: { viewport: { width: 390, height: 844 }, scale: 2, record: { width: 390, height: 844 }, out: 390 },
};

// Cursor and click ripple, injected in every page.
function demoCursor() {
  const touch = matchMedia('(pointer: coarse)').matches;
  const add = () => {
    if (document.getElementById('__demo_cursor')) return;
    const c = document.createElement('div');
    c.id = '__demo_cursor';
    c.style.cssText =
      'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;will-change:transform;' +
      (touch
        ? 'width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(255,255,255,.32);border:2px solid rgba(255,255,255,.9);box-shadow:0 2px 12px rgba(0,0,0,.35);opacity:0;transition:opacity .2s'
        : 'width:24px;height:24px;margin:-3px 0 0 -4px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))');
    if (!touch) {
      c.innerHTML =
        '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 2l15 9-6.5 1.8L9.5 20z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>';
    }
    document.documentElement.appendChild(c);
    const ripple = (x, y) => {
      const r = document.createElement('div');
      r.style.cssText = `position:fixed;left:${x - 18}px;top:${y - 18}px;width:36px;height:36px;border-radius:50%;border:2px solid rgba(255,255,255,.95);background:rgba(255,255,255,.12);z-index:2147483646;pointer-events:none;transition:transform .45s ease-out,opacity .45s ease-out`;
      document.documentElement.appendChild(r);
      requestAnimationFrame(() => {
        r.style.transform = 'scale(1.9)';
        r.style.opacity = '0';
      });
      setTimeout(() => r.remove(), 520);
    };
    addEventListener('mousemove', (e) => {
      c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      if (touch) c.style.opacity = '1';
    }, true);
    addEventListener('mousedown', (e) => ripple(e.clientX, e.clientY), true);
    addEventListener('mouseup', () => {
      if (touch) setTimeout(() => (c.style.opacity = '0'), 260);
    }, true);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
  else add();
}

async function waitAwake(page) {
  // Render shows its own "waking up" page while a free service starts.
  await page.waitForFunction(() => !/APPLICATION LOADING|SERVICE WAKING UP|WELCOME TO RENDER/i.test(document.body?.innerText || ''), null, {
    timeout: 180000,
  });
}

function helpers(page, t0, kind) {
  const keep = [];
  let start = null;
  const now = () => (Date.now() - t0) / 1000;
  const on = () => {
    if (start == null) start = now();
  };
  const off = () => {
    if (start != null) keep.push([start, now()]);
    start = null;
  };
  const vh = SIZES[kind].viewport.height;
  let pos = { x: SIZES[kind].viewport.width / 2, y: vh / 2 };

  async function settle() {
    await waitAwake(page);
    await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
    await page.evaluate(() => (document.documentElement.style.scrollBehavior = 'auto')).catch(() => {});
    await page.waitForTimeout(700);
    await page.mouse.move(pos.x, pos.y);
  }

  async function scroll(dy, ms = 900) {
    await page.evaluate(
      ({ dy, ms }) =>
        new Promise((done) => {
          const from = window.scrollY;
          const t = performance.now();
          const step = (now) => {
            const k = Math.min(1, (now - t) / ms);
            const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
            window.scrollTo(0, from + dy * e);
            if (k < 1) requestAnimationFrame(step);
            else done();
          };
          requestAnimationFrame(step);
        }),
      { dy, ms },
    );
    await page.waitForTimeout(150);
  }

  async function reveal(locator) {
    const l = locator.first();
    await l.waitFor({ state: 'visible', timeout: 30000 });
    let box = await l.boundingBox();
    if (box && (box.y < 70 || box.y + box.height > vh - 90)) {
      await scroll(box.y - vh * 0.4, 700);
      box = await l.boundingBox();
    }
    return box;
  }

  async function scrollTo(y, ms = 1200) {
    const from = await page.evaluate(() => window.scrollY);
    await scroll(y - from, ms);
  }

  return {
    keep,
    on,
    off,
    scroll,
    scrollTo,
    pause: (ms) => page.waitForTimeout(ms),
    async goto(url) {
      off();
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 180000 });
      await settle();
      on();
    },
    async hover(locator, pause = 500) {
      const box = await reveal(locator);
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 16 });
      pos = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      await page.waitForTimeout(pause);
    },
    async click(locator, { nav = false, pause = 700 } = {}) {
      const box = await reveal(locator);
      if (!box) throw new Error('element has no box');
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      await page.mouse.move(x, y, { steps: kind === 'mobile' ? 6 : 18 });
      pos = { x, y };
      await page.waitForTimeout(140);
      const before = page.url();
      await page.mouse.down();
      await page.waitForTimeout(70);
      await page.mouse.up();
      if (nav) {
        off();
        await page.waitForURL((u) => u.toString() !== before, { timeout: 90000 });
        await settle();
        on();
      }
      await page.waitForTimeout(pause);
    },
    async type(locator, text) {
      await this.click(locator, { pause: 150 });
      await locator.first().fill('');
      await locator.first().pressSequentially(text, { delay: 45 });
      await page.waitForTimeout(350);
    },
    // Optional step: skipped (and logged) if the element is not there.
    async maybe(label, fn) {
      try {
        await fn();
      } catch (error) {
        console.log(`  (skipped: ${label} — ${error.message.split('\n')[0]})`);
      }
    },
  };
}

const visible = (page, selector) => page.locator(`${selector} >> visible=true`);

// Still capture for a project card (public/projects/<name>.jpg), cut out of the video, cursor hidden.
async function still(page, h, name) {
  h.off();
  await page.evaluate(() => document.getElementById('__demo_cursor')?.style.setProperty('visibility', 'hidden'));
  mkdirSync(`${OUT}/../projects`, { recursive: true });
  await page.screenshot({ path: `${OUT}/../projects/${name}.jpg`, type: 'jpeg', quality: 82 });
  await page.evaluate(() => document.getElementById('__demo_cursor')?.style.removeProperty('visibility'));
  h.on();
}

const DEMOS = [
  {
    id: 'futuristcards',
    base: 'https://futuristcards-web.onrender.com',
    async desktop(page, h, base) {
      // gallery → template → personalise → flip → public profile with QR code
      await h.goto(`${base}/explore`);
      await h.pause(800);
      await h.click(page.getByRole('link', { name: 'Studio', exact: true }), { pause: 500 });
      await h.click(page.getByRole('tab', { name: 'Template' }), { pause: 300 });
      await h.click(page.getByRole('tabpanel').getByRole('button', { name: /Prism/ }), { pause: 700 });
      await h.click(page.getByRole('tab', { name: 'Identity' }), { pause: 300 });
      await h.type(page.getByLabel('Full name'), 'Shay Acoca');
      await h.click(page.getByRole('button', { name: 'Flip card' }), { pause: 1400 });
      await h.goto(`${base}/c/maya-ronen`);
      await h.pause(600);
      await h.click(page.getByRole('button', { name: 'QR code' }), { pause: 1400 });
    },
    async mobile(page, h, base) {
      await h.goto(`${base}/c/maya-ronen`);
      await h.pause(1200);
      await h.scroll(380);
      await h.pause(500);
      await h.click(page.getByRole('button', { name: 'QR code' }), { pause: 1500 });
      await page.keyboard.press('Escape');
      await h.pause(400);
      await h.scroll(420);
      await h.pause(700);
      await h.scroll(-800, 1100);
      await h.pause(600);
    },
  },
  {
    id: 'flavors',
    base: 'https://flavors-of-israel.onrender.com',
    async desktop(page, h, base) {
      await h.goto(`${base}/?lng=en`);
      await h.pause(1100);
      await h.scroll(420);
      await h.pause(500);
      await h.goto(`${base}/restaurants?lng=en`);
      await h.pause(500);
      const filters = page.getByRole('complementary', { name: 'Filters' });
      await h.maybe('city', async () => {
        await h.hover(filters.locator('select').first(), 250);
        await filters.locator('select').first().selectOption({ label: 'Jerusalem' });
        await h.pause(700);
      });
      await h.click(filters.getByRole('button', { name: 'Kosher', exact: true }), { pause: 700 });
      await h.maybe('budget', () => h.click(filters.locator('label', { hasText: '₪₪₪' }).first(), { pause: 800 }));
      await h.scroll(240);
      await h.click(page.getByTestId('restaurant-card').first(), { pause: 900 });
      await h.maybe('menu', () => h.hover(page.getByRole('heading', { name: 'Menu' }), 900));
      await h.click(page.getByTestId('demo-booking'), { pause: 1500 });
    },
    async mobile(page, h, base) {
      await h.goto(`${base}/?lng=en`);
      await h.pause(1000);
      await h.scroll(520);
      await h.pause(500);
      await h.goto(`${base}/restaurants/machneyuda-jerusalem?lng=en`);
      await h.pause(800);
      await h.scroll(480);
      await h.pause(500);
      await h.scroll(480);
      await h.click(page.getByTestId('demo-booking'), { pause: 1600 });
    },
  },
  {
    id: 'fitwell',
    base: 'https://app-fitwell.onrender.com',
    async desktop(page, h, base) {
      await h.goto(`${base}/en/`);
      await h.pause(900);
      await h.click(page.getByTestId('demo-button'), { nav: true, pause: 900 });
      await h.scroll(380);
      await h.pause(400);
      await h.click(visible(page, 'a[href$="/programs/"]'), { nav: true, pause: 600 });
      await h.click(visible(page, 'a[href*="/programs/"]:not([href$="/programs/"]):not([href*="/start/"])'), { nav: true, pause: 600 });
      await h.scroll(360);
      await h.goto(`${base}/en/exercises/`);
      await h.click(visible(page, 'a[href*="/exercises/"]:not([href$="/exercises/"])'), { nav: true, pause: 800 });
      await h.goto(`${base}/en/analytics/`);
      await h.pause(600);
      await h.scroll(320);
      await h.goto(`${base}/en/planner/`);
      await h.pause(900);
    },
    async mobile(page, h, base) {
      await h.goto(`${base}/en/`);
      await h.pause(900);
      await h.click(page.getByTestId('demo-button'), { nav: true, pause: 800 });
      await h.scroll(450);
      await h.pause(400);
      await h.goto(`${base}/en/programs/`);
      await h.scroll(380);
      await h.click(visible(page, 'a[href*="/programs/"]:not([href$="/programs/"]):not([href*="/start/"])'), { nav: true, pause: 700 });
      await h.scroll(420);
      await h.goto(`${base}/en/analytics/`);
      await h.scroll(360);
      await h.pause(600);
    },
  },
  {
    id: 'opticglass',
    base: 'https://opticglass-web.onrender.com',
    // 3D journey into the lens → ring of real photographed frames → catalogue
    // filtered by brand → product page with its photo credit.
    async desktop(page, h, base) {
      await h.goto(`${base}/`);
      await h.pause(900);
      const section = (sel) =>
        page.evaluate((sel) => {
          const s = document.querySelector(sel);
          return { top: s.getBoundingClientRect().top + scrollY, height: s.offsetHeight, vh: innerHeight };
        }, sel);
      const j = await section('section[aria-label^="Through the lens"]');
      await h.scrollTo(j.top, 1200);
      await h.scrollTo(j.top + 0.5 * (j.height - j.vh), 1500);
      const r = await section('[data-testid="collection-3d"]');
      await h.scrollTo(r.top + 0.12 * (r.height - r.vh), 1000);
      await h.scrollTo(r.top + 0.6 * (r.height - r.vh), 2600);
      await h.pause(500);
      await h.goto(`${base}/glasses`);
      await visible(page, 'a[href^="/glasses/"]').first().waitFor({ timeout: 60000 });
      await h.click(page.getByTestId('catalog-filters-toggle'), { pause: 500 });
      await h.click(page.getByTestId('house-select'), { pause: 200 });
      await page.getByTestId('house-select').selectOption('Persol');
      await h.pause(900);
      await h.click(visible(page, 'a[href^="/glasses/"]'), { pause: 900 });
      await page.evaluate(() => window.scrollTo(0, 0));
      await h.hover(page.getByTestId('product-zoom'), 1200);
      await h.pause(500);
    },
    async mobile(page, h, base) {
      await h.goto(`${base}/`);
      await h.pause(700);
      const r = await page.evaluate(() => {
        const s = document.querySelector('[data-testid="collection-3d"]');
        return { top: s.getBoundingClientRect().top + scrollY, height: s.offsetHeight, vh: innerHeight };
      });
      await h.scrollTo(r.top, 1400);
      await h.scrollTo(r.top + 0.55 * (r.height - r.vh), 2400);
      await h.pause(400);
      // The ring turns if the page scrolls: follow the link it shows.
      const href = await page.getByTestId('collection-front').getAttribute('href');
      await h.goto(`${base}${href}`);
      await h.pause(900);
      await h.scrollTo(360, 1200);
    },
  },
  {
    id: 'aureus',
    base: 'https://aureus-market-intelligence.onrender.com',
    async desktop(page, h, base) {
      await h.goto(`${base}/`);
      await h.pause(1200);
      await h.click(page.getByTestId('scenario-news'), { pause: 900 });
      await h.click(page.getByTestId('layer-swings'), { pause: 700 });
      await h.click(page.getByTestId('tf-H4'), { pause: 800 });
      await h.click(page.getByTestId('tf-H1'), { pause: 500 });
      await h.hover(page.getByTestId('price-chart'), 500);
      await h.click(page.getByTestId('event-FOMC'), { pause: 1500 });
      await h.click(page.getByTestId('replay'), { pause: 2600 });
    },
    async mobile(page, h, base) {
      await h.goto(`${base}/`);
      await h.pause(1000);
      await h.click(page.getByTestId('scenario-range'), { pause: 900 });
      await h.click(page.getByTestId('layer-swings'), { pause: 700 });
      await h.scroll(620);
      await h.pause(500);
      await h.click(page.getByTestId('event-CPI'), { pause: 600 });
      await h.scroll(-640);
      await h.pause(1200);
    },
  },
  {
    id: 'voltroute',
    base: 'https://voltroute-ai-qnvj.onrender.com',
    // identity → your car and battery (gauge, range) → 3D car tour → dashboard cockpit → tilted 3D map
    async desktop(page, h, base) {
      await h.goto(`${base}/`);
      await h.pause(1000);
      if (await page.getByTestId('intro').count()) await h.maybe('skip intro', () => h.click(page.getByTestId('intro'), { pause: 700 }));
      const quick = page.getByTestId('quick-start');
      await h.maybe('quick start', async () => {
        const qTop = await quick.evaluate((el) => el.getBoundingClientRect().top + scrollY - 260);
        await h.scrollTo(qTop, 900);
        await h.hover(quick.locator('select').first(), 300);
        await quick.locator('select').first().selectOption('tesla-model-y-rwd-juniper-2025');
        await h.pause(700);
        await page.getByTestId('soc-slider').fill('45');
        await h.pause(1200);
        await still(page, h, 'voltroute-home');
      });
      const tour = page.locator('section[aria-label="The car in 3D, view by view"]');
      const top = await tour.evaluate((el) => el.getBoundingClientRect().top + scrollY - 64);
      await h.scrollTo(top, 1000);
      h.off();
      await page.locator('[data-testid="ev3d"][data-ready="true"]').waitFor({ timeout: 60000 });
      h.on();
      await h.pause(900);
      const travel = await tour.evaluate((el) => el.offsetHeight - innerHeight + 64);
      for (let k = 1; k <= 5; k++) {
        await h.scrollTo(top + (travel * k) / 5, 1000);
        await h.pause(k === 4 ? 1600 : 600);
        if (k === 4) await still(page, h, 'voltroute-3d');
      }
      await h.goto(`${base}/dashboard`);
      await h.maybe('dashboard', async () => {
        h.off();
        await page.getByTestId('next-charger').getByText('To 80 %').waitFor({ timeout: 60000 });
        h.on();
        await h.pause(1400);
        await still(page, h, 'voltroute-dashboard');
        await h.hover(page.getByTestId('route-card').locator('select'), 400);
        await h.pause(900);
      });
      await h.goto(`${base}/map`);
      h.off();
      await visible(page, '[data-testid="station-row"]').first().waitFor({ timeout: 60000 });
      await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {});
      h.on();
      await h.pause(1600);
      await still(page, h, 'voltroute-map');
    },
    async mobile(page, h, base) {
      await h.goto(`${base}/`);
      await h.pause(900);
      if (await page.getByTestId('intro').count()) await h.maybe('skip intro', () => h.click(page.getByTestId('intro'), { pause: 600 }));
      await h.maybe('quick start', async () => {
        const quick = page.getByTestId('quick-start');
        const qTop = await quick.evaluate((el) => el.getBoundingClientRect().top + scrollY - 70);
        await h.scrollTo(qTop, 900);
        await quick.locator('select').first().selectOption('tesla-model-y-rwd-juniper-2025');
        await page.getByTestId('soc-slider').fill('45');
        await h.pause(1200);
        await still(page, h, 'voltroute-mobile');
      });
      const tour = page.locator('section[aria-label="The car in 3D, view by view"]');
      const top = await tour.evaluate((el) => el.getBoundingClientRect().top + scrollY - 64);
      await h.scrollTo(top, 900);
      h.off();
      await page.locator('[data-testid="ev3d"][data-ready="true"]').waitFor({ timeout: 60000 });
      h.on();
      await h.pause(700);
      const travel = await tour.evaluate((el) => el.offsetHeight - innerHeight + 64);
      for (const k of [1, 3, 4, 5]) {
        await h.scrollTo(top + (travel * k) / 5, 1000);
        await h.pause(1300);
      }
      await h.goto(`${base}/anatomy`);
      h.off();
      await page.locator('[data-testid="ev3d"][data-ready="true"]').waitFor({ timeout: 60000 });
      h.on();
      await h.pause(1600);
    },
  },
];

function ffprobeDuration(file) {
  return Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim());
}

function encode(input, keep, base, kind) {
  const segs = keep.filter(([a, b]) => b - a > 0.3);
  const total = segs.reduce((s, [a, b]) => s + (b - a), 0);
  if (total < 3) throw new Error(`only ${total.toFixed(1)} s of usable footage`);
  const speed = Math.min(1.8, Math.max(1, total / TARGET_SECONDS));
  const select = segs.map(([a, b]) => `between(t\\,${a.toFixed(2)}\\,${b.toFixed(2)})`).join('+');
  const vf = `select='${select}',setpts=N/FRAME_RATE/TB,setpts=PTS/${speed.toFixed(3)},fps=30,scale=${SIZES[kind].out}:-2:flags=lanczos`;
  const common = ['-y', '-loglevel', 'error', '-i', input, '-vf', vf, '-an', '-t', String(MAX_SECONDS)];
  execFileSync('ffmpeg', [...common, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '25', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${base}.mp4`]);
  execFileSync('ffmpeg', [...common, '-c:v', 'libvpx-vp9', '-crf', '43', '-b:v', '0', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '4', `${base}.webm`]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', '0.2', '-i', `${base}.mp4`, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '78', `${base}.webp`]);
  return { usable: total, speed, duration: ffprobeDuration(`${base}.mp4`) };
}

async function warm(browser, url) {
  const page = await browser.newPage();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 180000 });
    await waitAwake(page);
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  } catch (error) {
    console.log(`warm-up failed for ${url}: ${error.message.split('\n')[0]}`);
  } finally {
    await page.close();
  }
}

const manifestPath = `${OUT}/manifest.json`;
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
// Software WebGL: the runners have no GPU, and MapLibre maps stay blank without it.
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
let failures = 0;
let attempts = 0;

for (const demo of DEMOS.filter((d) => !ONLY.length || ONLY.includes(d.id))) {
  console.log(`\n${demo.id}: waking ${demo.base}`);
  await warm(browser, demo.base);
  for (const kind of ['desktop', 'mobile']) {
    attempts += 1;
    const size = SIZES[kind];
    const context = await browser.newContext({
      viewport: size.viewport,
      deviceScaleFactor: size.scale,
      isMobile: kind === 'mobile',
      hasTouch: kind === 'mobile',
      locale: 'en-US',
      colorScheme: 'dark',
      recordVideo: { dir: `${RAW}/${demo.id}-${kind}`, size: size.record },
    });
    await context.addInitScript(demoCursor);
    const page = await context.newPage();
    const t0 = Date.now();
    const h = helpers(page, t0, kind);
    let ok = true;
    try {
      await demo[kind](page, h, demo.base);
      h.off();
    } catch (error) {
      ok = false;
      failures += 1;
      console.error(`FAILED ${demo.id} ${kind}: ${error.message.split('\n')[0]}`);
    }
    const video = page.video();
    await context.close();
    if (!ok) continue;
    const raw = await video.path();
    const base = `${OUT}/${demo.id}-${kind}`;
    try {
      const info = encode(raw, h.keep, base, kind);
      manifest[`${demo.id}-${kind}`] = {
        project: demo.id,
        kind,
        source: demo.base,
        recordedAt: new Date().toISOString(),
        duration: Number(info.duration.toFixed(2)),
        speed: Number(info.speed.toFixed(2)),
        files: ['mp4', 'webm', 'webp'].map((ext) => ({ file: `${demo.id}-${kind}.${ext}`, bytes: statSync(`${base}.${ext}`).size })),
      };
      console.log(`saved ${base} — ${info.duration.toFixed(1)} s (usable ${info.usable.toFixed(1)} s, ×${info.speed.toFixed(2)})`);
    } catch (error) {
      failures += 1;
      console.error(`FAILED encoding ${demo.id} ${kind}: ${error.message.split('\n')[0]}`);
    }
  }
}

await browser.close();
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(`\n${attempts - failures}/${attempts} videos recorded`);
if (attempts && failures === attempts) process.exit(1);
