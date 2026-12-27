---
layout: ../../layouts/CaseStudy.astro
title: Contributing to Hermes Desktop
back: /#ai
company: Open source
years: 2026
summary: Hermes Agent is the open source agent I run every day. I've opened four pull requests on its desktop app, one feature and three bug fixes, and all four are in review.
role: Contributor
stack: Electron, React, TypeScript, Vitest, Playwright
result: 4 open pull requests
published: "2026-12-26"
updated: "2026-12-26"
---

<figure>
  <img src="/work/hermes-desktop/drag.webp" srcset="/work/hermes-desktop/drag-800.webp 800w, /work/hermes-desktop/drag-1200.webp 1200w, /work/hermes-desktop/drag.webp 1280w" sizes="(max-width: 46rem) 92vw, 44rem" width="1280" height="860" alt="Hermes Desktop with a chat being dragged onto a project called Website, which is outlined in blue" />
  <figcaption>Dragging a chat onto a project. The outline shows where it will land.</figcaption>
</figure>

## Why I started

My studio runs on three [Hermes agents](/work/agent-team/), so I notice the rough edges in the tools around them. Hermes is open source, so I started fixing some.

## The feature: drag a chat onto a project

In the redesigned sidebar, filing a chat meant right-clicking and picking a project from a menu, one chat at a time. [My pull request](https://github.com/NousResearch/hermes-agent/pull/176997) lets you drag it there instead, with the same confirmation and Undo as the menu.

- **Built on what was there.** Projects became a new target for the app's existing drag, so there's no second drag system and no new setting.
- **One drop does one thing.** Pressing a chat also starts the list's own reorder drag. A drop on a project is claimed first, so it can't also reorder or unpin the chat.
- **What's outlined is what you get.** The sidebar can scroll or update while you hold a chat, so a drop only counts on the project that's outlined.

<figure>
  <img src="/work/hermes-desktop/moved.webp" srcset="/work/hermes-desktop/moved-800.webp 800w, /work/hermes-desktop/moved-1200.webp 1200w, /work/hermes-desktop/moved.webp 1280w" sizes="(max-width: 46rem) 92vw, 44rem" width="1280" height="860" loading="lazy" alt="The chat has left the list, and a message says Moved to Website with an Undo button" />
  <figcaption>After the drop: the chat is filed, and Undo puts it back.</figcaption>
</figure>

## The fixes

- **[Esc in the command palette](https://github.com/NousResearch/hermes-agent/pull/176717).** Esc in a submenu closed the whole palette. My fix makes it go back one level.
- **[Importing settings after a reset](https://github.com/NousResearch/hermes-agent/pull/176728).** The app said "Config imported" but saved nothing, because it compared the file with an old copy of the settings. My fix rereads the settings after a reset.
- **[Opening a chat by name](https://github.com/NousResearch/hermes-agent/pull/176856).** Typing `/resume` and a chat's name cleared the message box and left you in the old chat. My fix opens the one you asked for.

Each fix comes with tests, and other contributors have checked that all three work.

## Where it stands

All four are open and waiting on the maintainers. None has been merged yet.
