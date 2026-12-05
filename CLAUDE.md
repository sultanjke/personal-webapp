# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site for mecheyev.xyz, deployed on Vercel: a single-page Next.js App Router site in TypeScript, styled with UnoCSS + Radix colors, animated with `motion`. Package manager is **pnpm** (pinned via `packageManager` in `package.json`).

## Commands

```bash
pnpm dev            # UnoCSS watcher + next dev (run concurrently)
pnpm dev-turbo      # same, with Turbopack
pnpm build          # unocss:build, then next build (what Vercel runs)
pnpm start          # serve the production build
pnpm test           # check-lint + check-types (there is no unit test suite)
pnpm check-lint     # eslint over ts/tsx/js
pnpm check-types    # tsc --noEmit
pnpm format         # prettier --write . (check-format to only check)
```

`next.config.js` sets `typescript.ignoreBuildErrors: true`, so `next build` will **not** catch type errors. Use `pnpm check-types`. One known error remains: `developer-icons`' `PostgreSQL` export isn't seen by TypeScript 4.8, but it works at runtime.

ESLint (`eslintConfig`) and Prettier (`prettier`) are configured inside `package.json`, not in separate files.

## Styling pipeline (the non-obvious part)

- **UnoCSS generates all utility and icon classes.** The UnoCSS CLI scans `**/*.tsx` and writes `styles/uno.css` (gitignored, generated). `app/layout.tsx` imports it. If classes are missing, the watcher isn't running. Start with `pnpm dev`, not `next dev` alone. There's no Tailwind and no PostCSS config. `tailwind-merge` is only used inside `cn()` (`utils/utils.ts`).
- Config: `uno.config.cjs` (presetUno with `dark: 'class'`, presetIcons with `ph`, `svg-spinners`, `logos` collections, and `unocss-preset-radix-ui-colors`). Custom rules and shortcuts are in `uno-rules.cjs` (`fs-*` font sizes, `ls-*` letter spacing, `shd-*` shadows, `rel`/`abs`, `g-col-*`/`g-row-*`, `grid-min-col-*`, `var-name:value`, etc.).
- **Colors come from Radix scales**, exposed as CSS vars with the `--rx-` prefix and the aliases `accent`=cyan, `base`=slate, `success`=jade, `warning`=amber, `error`=tomato, `info`=blue. Write classes as `bg-base1`, `c-base12`, `text-accent11`. The preset uses `onlyOneTheme: 'dark'`, and `<html>`/`<body>` carry `dark-theme`. The site is dark-only.
- Icons are UnoCSS icon classes (e.g. `i-ph-*`, `bf-i-ph-*`, `i-logos-*`), not React icon components.
- UnoCSS extracts class names statically, so dynamically built class strings must appear literally in source (or be safelisted in `uno.config.cjs`).
- `styles/globals.css` holds the CSS vars (`--font-*`, `--max-w-page`, shadows, `--sidebar-width`) plus the hand-written component CSS (side menu, Tools grid, LogoCard beam/frame/peek effects, hero cursor). Fonts (Nohemi, Geist, Space Mono, Inconsolata regular for the Claude Code easter egg, and JetBrains Mono regular, used only for the About Me "Developer" word via `.role-developer-mono`) are self-hosted under `public/fonts/*` and imported in the root layout.

## Architecture

- `app/[locale]/page.tsx` is the whole site: a vertical stack of section components from `components/home-page-sections/` separated by `<Space>`, each given the page's `locale`. Sections are toggled by commenting them in or out there. Achievements and Certifications are intentionally hidden "for now", so keep their components.
- **Languages (i18n):** English (default), Russian and Kazakh, no i18n library. English lives at `/`, the others at `/ru` and `/kk`. `proxy.ts` (Next 16's middleware) rewrites un-prefixed paths to `/en/...`, so `app/[locale]/` serves every language; `generateStaticParams` + `dynamicParams = false` prerender the three and 404 anything else. Locale list, `Localized<T>`, `localeHome()` and labels are in `i18n/config.ts`; UI texts are in `i18n/dictionaries/{en,ru,kk}.ts` (`ru`/`kk` are typed as `Dictionary`, so they must match `en`'s shape). `getDictionary(locale)` works in server and client components. Don't use `usePathname()` to detect the home page: behind the rewrite it differs between prerender (`/en`) and browser (`/`).
- **Content is data-driven.** Portfolio content lives in `constants/*_DATA.ts` (works, experiences, education). Translatable fields are `{ en, ru, kk }` objects; dates are `"YYYY-MM"` (no `end` = current position) and are formatted per language by `formatMonth()` in `i18n/index.ts`. Components read the data through the files' getters (`getWork`, `getExperiences`, `getEducation`). Images are statically imported from `public/` (e.g. `@/public/works/*.png`) and rendered through `next/image` with explicit `sizes`. To change site content, edit these files, not the components.
- `app/[locale]/layout.tsx` is the root layout and defines the shell: `<html lang>`, `GlobalProvider` (React context holding only side-menu open state, `useGlobalContex()`), `Header` (separate desktop and mobile containers, both with the `LanguageSwitcher`), `SideNav`, `Footer`, SEO metadata, JSON-LD structured data, and the Plausible analytics script.
- **SEO:** the site is indexable, and `https://www.mecheyev.xyz` is the only canonical host. `next.config.js` 308-redirects the bare `mecheyev.xyz` to www. Each language page declares its own canonical URL (`/en` points to `/`) plus `hreflang` alternates (`x-default` = English), and `app/sitemap.ts` lists all three. The search-result title is "Sultan Mecheyev" in every language, and the meta description is the first About Me paragraph (`about.paragraphs[0]` in the dictionaries).
- **Fonts and Cyrillic:** Nohemi and Space Mono have no Cyrillic glyphs; Russian/Kazakh text falls back to Geist (which covers Kazakh letters) via the `--font-*` stacks in `styles/globals.css`.
- **Language switcher** (`components/header/LanguageSwitcher.tsx`): a shadcn/ui `DropdownMenu` (`components/ui/dropdown-menu.tsx`, ported from shadcn to UnoCSS + Radix tokens; the shadcn CLI isn't usable here because it expects Tailwind). Switching loads the other language's page: it prefetches the other languages when the menu opens, keeps the reader's section (`/ru#tools`), and cross-fades via cross-document View Transitions (`@view-transition` in `globals.css`), with a fade-out fallback (`html[data-lang-leaving]`) for browsers without them.
- **About Me role words** (`components/home-page-sections/RoleWords.tsx`): the paragraph with `{developer}` / `{designer}` placeholders (`about.paragraphs` + `about.roles` in the dictionaries) animates those words once it's fully scrolled into view (`motion`'s `useInView`). Developer (in JetBrains Mono, white) fades into its colour letter by letter, with a blinking `Caret` right after it (`components/remocn/caret.tsx`: remocn's Caret rebuilt for the web, since the original is a Remotion component that blinks by video frame; it blinks via `.remocn-caret-blink` in `globals.css`). Designer is painted in with `GradientText`. Styled copies are clip-path overlays on the plain words, so the text never reflows.
- **Ported text effects** in `components/ui/`: `gradient-text.tsx` (shadcn.io Gradient Text), `shimmer-text.tsx` (Text Shimmer, used on the footer's Claude Code thinking line) and `encrypted-text.tsx` (Aceternity Encrypted Text, currently unused; it renders the real text until mounted so SSR HTML stays readable, plus `start`/`onComplete` for chaining) and `blur-reveal.tsx` (Blur Reveal, plus `BlurRevealWords`/`BlurRevealWord`, which the hero sentence uses so each styled word blurs in whole). Sections fade up out of a slight blur on first scroll into view through `ScrollReveal` / `ScrollRevealItem` (`scroll-reveal.tsx`): headings first, then their blocks with small `delay` steps (Projects' right column, Experience's right card, Education items, About/Contact paragraphs; `LogoCard` takes `revealDelay`). The Tools tiles cascade in via motion variants on the grid instead (no blur, since the tiles use a CSS `filter`). Their Tailwind classes became plain CSS in `globals.css` (`.gradient-text-*`, `.text-shimmer`). Both need `background-repeat` set explicitly, because sanitize.css sets `no-repeat` on everything.
- **Claude Code easter egg** (`components/home-page-sections/ClaudeThinking.tsx`): the English footer shows `footer.thinking` ("Seasoning...") as Claude Code's thinking line (its spinner glyphs `· ✢ * ✶ ✻ ✽` cycling, blue shimmer), cycling through Claude Code's other thinking words (`constants/CLAUDE_THINKING_WORDS.ts`, taken from Claude Code 2.1.335), starting from the one after the phrase's word. Every 2.4 s (only while on screen) it moves on like a carousel: the current word floats up and out and the next one rises into its place. In Russian and Kazakh `footer.thinking` is empty, and their footer shows only `footer.copyright` ("© 2026 Sultan Mecheyev", Latin in both) as plain text. The footer's `className` sets its font size. It's set in Claude Code's terminal look, `.claude-thinking-font`: Consolas where installed (can't be self-hosted), else the self-hosted Inconsolata (Latin only), else JetBrains Mono. The Works call-to-action card shows `works.cta` ("Let's make another successful story, together!") as plain text. The site's own source is linked from its card in Works ("You're here!", `githubLink` in `WORKS_DATA.ts`).
- `components/ui/` holds the small set of shared UI pieces the sections use (LogoCard, Gallery, modal, link-preview, Tooltip, etc.).
- Path alias `@/*` maps to the repo root. Shared prop types (`CLS`, `RNode`, `HTMLProps`, `StateSetter`, `Children`) come from `@/types` (`types.ts`). `types.d.ts` lets `style` objects accept `--custom-property` keys.

## Formatting

Prettier: 2-space indent, `printWidth: 120`, `trailingComma: "es5"`, LF line endings. ESLint extends `next/core-web-vitals` + `prettier`.
