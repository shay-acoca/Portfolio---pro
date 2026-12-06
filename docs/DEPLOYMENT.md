# Deployment

- **Now:** Render free web service `Portfolio---pro-1`. It builds `npm install; npm run build`, starts with `npm run start`, and deploys automatically from `main`. URL: https://portfolio-pro-1-27wk.onrender.com. The free plan sleeps after 15 minutes, so the first visit can take about a minute.
- **Target:** Vercel Hobby, which allows a personal, non-commercial portfolio. The Vercel team "projet" has been paused since December 2026: every deployment answers 402. Only the account owner can reactivate it for free (Billing → Hobby, or Support). Then:
  1. reconnect the `portfolio-pro-2026` project to `shay-acoca/Portfolio---pro`;
  2. set `NEXT_PUBLIC_SITE_URL` to the new URL;
  3. update the GitHub "Website" link;
  4. stop the Render service.
- **Environment:** `MONGODB_URI` is used only by the contact, comments and admin API routes. `NEXT_PUBLIC_SITE_URL` sets the canonical URLs and the sitemap.
- **Cost:** 0 ₪ a month.
