---
layout: ../../layouts/CaseStudy.astro
title: Detent, my own design system
company: Pixel Peak Labs
years: 2026 to 2027
summary: Detent is a free set of 73 React components I design, build and use on real projects. It has one rule. Every control should feel like it clicks into place.
role: Design, direction and testing
stack: React, TypeScript, CSS, React Aria, Playwright
result: 73 components, tested in three browser engines
published: "2027-01-01"
updated: "2027-01-01"
---

<figure>
  <img src="/work/detent/dashboard.webp" srcset="/work/detent/dashboard-800.webp 800w, /work/detent/dashboard-1200.webp 1200w, /work/detent/dashboard.webp 1784w" sizes="(max-width: 46rem) 92vw, 44rem" width="1784" height="1160" alt="A studio dashboard built with Detent in its dark theme: figures, a line chart, an invoice table, a calendar and a booking form" />
  <figcaption>A sample dashboard made only from Detent components. You can use a live one at <a href="https://design.jtporter.dev/detent/">design.jtporter.dev/detent</a>.</figcaption>
</figure>

## The problem

Every client site needs the same parts: buttons, menus, forms, charts, a pricing table. I could start from a popular library, but then every site starts to look like that library. I wanted my own parts, with their own feel, that I could recolor for a client in an afternoon.

## What I did

- **Picked one idea and held to it.** A detent is the click stop in a dial, the point where a control tells you it has moved. So a press squeezes and springs back, and a highlight slides to whatever you picked. Nothing has fake depth.
- **Threw out my first versions.** The early buttons looked too 3D and the colors were too harsh. I made the controls flat, toned the colors down, and changed the typeface.
- **Checked the contrast with numbers.** Six palettes, light and dark, and eleven accent colors all pass the same limits.
- **Didn't reinvent the hard parts.** Menus, selects and date pickers run on Adobe's React Aria, because keyboard and screen reader support there is hard to get right alone.
- **Built with Claude.** I set the direction, judged every look, and made the decisions. Claude wrote much of the code and the tests.

## What testing found

Everything passed in Chrome's engine. Then I ran the same tests in Safari's engine and found a real bug: if you clicked a filled search box and typed, your letters landed in the middle of the old text. The same round turned up an avatar that could get stuck on a broken photo, and a drag that could land one place off. All three are fixed, and every change now runs in three engines.

## Where it is now

Detent is open source under the MIT license. [Try the components](https://design.jtporter.dev/detent/components/), read the [design style](https://design.jtporter.dev/detent/docs/style/), or [see the code](https://github.com/Jtporter9/detent-design). I still need to test it with a screen reader on a real iPhone before I call it 1.0.
