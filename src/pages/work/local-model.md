---
layout: ../../layouts/CaseStudy.astro
title: A faster local model on an 8 GB GPU
company: Home lab
years: 2026
back: /#ai
summary: I got a 13 GB model running well on a gaming PC with 8 GB of video memory, raised its speed 41% without losing quality, and connected it to my agents.
role: Engineer
stack: llama.cpp, GGUF quantization, CUDA, PowerShell, Python
result: 13.8 → 19.4 tokens per second
published: "2026-12-17"
updated: "2026-12-27"
---

## The goal

I wanted to know how far a local model could go on hardware I already own: a gaming PC with an RTX 5060 Ti (8 GB), a Ryzen 5 5600X, and 32 GB of RAM. The model file is 13 GB, so it can't fit on the GPU. Part of it has to run from system memory.

## How I tested

I treated it like a performance problem at work.

- **One change at a time**, with control runs mixed in, because the machine's speed drifts by up to 10% between runs.
- **Quality gates before speed.** A change only counted if the model still passed a recall test, stayed within 1% on perplexity, and scored 19 or 20 out of 20 on a fixed prompt set.
- **Every run was logged**, including the ones that failed.

## What worked

Decode speed went from **13.8 to 19.4 tokens per second**, a 41% gain, using 7.0 of the 8 GB of video memory. Perplexity moved by 0.24%.

The gain came from choosing which layers run on the GPU and shrinking the batch so nothing spilled into shared memory.

## What didn't

- A smaller quantization was faster but failed the 1% quality gate.
- A draft-model speed-up (DSpark) ran slower, at 9.5 tokens per second, because only 21% of its guesses were accepted.
- Filling the video memory to 95% froze the whole PC.

I also measured why it tops out. Decode is limited by how fast system memory can be read, which puts the ceiling near 24 tokens per second on this machine. The tuned setup reaches about 80% of that.

## Putting it to work

The model runs behind an API key on my home network, served through an OpenAI-compatible API, with a watchdog that stops it before video memory runs out and a desktop switch that frees the GPU for games.

I connected it to Hermes Agent as a local provider. That taught me what the benchmark didn't: an agent's system prompt and tools need far more context than a chat does, so the server's context window and the agent's compression settings have to be set together.

## What I learned

- Measure the ceiling first. It tells you when to stop tuning.
- Speed means nothing without a quality gate next to it.
- A model that works in chat can still fail as an agent. Context size is the first thing to check.
