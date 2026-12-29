# AGENTS.md

## Development

- Use the pnpm version pinned in `package.json` (10.0.0) and Node.js 20.9+. `pnpm dev` starts Next and the UnoCSS watcher together. `pnpm build` generates CSS before building Next. With dependencies installed but no pnpm on PATH, run `npm run unocss:build` before `npm exec -- next dev` and regenerate CSS after utility changes.
- `pnpm test` runs lint, then TypeScript; there is no unit test suite. Use `pnpm check-lint` (not `pnpm lint`, which calls the removed `next lint` command) and `pnpm check-types` independently when checking a change. Both also work via `npm run` with dependencies installed.
- Production builds skip type-checking. The existing type-check failures are missing data modules for the intentionally hidden Achievements and Certifications sections and the `developer-icons` `PostgreSQL` export. Keep the hidden sections disabled in `app/page.tsx`.
- ESLint and Prettier settings live in `package.json`. For a focused formatting check, use `pnpm exec prettier --check <paths>`; `pnpm format` rewrites the whole tree.

## Editing the site

- `app/page.tsx` assembles the single English landing page. Edit shared copy in `constants/SITE_TEXT.ts`; its first About paragraph also supplies the SEO description in `app/layout.tsx`. Legacy `/en`, `/ru`, and `/kk` redirect to `/`. Keep the canonical `www.mecheyev.xyz` host consistent across `app/layout.tsx`, `app/sitemap.ts`, and `next.config.js`.
- Work, experience, and education entries live in `constants/*_DATA.ts`. Adding a project also requires adding its card to `components/home-page-sections/Works.tsx`, which sets grid placement and live URLs. Import project images from `public/works/` and keep explicit `sizes` on `next/image`. Dates use `YYYY-MM`; an omitted end means “Present.”
- Utilities and icon classes are UnoCSS, with custom rules in `uno-rules.cjs` and Radix aliases such as `base` (slate) and `accent` (cyan). Class names must appear in full in a `.tsx` file or be safelisted in `uno.config.cjs`. Never edit generated, gitignored `styles/uno.css`.
- The inline `components/ui/reveal-script.ts` runs before hydration. Use `ScrollReveal` or `RevealGroup` for section entrances and `suppressHydrationWarning` on new section roots and reveal tiles that the script mutates. Use CSS transitions for entrances that must finish; `[data-offscreen]` pauses CSS animations.
- To avoid iOS Safari memory crashes, keep repeated/card transforms 2D (`uno.config.cjs` strips 3D transform utilities), skip large blur surfaces on touch devices, and reuse the tiled WebP grain in `public/static/` instead of live SVG noise. Keep `fetchPriority="low"` on below-the-fold plain images to avoid eager preloads.

See `CLAUDE.md` for details on the signature, footer animation, and Conventional Commit scopes.
