// Captures real screenshots of the live projects for the portfolio cards.
// Runs in GitHub Actions (see .github/workflows/screenshots.yml), which can
// reach the public URLs. Usage: node capture-live.mjs <output-dir>
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const out = process.argv[2] || 'public/projects';
mkdirSync(out, { recursive: true });

const SHOTS = [
  // Phone captures for the device mock-ups (390 x 844, 2x).
  { name: 'futuristcards-mobile', url: 'https://futuristcards-web.onrender.com/', mobile: true },
  { name: 'flavors-mobile', url: 'https://flavors-of-israel.onrender.com/?lng=en', mobile: true },
  { name: 'fitwell-mobile', url: 'https://app-fitwell.onrender.com/en/', mobile: true },
  { name: 'opticglass-mobile', url: 'https://opticglass-web.onrender.com/', mobile: true },
  { name: 'bodyinstitut-mobile', url: 'https://bodyinstitut.onrender.com/', mobile: true },
  { name: 'fitwell-home', url: 'https://app-fitwell.onrender.com/en/' },
  { name: 'fitwell-dashboard', url: 'https://app-fitwell.onrender.com/en/', demo: true },
  { name: 'flavors-home', url: 'https://flavors-of-israel.onrender.com/?lng=en' },
  { name: 'flavors-restaurants', url: 'https://flavors-of-israel.onrender.com/restaurants?view=map&lng=en', wait: 6000 },
  { name: 'flavors-restaurant', url: 'https://flavors-of-israel.onrender.com/restaurants/machneyuda-jerusalem?lng=en' },
  { name: 'flavors-dishes', url: 'https://flavors-of-israel.onrender.com/assistant?lng=en&q=Kosher%20restaurant%20in%20Jerusalem%20for%202%2C%20400%20shekels' },
  { name: 'opticglass-home', url: 'https://opticglass-web.onrender.com/' },
  { name: 'opticglass-glasses', url: 'https://opticglass-web.onrender.com/glasses' },
  { name: 'bodyinstitut-home', url: 'https://bodyinstitut.onrender.com/' },
  { name: 'bodyinstitut-services', url: 'https://bodyinstitut.onrender.com/', scrollY: 760 },
  { name: 'futuristcards-landing', url: 'https://futuristcards-web.onrender.com/' },
  { name: 'futuristcards-studio', url: 'https://futuristcards-web.onrender.com/studio' },
];

const browser = await chromium.launch();
let failures = 0;
for (const shot of SHOTS) {
  const page = shot.mobile
    ? await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
    : await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  try {
    // Free Render services can take up to a minute to wake up.
    await page.goto(shot.url, { waitUntil: 'networkidle', timeout: 120000 });
    // Render shows its own "service waking up" page first, then reloads.
    await page.waitForFunction(() => !/APPLICATION LOADING|SERVICE WAKING UP/i.test(document.body.innerText), null, { timeout: 180000 });
    await page.waitForLoadState('networkidle');
    if (shot.demo) {
      await page.getByTestId('demo-button').click();
      await page.waitForURL(/dashboard/, { timeout: 90000 });
      await page.waitForLoadState('networkidle');
    }
    await page.waitForTimeout(3000);
    if (shot.wait) await page.waitForTimeout(shot.wait);
    if (shot.scrollY) {
      await page.evaluate((y) => window.scrollTo(0, y), shot.scrollY);
      await page.waitForTimeout(1500);
    }
    await page.screenshot({ path: `${out}/${shot.name}.jpg`, type: 'jpeg', quality: 80, fullPage: !!shot.fullPage });
    console.log(`saved ${shot.name} (${page.url()})`);
  } catch (error) {
    failures += 1;
    console.error(`FAILED ${shot.name}: ${error.message.split('\n')[0]}`);
  } finally {
    await page.close();
  }
}
await browser.close();
if (failures === SHOTS.length) process.exit(1);
