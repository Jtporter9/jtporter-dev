---
layout: ../../layouts/CaseStudy.astro
title: Building my own MCP tools
company: Open source
years: 2026
back: /#ai
summary: I wrote a small MCP server that gives Claude and my agents research tools, then made it reachable from my terminal, the web, and my phone with a login in front.
role: Designer and builder
stack: Python, FastMCP, yt-dlp, Docker, Tailscale, Cloudflare Tunnel and Access (OAuth)
result: Six tools in daily use, public on GitHub
published: "2026-12-17"
updated: "2026-12-17"
---

## The problem

My agents kept running into the same wall. They couldn't read a YouTube video, and they couldn't search Reddit or Hacker News in a way that returned whole threads. Each AI app had its own partial answer, and none of them worked everywhere I work.

I wanted to write a tool once and have it show up in every client I use.

## What I built

[mcp-toolbox](https://github.com/Jtporter9/mcp-toolbox) is one Python server, about 300 lines, that speaks MCP over HTTP and runs in Docker on my home server.

| Tool | What it does |
|---|---|
| `youtube_transcript`, `youtube_search` | Finds videos and returns captions with timestamps, in pages |
| `hackernews_search`, `hackernews_thread` | Searches stories and comments, and returns a full thread |
| `reddit_search`, `reddit_thread` | Searches Reddit and returns a post with its comments |

Adding a tool is one decorated Python function and one deploy command. The new tool appears in every connected client, with nothing to change on the client.

## One server, many backends

The server is also a **gateway**. Any other MCP server I run privately can be listed in a small config file, and its tools are served through the same address and the same login. I use that to reach a separate health-data server without giving it its own public address.

## Reaching it safely

The server has no login of its own, so it only listens on the machine it runs on. Two paths lead to it.

- **From my own devices**, it's served over Tailscale, my private network.
- **From Claude on the web and my phone**, it goes through a Cloudflare Tunnel with an OAuth login in front. A request without a login gets a 401 and no data.

Secrets live in one file on the server. A helper script sets a key without it ever appearing on screen or in shell history.

## What I learned

- **Run it at home.** YouTube blocks most datacenter addresses, and a home connection isn't one.
- **Tools break when the sites change.** The container updates its YouTube library every time it starts.
- **Reddit's own API needs an approval** that personal projects rarely get, so I had to find another data source.
- **An MCP server checks the Host header.** Every hostname a client uses has to be on an allow list, or the request is refused.
- **OAuth needs the client's callback address** on its allow list. Without it, sign-in fails with an error that points nowhere useful.

I use these tools every day, and I published the repo so friends can run their own copy.
