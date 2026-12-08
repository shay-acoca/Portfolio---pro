<div dir="rtl">

# Shay Acoca — פורטפוליו

[English](README.md) · [Français](README.fr.md) · **עברית**

[![CI](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/Portfolio---pro/actions/workflows/ci.yml)

הפורטפוליו שלי כמפתח. הוא מציג שבעה פרויקטים שעלו לאוויר, כל אחד עם דמו מוקלט, חקר מקרה, הטכנולוגיות ומגבלות שנאמרות בכנות. הוא זמין באנגלית, צרפתית, עברית ורוסית.

**באוויר:** https://shay-acoca.onrender.com (זמין תמיד). גרסת השרת, עם עמוד הניהול, רצה גם ב-https://portfolio-pro-1-27wk.onrender.com.

## מה הוא עושה

- כרטיס לכל פרויקט, עם סרטון קצר שהוקלט מהאתר החי, קישור לדמו, קישור לקוד (או "זמין לפי בקשה" למאגרים פרטיים) ועמוד חקר מקרה.
- מסכי פתיחה שמעירים את השרתים החינמיים של הדמואים לפני שהם נפתחים.
- עמוד קורות חיים עם קבצים באנגלית ובצרפתית.
- עמוד ניהול להודעות יצירת קשר (רק בגרסת השרת, מוגן בסיסמה ובהגבלת ניסיונות).

## טכנולוגיות

Next.js 15 ‏(App Router), ‏React 19, ‏TypeScript, ‏Tailwind CSS, ‏Framer Motion, ‏MongoDB (הודעות יצירת קשר), ‏Playwright, ‏Jest, ‏Lighthouse CI, ‏GitHub Actions, ‏Render.

## איך זה עובד

- `content/projects.ts` מכיל את כל הפרויקטים: טקסטים בארבע שפות, טכנולוגיות, קישורים ומדיה. סדר הכרטיסים הוא סדר המערך.
- `content/ui.ts` ו-`content/site.ts` מכילים את טקסטי הממשק.
- `scripts/record-demos.mjs` מקליט את סרטוני הדמו מהאתרים החיים בעזרת Playwright. תהליך העבודה `Demo videos` מריץ אותו לפי דרישה.
- שתי גרסאות בנייה:
  - `npm run build` הוא השרת המלא, עם עמוד הניהול ונתיבי ה-API.
  - `npm run build:static` הוא האתר הציבורי כקבצים סטטיים, לאירוח שלא נרדם אף פעם.

## הרצה מקומית

</div>

```bash
npm ci
cp .env.example .env.local     # MONGODB_URI and ADMIN_PASSWORD, only for the admin page
npm run dev                    # http://localhost:3000
```

<div dir="rtl">

## בדיקות

</div>

```bash
npx tsc --noEmit
npm test
npm run build && npx playwright test
npm run build:static
```

<div dir="rtl">

הבדיקות עוברות על כל עמוד בארבע שפות וברוחבים 320–2560 פיקסלים, על הקישורים ועל קובצי קורות החיים. ה-CI מריץ גם Lighthouse; הציונים האחרונים נמצאים ב-`docs/lighthouse.json`.

## מגבלות ידועות

- הדמואים רצים על שרתים חינמיים, שעשויים לקחת עד דקה להתעורר.
- התרגום לרוסית מכסה את הממשק ואת טקסטי הפרויקטים, אבל קורות החיים קיימים רק באנגלית ובצרפתית.

## איך עבדתי

אני מחליט על התוכן, המבנה והעיצוב, ובודק כל דבר שעולה לאוויר. עוזרי קוד מבוססי AI ‏(Claude) עוזרים לכתוב את הקוד, את הבדיקות ואת סקריפטי ההקלטה.

© 2026 Shay Acoca, כל הזכויות שמורות.

</div>
