---
layout: ../../layouts/CaseStudy.astro
title: A new site for photographer Michael Biggins
company: Pixel Peak Labs
years: 2026
summary: Michael Biggins shoots cars, motorcycles and the outdoors for brands like Toyota, Rivian and Royal Enfield. I designed and built his new portfolio, and he can update it himself.
role: Design and engineering
stack: Astro, TypeScript, Sanity, Motion, Cloudflare
result: Design brief to live site in 31 days
published: "2026-12-28"
updated: "2026-12-28"
description: "I designed and built mikebiggins.com for photographer Michael Biggins: a film-style opening, 33 photo projects and a CMS he can update himself. Live in 31 days."
---

<figure>
  <img src="/work/mike-biggins/home.webp" srcset="/work/mike-biggins/home-800.webp 800w, /work/mike-biggins/home-1200.webp 1200w, /work/mike-biggins/home.webp 1760w" sizes="(max-width: 46rem) 92vw, 44rem" width="1760" height="1100" alt="Michael Biggins homepage: a full-screen film still of a rider and motorcycle casting long shadows on orange ground, with buttons to watch the reel, see the work or email" />
  <figcaption>The homepage opens on his own films, full screen.</figcaption>
</figure>

## The problem

Michael’s work is cinematic and full of motion, and he wanted a site that felt the same way. Photo and film had to carry equal weight, and he needed to add new work without calling a developer.

## What I did

- **Started with choices.** I built three clickable design directions. Michael picked one, then we shaped it together: black and white, a typewriter face for the details, and his pictures as the only color.
- **Made an opening worth watching.** His initials type themselves in, then 16 quick cuts of his work run behind them until the last one becomes the homepage. You can skip it.
- **Hid a camera in the scroll.** A small aperture sits at the edge of the page. It’s wide open at f/1.8 at the top and closes to f/16 by the time you reach the bottom.
- **Gave films their own room.** The Motion page is laid out like an editing timeline. Drag across a clip to scrub through it, or click to play.
- **Handed over the keys.** Michael adds photos, films and stories in Sanity, a content editor built into the site. When he publishes, the site rebuilds itself.

<figure>
  <img src="/work/mike-biggins/opening.webp" srcset="/work/mike-biggins/opening-800.webp 800w, /work/mike-biggins/opening-1200.webp 1200w, /work/mike-biggins/opening.webp 1760w" sizes="(max-width: 46rem) 92vw, 44rem" width="1760" height="1100" loading="lazy" alt="Opening screen with the initials M.B. and the name Michael Biggins over a black and white photo of a vintage race car" />
  <figcaption>One of the 16 cuts in the opening.</figcaption>
</figure>

<figure>
  <img src="/work/mike-biggins/photo.webp" srcset="/work/mike-biggins/photo-800.webp 800w, /work/mike-biggins/photo-1200.webp 1200w, /work/mike-biggins/photo.webp 1760w" sizes="(max-width: 46rem) 92vw, 44rem" width="1760" height="1100" loading="lazy" alt="Photo page: numbered projects in white frames on a pale background, including Rhone, Breitling, Toyota, Rivian and Huge Moto" />
  <figcaption>The Photo page, with 33 projects you can filter by type.</figcaption>
</figure>

<figure>
  <img src="/work/mike-biggins/films.webp" srcset="/work/mike-biggins/films-800.webp 800w, /work/mike-biggins/films-1200.webp 1200w, /work/mike-biggins/films.webp 1760w" sizes="(max-width: 46rem) 92vw, 44rem" width="1760" height="652" loading="lazy" alt="Motion page with four film clips side by side on a timeline with timecodes and a playhead" />
  <figcaption>Films on a timeline. The playhead follows your cursor.</figcaption>
</figure>

<figure>
  <div class="pair">
    <img src="/work/mike-biggins/phone-home.webp" width="780" height="1328" loading="lazy" alt="The homepage on a phone, with a film playing behind the buttons" />
    <img src="/work/mike-biggins/phone-shoot.webp" width="780" height="1328" loading="lazy" alt="A Rivian R1T photo project on a phone" />
  </div>
  <figcaption>On a phone: the homepage, and one of the shoots.</figcaption>
</figure>

## How it was built

I wrote the build plan, and [my team of AI agents](/work/agent-team/) turned it into code through 71 merged pull requests, with automated tests on every change. I approved what went live.

Moving off Squarespace was part of the job. All 25 old page addresses forward to their new homes, so existing links and search results keep working, and his email setup stayed as it was.

## The result

The design brief was approved on November 27, 2026, and the site went live on December 28.

Visit [mikebiggins.com](https://mikebiggins.com).
