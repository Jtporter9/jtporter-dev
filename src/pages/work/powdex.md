---
layout: ../../layouts/CaseStudy.astro
title: Building PowDex, a snow forecast for Utah
company: Pixel Peak Labs
years: 2026
summary: PowDex is a free 15-day snow forecast for Utah ski resorts. I designed it, built it and run it, and it checks its own forecasts against measured snow.
role: Design, frontend, data and hosting
stack: Next.js, TypeScript, Tailwind, Python, Postgres
result: 17% smaller next-day miss in testing
---

## The problem

I grew up skiing and snowboarding, and every snow app seems to have its own number. It's hard to tell why, or which one to trust.

Weather models mostly agree on how much water will fall. Apps disagree on how many inches of snow that water becomes. I wanted a forecast that handled that step carefully, explained itself, and was free.

## What I did

- **Built the whole thing.** Python workers collect forecasts from the National Weather Service and five weather models, plus mountain station readings. A Next.js app turns them into 15 days of snow for 15 Utah resorts. It installs on a phone like an app and still shows your last forecast offline.
- **Turned water into snow.** PowDex works out how light or heavy the snow will be from the temperature during the storm, then shows a low, likely and high amount.
- **Made it grade itself.** It scores its forecasts against measured snow. A weekly job adjusts the math only when the change also wins on weeks it wasn't tuned on. That job is plain statistics, not AI.
- **Kept it quick.** Switching between a resort's tabs is now **3 to 6 times faster**, with no trip back to the server.

## The result

I replayed this season's archived forecasts against measured snow. Averaging three forecasts instead of using one cut the typical next-day miss on snowy days from **1.97 to 1.63 inches** across 15 resorts, so that's what PowDex uses for the first week. It didn't help everywhere: Sundance got worse.

It's live and free, with no account. [Try PowDex](https://powdex.app).
