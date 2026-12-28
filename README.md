# jtporter.dev

Personal site, case studies and resume for JT Porter, live at **[jtporter.dev](https://jtporter.dev)**. It's a static site built with [Astro](https://astro.build), with plain CSS and a little vanilla JavaScript.

![Homepage: portrait, the jt porter name and section menu beside a drag-and-drop booking board](docs/screenshots/home.png)

| Room Matrix demo | Case study |
|---|---|
| ![Booking board with sample data, where a stay turns red because it overlaps a maintenance block](docs/screenshots/room-matrix.png) | ![PowDex case study page](docs/screenshots/case-study.png) |

## What's in it

- **Room Matrix demo:** a small drag-and-drop booking board with sample data. Overlapping stays are rejected.
- **Draggable portrait** that snaps to the page's 32 px grid, which lights up around the cursor.
- **English and Spanish** homepage. The choice is remembered in the browser.
- **Case studies** written in Markdown.
- **Print-ready resume** at `/resume`, and a `/now` page.

## Run it

Needs Node 22, the version the deploy uses.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the built site
```

## Editing content

| To change | Edit |
|---|---|
| Resume and `/now` | `src/data/profile.ts` |
| Homepage (English) | `src/pages/index.astro` |
| Homepage (Spanish) | the `ES` strings in `src/scripts/home.js`, matched by `data-i18n` key |
| Case studies | `src/pages/work/*.md`, with images in `public/work/` |
| Colors and fonts | `src/styles/tokens.css` |

The homepage doesn't read from `profile.ts`, so a job change needs an edit in both places.

For a PDF resume, open `/resume` and use the browser's "Save as PDF".

## Project layout

```text
src/data/profile.ts    resume and /now content
src/layouts/           Base (head, header, shared styles) and CaseStudy
src/pages/             homepage, /now, /resume and /work/*
src/scripts/           grid.js (background grid), home.js (homepage behavior)
src/styles/            design tokens and homepage styles
public/                favicons, CNAME and case study images
docs/screenshots/      images for this README
```

## Deploying

Pushes to `main` build and deploy to GitHub Pages through `.github/workflows/deploy.yml`.
In the repo settings, set **Pages → Source** to **GitHub Actions**. `public/CNAME` holds the custom domain.
