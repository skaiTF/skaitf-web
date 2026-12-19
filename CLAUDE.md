# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start development server at localhost:3000
pnpm build      # Production build
pnpm start      # Run production build
pnpm lint       # Run ESLint
```

## Architecture

Next.js 16 portfolio site (App Router, React 19) with a dark photo background (`public/bg.jpg`). The home page is a hero followed by scroll sections — About, Projects, Stats, Experience & Skills, Contact — and a footer. There is also a Markdown blog at `/blog`, a hidden `/secret` page (a canvas mini-game) and one API route.

- `app/page.tsx` — home page, marked `"use client"`. Holds the `projects`, `experience` and `skillGroups` arrays (edit content here). Uses Framer Motion for entrance animations.
- `app/layout.tsx` — root layout: self-hosted Nunito (`next/font/local`, `app/fonts/Nunito-latin.woff2`) as the sans font, Geist Mono (`next/font/google`) as mono, metadata, and the `Background` photo and `Header` rendered on every page.
- `app/globals.css` — Tailwind v4 (`@import "tailwindcss"` + `@theme inline`), theme CSS variables (`--accent: #fe769c`, ground/panel colours), the HUD classes, the bounce keyframe, and a `prefers-reduced-motion` block.
- `app/components/`
  - `Section.tsx` — animated section wrapper with id and title; nav links target these ids.
  - `Header.tsx` — fixed nav with mobile menu; highlights the section in view via IntersectionObserver.
  - `ProjectCard.tsx`, `ExperienceCard.tsx`, `SkillTag.tsx` — content cards and tags.
  - `ContributionGraph.tsx` (`useContributions` hook) and `Heatmap.tsx` — GitHub contribution heatmap in the Stats section.
  - `Background.tsx` — fixed full-screen `next/image` of `public/bg.jpg`.
  - `Deer.tsx` — deer glyphs: `DeerMark` (header logo) and `Antler` (section headings).
- `app/api/github/route.ts` + `app/lib/github.ts` — fetch GitHub contributions via the GraphQL API, cached for an hour. Needs `GITHUB_TOKEN`; returns 503 without it.
- `app/blog/` + `app/lib/blog.ts` — blog. Posts are `content/blog/<slug>.md` with `title`, `date` (YYYY-MM-DD) and optional `description` front matter, parsed with `gray-matter` and rendered with `marked`; files starting with `_` are skipped. Pages are static (`generateStaticParams`). Post body styles are `.blog-content` in `globals.css`.
- `app/secret/page.tsx` — password-gated game (`NEXT_PUBLIC_SECRET_PASSWORD`, Press Start 2P font).

## Key conventions

- Tailwind v4 is used (PostCSS-based, `@import "tailwindcss"` syntax — not the v3 `@tailwind` directives). Theme colours are exposed as utilities via `@theme inline` (e.g. `text-accent`).
- All interactive/animated components use `"use client"` since Framer Motion requires it.
- Shared visual styles live in `globals.css`: `.hud-panel` (static panel), `.hud-card` (interactive card with hover bar), `.hud-tag` / `.skill-icon` (skill tags), `.hud-bar` (header), `.section-underline`. Extend these there rather than via inline Tailwind.
- Icons come from `lucide-react` (skill icons from Simple Icons URLs); animations from `framer-motion`.
- Env vars: `GITHUB_TOKEN` (server, for the Stats graph), `NEXT_PUBLIC_SECRET_PASSWORD` (`/secret`).

## Rules for AI Agents
### DO
- Help the human contributor understand code and debug issues
- Suggest improvements that follow existing patterns in the codebase
- Write tests for new and existing functionality

### DON'T
- Generate entire pull requests autonomously
- Open issues based on static analysis without human verification
- Refactor code without prior discussion with maintainers
- Add new dependencies without justification
- Introduce patterns that don't already exist in the codebase without discussion
- Submit code that the human operator cannot explain or modify
- Proactively create documentation or markdown wrap-up files after completing unrelated tasks

Keep replies concise and professional, without emojis, unnecessary affirmations, or explanations of obvious points.