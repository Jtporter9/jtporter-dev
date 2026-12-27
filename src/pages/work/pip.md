---
layout: ../../layouts/CaseStudy.astro
title: Pip, a voice AI receptionist
company: Pixel Peak Labs
years: 2026
back: /#ai
summary: I built a voice agent that answers a real phone line for small businesses and books appointments, and I picked its model and its voice by testing them, not by guessing.
role: Founder and engineer
stack: Python, Pipecat, Twilio, Deepgram, Claude Haiku, Speechify, Cloudflare Workers
result: Live on a real phone number
published: "2026-12-17"
updated: "2026-12-24"
description: "How I built Pip, a voice AI agent that answers a real phone line and books appointments, and tested seven models to pick its brain."
---

<figure>
  <img src="/work/pip/hero.webp" srcset="/work/pip/hero-800.webp 800w, /work/pip/hero-1200.webp 1200w, /work/pip/hero.webp 1760w" sizes="(max-width: 46rem) 92vw, 44rem" width="1760" height="1118" alt="Pip product page with the headline Your phone rings. Pip picks up, beside a phone showing a sample call that ends in a booking" />
  <figcaption>The Pip product page, with a sample call.</figcaption>
</figure>

## The problem

A small shop loses work every time the phone rings and nobody can pick up. Human answering services cost several times what an AI one does.

I wanted a receptionist that sounds natural, answers fast, books the job itself, and costs little enough to sell for a low monthly price.

## What I built

Pip is a streaming voice pipeline built on **Pipecat**. A call comes in through Twilio, Deepgram turns speech into text, Claude Haiku decides what to say and which tool to call, and Speechify speaks the reply.

- **It books, moves, and cancels appointments** with tools. Each booking is a single all-or-nothing step, so two callers can't take the same slot.
- **One bot, many trades.** Each business is a profile file: services, hours, intake questions, safety rules, and tone. An auto shop and an electrician run on the same code.
- **It reads details back** before it writes anything, and it only states facts that are in the business's own file.
- **Guardrails are in code.** Pip says it's an AI in the first sentence, calls are capped in length and per caller per day, and demo links are single use.
- **177 tests** cover the booking logic, profiles, and call flow.

<figure>
  <img src="/work/pip/demo.webp" srcset="/work/pip/demo-800.webp 800w, /work/pip/demo-1200.webp 1200w, /work/pip/demo.webp 1760w" sizes="(max-width: 46rem) 92vw, 44rem" width="1760" height="776" loading="lazy" alt="Sample Pip call about a leaking sink next to the booking recap with customer, job, address and time" />
  <figcaption>Sample screens: a call on the left, and the booking recap the shop gets on the right.</figcaption>
</figure>

## Picking the model

I ran a bake-off instead of picking by reputation: **7 models, 17 call scenarios, two runs each**, with a simulated caller and a Claude judge.

| Model | Result |
|---|---|
| Claude Haiku 5.5 | About 97% correct, about 0.7 seconds to first words, about $0.0026 per call |
| Claude Sonnet 5.5 | About 100% correct and more natural, about $0.05 per call |
| Others | Cost more for no gain, or transferred routine bookings by mistake |

Haiku became the default at roughly a twentieth of Sonnet's cost per call. Sonnet stays as the premium option.

## Picking the voice

Latency matters more than polish on a phone call. I measured the median time to first audio for five providers over 36 runs each, and dropped anything over 400 ms.

- Results ranged from **144 ms to 859 ms**.
- I then listened to each one as 8 kHz phone audio, because a voice that sounds good in a browser can sound flat on a phone line.
- The winners were two Speechify voices at about 150 to 190 ms.

## What I learned

- A one-second end-of-turn wait feels natural. Three seconds feels broken.
- A filler line played on a timer talks over the real answer. It has to cancel when the model starts responding.
- Very short replies sound flat from some voices, so Pip joins a one-word sentence to the next one before speaking it.

You can have Pip call you from [its product page](https://pixelpeaklabs.dev/phone-receptionist/).
