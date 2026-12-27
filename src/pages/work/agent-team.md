---
layout: ../../layouts/CaseStudy.astro
title: A team of agents that ships real code
company: Pixel Peak Labs
years: 2026
back: /#ai
summary: I run a self-hosted team of Hermes agents that plans, builds, and reviews my studio's website through GitHub. They've merged more than 260 pull requests, and I approve what goes to production.
role: Founder and engineer
stack: Hermes Agent, Claude, GitHub, Discord, Ubuntu Server, systemd, Tailscale, Playwright
result: 260+ merged pull requests
published: "2026-12-17"
updated: "2026-12-26"
description: "How I run a self-hosted team of Hermes AI agents that plans, builds and reviews my studio’s website through GitHub, with me approving releases."
---

## The idea

I'm one person running a studio. I wanted a small engineering team I could direct the way I directed the seven engineers I led at Readeo: set the goal, review the work, and stay out of the middle.

## The setup

Three [Hermes Agent](https://github.com/NousResearch/hermes-agent) instances run on a small Lenovo PC in my basement. Each one is its own Linux user with its own workspace, its own role prompt, and its own service that starts on boot.

- **Topo** plans. It turns an idea into one spec issue and keeps the board current.
- **Bolt** builds. It works on a branch and opens a pull request.
- **Belay** reviews every pull request for bugs, accessibility, and security, in three browser engines.

A fourth agent, **Bandit**, works apart from the team with read-only access and looks for holes in the plans and rules.

## How work moves

The agents never talk to each other in chat. **GitHub is the shared state.** A label on an issue starts the builder, a review comment hands work back, and a passed review merges to a staging branch.

1. Topo writes a spec issue and marks it ready.
2. Bolt builds it in one pull request.
3. Belay reviews it and Bolt fixes what's found.
4. A passed pull request merges to staging by itself, unless it trips the gate.
5. Topo opens one release pull request. Only I merge to main and deploy.

## The gate

Some changes always come to me, and that rule is plain code, not a prompt. A pull request waits for my approval when it:

- changes more than 1,500 lines,
- touches CI workflows, deploy config, dependencies, or environment files,
- or is still failing review after three rounds.

## Making it affordable

A one-week audit showed about **47 million tokens**, mostly from two long chat sessions re-reading their own history. I changed three things.

- **Scripts do the watching.** A script polls GitHub every few minutes and starts a model only when something changed.
- **Models match the job.** Haiku watches and triages, Sonnet builds and reviews, and Opus is called only for the hard parts.
- **Context is compacted** on a threshold and when a session goes idle.

## Results

The agents built and maintain [pixelpeaklabs.dev](https://pixelpeaklabs.dev): **189 tickets written, 269 pull requests opened, 265 merged** at last count.

I run a second team the same way for a paper-trading lab. Three agents propose ideas and write reports, a risk guard written in ordinary code decides, and the hard limits live in a file only I can edit. It trades simulated money only.

## What I learned

- Agents need the same things a human team needs: small tickets, one owner per step, and a record of who did what.
- Put safety rules in code. A prompt is a request. A script is a rule.
- Quiet is a feature. My agents post only questions, problems, and work that's ready for me.
