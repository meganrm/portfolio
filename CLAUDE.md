# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build (static export, 14 pages)
npm start        # serve production build
```

## Project structure

Next.js 14 App Router, TypeScript, plain CSS (no CSS modules, no Tailwind).

```
app/
  globals.css              # ALL styles — design tokens + component classes
  layout.tsx               # root layout: Nav + Footer wrap every page
  page.tsx                 # home: hero, work grid, Currently/Also/Background row
  work/[slug]/page.tsx     # project detail (4 projects, statically generated)
  writing/page.tsx         # writing index
  writing/[slug]/page.tsx  # individual post (4 posts, statically generated)
  about/page.tsx           # about + CV

components/
  Nav.tsx                  # "use client" — scroll state + usePathname active links
  Footer.tsx               # static — teal "Say hello." block
  Mark.tsx                 # brand SVG (cell-cluster monogram)
  WorkCard.tsx             # image, title, one metadata line
  ImagePlaceholder.tsx     # one flat brand color until a real image exists
  ScrollToWorkButton.tsx   # "use client" — smooth-scrolls to #work

data/
  projects.ts              # PROJECTS array — 4 projects with all body copy
  posts.ts                 # POSTS array — 4 posts with all body copy

public/
  mark.svg                 # cell-cluster brand mark (also inline in Mark.tsx)
```

## Design system

All design tokens live in `app/globals.css` as CSS custom properties. Always reference semantic tokens (`--fg`, `--surface`, `--primary`) rather than raw scale values (`--mustard-400`).

The source of truth is the "Riel-Mehan Studio — Design System" artifact. Keep pages quiet so the work carries them.

**Colors:** Mustard and teal are the only interface colors, on warm cream `#F6EFE1` with ink `#211E1A` text. Mustard-400 for the primary button and active nav underline (ink text on it, never white). Teal-500 for links and focus; teal-600 for the footer block with a mustard-300 headline. Terracotta and sage are for illustration only. At most one color block per section.

**Fonts:** Bricolage Grotesque 600 for headings, Hanken Grotesk for everything else. JetBrains Mono for code only. No italics or serif accents. Loaded from Google Fonts via `@import` at the top of `globals.css`.

**Voice:** First person, plain, sentence case, no emoji. Metadata is plain text in `--ink-2`, separated by a middle dot (`2025 · React · Mapbox`).

**Leave out:** eyebrow labels above headings, tags/pills on cards, callout boxes and coloured left borders, gradients and grain, decorative cell clusters beyond the logo and the work-card hover dots, hover lifts and sliding rows. Apart from the work-card dots, hover changes color only.

**Image slots:** `<ImagePlaceholder>` are drop-in targets — replace with `<Image>` from `next/image` once real assets exist.

## Adding content

- New project: add an entry to `data/projects.ts`. Route `/work/[slug]` is generated from the `id` field.
- New post: add an entry to `data/posts.ts`. Route `/writing/[slug]` is generated from the `id` field.
- No rebuild config needed — `generateStaticParams` reads directly from the data arrays.
