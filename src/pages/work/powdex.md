---
layout: ../../layouts/CaseStudy.astro
title: Building PowDex, a snow forecast for Utah
company: Pixel Peak Labs
years: 2026
summary: PowDex is a free 15-day snow forecast for Utah ski resorts. I designed it, built it and run it, and it checks its own forecasts against measured snow.
role: Design, frontend, data and hosting
stack: Next.js, TypeScript, Tailwind, Python, Postgres
result: 17% smaller next-day miss in testing
published: "2026-12-24"
updated: "2026-12-24"
---

<figure>
  <img src="/work/powdex/forecast.webp" srcset="/work/powdex/forecast-800.webp 800w, /work/powdex/forecast-1200.webp 1200w, /work/powdex/forecast.webp 1784w" sizes="(max-width: 46rem) 92vw, 44rem" width="1784" height="1774" alt="PowDex chart for Alta showing 10 days of measured snow and 15 days of forecast snow, with the hour blocks for Friday, Dec 25 below it" />
  <figcaption>Alta on Dec 24, 2026: measured snow on the left, the forecast on the right. Dashed bars are the less certain days.</figcaption>
</figure>

## The problem

I grew up skiing and snowboarding, and every snow app seems to have its own number. It's hard to tell why, or which one to trust.

Weather models mostly agree on how much water will fall. Apps disagree on how many inches of snow that water becomes. I wanted a forecast that handled that step carefully, explained itself, and was free.

## What I did

- **Built the whole thing.** Python workers collect forecasts from the National Weather Service and five weather models, plus mountain station readings. A Next.js app turns them into 15 days of snow for 15 Utah resorts. It installs on a phone like an app and still shows your last forecast offline.
- **Turned water into snow.** PowDex works out how light or heavy the snow will be from the temperature during the storm, then shows a low, likely and high amount.
- **Made it grade itself.** It scores its forecasts against measured snow. A weekly job adjusts the math only when the change also wins on weeks it wasn't tuned on. That job is plain statistics, not AI.
- **Kept it quick.** Switching between a resort's tabs is now **3 to 6 times faster**, with no trip back to the server.

<figure>
  <div class="pair">
    <img src="/work/powdex/phone-forecast.webp" width="780" height="1688" loading="lazy" alt="The same snow chart on a phone, with a tab bar at the bottom" />
    <img src="/work/powdex/phone-sources.webp" width="780" height="1688" loading="lazy" alt="Phone screen comparing PowDex's estimate with six other forecasts, from 3.2 to 8 inches" />
  </div>
  <figcaption>On a phone: the snow chart, and each source on its own so you can see where they disagree.</figcaption>
</figure>

## The result

I replayed this season's archived forecasts against measured snow. Averaging three forecasts instead of using one cut the typical next-day miss on snowy days from **1.97 to 1.63 inches** across 15 resorts, so that's what PowDex uses for the first week. It didn't help everywhere: Sundance got worse.

It's live and free, with no account. [Try PowDex](https://powdex.app).
