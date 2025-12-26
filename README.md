# mecheyev.dev

Personal portfolio website built with Next.js (App Router), TypeScript, UnoCSS, Radix UI primitives, and a Markdown → HTML pipeline for the blog.

## Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** UnoCSS + Radix UI Colors preset
- **UI primitives:** Radix UI
- **Animation:** Framer Motion + Motion
- **Content:** Markdown in `_posts/` with `gray-matter` and a `remark`/`rehype` pipeline (GFM, slugs, autolinked headings, raw HTML)

## What’s inside

- Home page sections under `components/home-page-sections/`
- Blog routed under `app/blog/` and backed by Markdown posts in `_posts/`
- Shared UI components under `components/ui/`
- Assets under `public/` (icons, images, fonts, locales)

## Getting started

### Prerequisites

- Node.js (recommended: latest LTS)
- pnpm (this repo uses `pnpm-lock.yaml`)

### Install

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

This runs **two processes**:

- UnoCSS in watch mode (writes to `styles/uno.css`)
- Next.js dev server

If you want Turbo dev mode:

```bash
pnpm dev-turbo
```

## Scripts

- `pnpm dev` — Next.js dev server + UnoCSS watch
- `pnpm dev-turbo` — Next dev (turbo) + UnoCSS watch
- `pnpm build` — UnoCSS build, then `next build`
- `pnpm start` — `next start`
- `pnpm check-types` — TypeScript typecheck (no emit)
- `pnpm check-lint` — ESLint
- `pnpm format` / `pnpm check-format` — Prettier
- `pnpm test` — runs lint + typecheck

## Content (blog posts)

- Posts live in `_posts/` as Markdown.
- The parsing pipeline supports GitHub-flavored Markdown (`remark-gfm`) plus heading slugs and autolinked headings.
- Code-highlighting dependencies (Shiki / `rehype-pretty-code`) are installed but may require wiring into the pipeline depending on your preferred formatting.

Add a new post by creating a new `.md` file in `_posts/` and linking/routing to it from the blog page.

## Project structure

```text
app/                    # Next.js App Router (routes, layouts)
components/             # UI + page sections
constants/              # Static data (works, education, etc.)
lib/                    # Content/data helpers (e.g. Markdown API)
public/                 # Static assets (images, icons, fonts, locales)
styles/                 # global styles + generated UnoCSS output
utils/                  # small utilities (dates, formatting)
_posts/                 # Markdown blog posts
```

## Notes

- `next.config.js` enables `pageExtensions` including `md`/`mdx`.
- Builds currently ignore TypeScript build errors (`typescript.ignoreBuildErrors: true`). If you want stricter CI, flip that to `false` and keep `pnpm check-types` green.

## Deployment

This is a standard Next.js app — deploy to your preferred platform (Vercel, Netlify, or a Node server) using:

- Build command: `pnpm build`
- Start command: `pnpm start`
