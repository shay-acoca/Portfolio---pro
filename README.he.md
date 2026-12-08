# Shay Acoca — Portfolio

[English](README.md) · [Français](README.fr.md) · **עברית**

[![CI](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml)

<div dir="rtl">

תיק העבודות שלי כמפתח: שבעה פרויקטים באוויר, לכל אחד סרטון שהוקלט מהאתר האמיתי, תיאור מקרה, הטכנולוגיות האמיתיות והמגבלות שלו. באנגלית, צרפתית, עברית ורוסית.

## סקירה

מגייסים מקדישים כמה שניות לתיק עבודות, והרבה דמואים באחסון חינמי ישנים כשלוחצים עליהם. האתר הזה פותר את שתי הבעיות: כל כרטיס מציג סרטון קצר של האפליקציה האמיתית, ומסך השקה מעיר את השרתים לפני שפותחים את הדמו. האתר עצמו סטטי, ולכן אף פעם לא נרדם.

## יכולות עיקריות

- כרטיס לכל פרויקט: סרטון, קישור לדמו, קישור לקוד (או "Private repository — available upon request"), טכנולוגיות ודף תיאור מקרה.
- מסכי השקה שמעירים את השרתים החינמיים של הדמואים לפני שפותחים אותם.
- דף קורות חיים באנגלית ובצרפתית.
- ארבע שפות, עם פריסה מימין לשמאל לעברית.
- דף ניהול להודעות יצירת קשר, רק בגרסת השרת.

## טכנולוגיות

</div>

<p><img src="https://skillicons.dev/icons?i=ts,react,nextjs,tailwind,nodejs,mongodb,jest,githubactions" alt="TypeScript, React, Next.js, Tailwind CSS, Node.js, MongoDB, Jest, GitHub Actions" height="40"></p>

<div dir="rtl">

| שכבה | טכנולוגיות |
| --- | --- |
| אתר | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion |
| גרסת שרת | Route handlers של Next.js, MongoDB (Mongoose) להודעות יצירת קשר |
| בדיקות וכלים | Playwright, Jest, Lighthouse CI, GitHub Actions |
| אחסון | אתר סטטי ב-Render (האתר הציבורי), שירות ווב ב-Render (גרסת השרת) |

## איך זה עובד

1. **תוכן.** `content/projects.ts` מכיל את כל הפרויקטים: טקסטים בארבע שפות, טכנולוגיות, קישורים ומדיה. סדר המערך הוא סדר הכרטיסים. `content/ui.ts` ו-`content/site.ts` מכילים את טקסטי הממשק.
2. **דפים.** Next.js מייצר את דף הבית, דף תיאור מקרה לכל פרויקט ודף קורות החיים. `npm run build:static` מייצא אותם כקבצי HTML.
3. **סרטונים.** `scripts/record-demos.mjs` פותח כל אתר חי עם Playwright, עובר תרחיש קצר ומקליט אותו. ה-workflow‏ "Demo videos" מריץ אותו לפי דרישה ושומר את התוצאות במאגר.
4. **ניהול (גרסת שרת).** `POST /api/auth` משווה את הסיסמה בזמן קבוע ומגביל ניסיונות. נתיבי יצירת הקשר בודקים את אותה סיסמה לפני שהם מחזירים הודעות מ-MongoDB.

## ארכיטקטורה

</div>

```
app/              pages (home, projects/[slug], launch/[app], resume), robots, sitemap
app/api, app/admin   server build only: auth and contact routes, admin page
components/site/  hero, showcase cards, demo video player, navigation
content/          projects, interface texts, site settings
lib/              translations, security helpers (constant-time compare, rate limit)
scripts/          static build, demo recording
public/           videos, posters, screenshots, CV files
```

<div dir="rtl">

`scripts/build-static.mjs` מזיז את `app/api` ו-`app/admin` הצידה בזמן הבנייה הסטטית ומחזיר אותם אחר כך.

## הרצה מקומית

</div>

```bash
npm ci
cp .env.example .env.local     # MONGODB_URI and ADMIN_PASSWORD, only needed for the admin page
npm run dev                    # http://localhost:3000
npm run build:static           # static site in out/
```

<div dir="rtl">

## בדיקות

</div>

```bash
npx tsc --noEmit
npm test                                  # 2 Jest unit tests
npm run build && npx playwright test      # 20 Playwright tests: every page in 4 languages, 320–2560 px, links, CV files
```

<div dir="rtl">

ה-CI מריץ בדיקת טיפוסים, build, את סוויטת Playwright, ‏Lighthouse והייצוא הסטטי בכל push. בדיקות Jest רצות מקומית.

## מצב הפרויקט

**באוויר ומתוחזק.** אני מחליט על התוכן, המבנה והעיצוב, ובודק כל דבר שעולה לאוויר. עוזרי קוד מבוססי AI עוזרים לי לכתוב את הקוד, הבדיקות וסקריפטי ההקלטה.

מגבלות ידועות: הדמואים רצים על שרתים חינמיים שיכולים לקחת עד דקה להתעורר, וקורות החיים קיימים באנגלית ובצרפתית בלבד.

## דמו חי

**https://shay-acoca.onrender.com** (אתר סטטי, תמיד זמין)

מאגר פרטי · © 2026 Shay Acoca, כל הזכויות שמורות.

</div>
