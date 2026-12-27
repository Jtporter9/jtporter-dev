---
layout: ../../layouts/CaseStudy.astro
title: One memory for every agent
company: Open source
years: 2026
back: /#ai
summary: I built a self-hosted memory that every AI I use reads and writes the same way, then open-sourced the whole setup so anyone can run their own.
role: Designer and builder
stack: MCP, Basic Memory, Docker, Proxmox, Tailscale, Cloudflare Tunnel and Access, git, gitleaks
result: Public on GitHub, MIT license
published: "2026-12-17"
updated: "2026-12-17"
---

## The problem

Every AI tool keeps its own memory, and none of them share. What I told one assistant in the morning, my coding agents didn't know in the afternoon.

I wanted one private knowledge base that every agent could use, that I could read myself, and that wasn't tied to one vendor.

## What I built

The memory is plain Markdown files served over **MCP** by [Basic Memory](https://github.com/basicmachines-co/basic-memory), running in Docker on a small Proxmox server at home. Claude, Claude Code, my Hermes agents, and other assistants all connect to the same server. I browse the same files in Obsidian.

- **Three endpoints, three levels of trust.** My own agents get read and write. Outside agents get a read-only view or a scratch area only.
- **No agent can delete a note.** A fact that stops being true is marked as replaced, with what replaced it and when.
- **Private by default.** My own devices reach it over Tailscale. Web and phone clients go through a Cloudflare Tunnel with a login in front.
- **Every change is saved.** Git snapshots the files every 15 minutes with who made the change, and a secret scan runs before each commit.

## The nightly job

Memory that only grows gets worse. Each night a job I call Acclimatize reads the day's session notes and cleans up.

- It merges duplicates and retires stale facts.
- It records lessons that apply to every agent.
- It refreshes a ten-line brief on each topic, so an agent can start with the short version.
- It proposes its own edits to my notes as a **pull request**, which I approve from my phone.

## Open source

I published the setup as [agent-memory-stack](https://github.com/Jtporter9/agent-memory-stack): the server config, the backup and scan scripts, the nightly job, the agent rules, and a build guide written so an AI agent can follow it step by step.

I also published [mcp-toolbox](https://github.com/Jtporter9/mcp-toolbox), a small Python MCP server that gives my agents research tools (YouTube transcripts, Hacker News, Reddit) and a gateway for private backends. A new tool shows up in every connected client without changing anything on the client. It has [its own write-up](/work/mcp-toolbox/).

## What I learned

- Files, MCP, and git make a better contract than any one vendor's memory API.
- Agents write better notes when the rules are short and every note says who wrote it.
- Give agents a short brief to read first. They spend fewer tokens and make fewer wrong guesses.
