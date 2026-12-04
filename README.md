# Personal Website on Next.js

Personal portfolio website of Sultan Mecheyev, live at **https://www.mecheyev.xyz**, in English (`/`), Russian (`/ru`) and Kazakh (`/kk`).

Built for the Software Engineering course, Teacher-Supervised Independent Study #01 (TSIS 01): a multilingual personal website made with AI-assisted ("vibe") coding, then tested, reviewed and deployed.

## Scope

- **Audience:** recruiters and hiring managers, potential clients, the course teacher and classmates.
- **What the site does:** a single page with Hero, Works (projects), Experience, Education, Tools, About Me and Contact sections, in three languages, with a language menu in the header.
- **Out of scope:** no login or private area, no database, no blog, and no forms that store visitor data. The Achievements and Certifications sections exist in the code but are hidden for now.
- **Privacy:** no phone number, home address, ID numbers or documents are published. Visitors get in touch by booking a call (Cal.com) or by email.

## Stack

- **Framework:** Next.js 16 (App Router), React 18
- **Language:** TypeScript
- **Styling:** UnoCSS + Radix UI Colors preset (dark theme only)
- **UI primitives:** Radix UI (dialog, dropdown menu, hover card, tooltip)
- **Animation:** motion (formerly Framer Motion)
- **Hosting:** Vercel, with automatic deploys from `main`

## Getting started

Requirements: Node.js 20 or later and pnpm 10 (the version is pinned in `package.json` under `packageManager`; `corepack enable` installs it).

```bash
pnpm install
pnpm dev            # UnoCSS watcher + next dev, at http://localhost:3000
```

| Command            | What it does                                                          |
| ------------------ | --------------------------------------------------------------------- |
| `pnpm dev`         | UnoCSS watcher and `next dev`, run together                           |
| `pnpm dev-turbo`   | The same with Turbopack                                               |
| `pnpm build`       | Generates `styles/uno.css`, then runs `next build` (what Vercel runs) |
| `pnpm start`       | Serves the production build                                           |
| `pnpm test`        | Lint and type check (there is no unit test suite)                     |
| `pnpm check-lint`  | ESLint over `.ts`, `.tsx` and `.js` files                             |
| `pnpm check-types` | `tsc --noEmit`                                                        |
| `pnpm format`      | Prettier (`pnpm check-format` only checks)                            |

Start with `pnpm dev`, not `next dev` alone: UnoCSS generates every utility class into `styles/uno.css`, and without the watcher the classes are missing. `next build` does not fail on type errors (`typescript.ignoreBuildErrors` is on), so run `pnpm check-types` before a release.

## Project structure

```text
app/[locale]/layout.tsx    page shell: <html lang>, header, side menu, footer, metadata, JSON-LD
app/[locale]/page.tsx      the whole site: section components stacked in order
app/sitemap.ts, robots.ts  sitemap with all three languages, robots rules
proxy.ts                   rewrites un-prefixed paths to /en (Next 16 middleware)
components/home-page-sections/   Hero, Works, Experiences, Education, Tools, AboutMe, ContactMe, ...
components/header/         header and LanguageSwitcher
components/ui/             shared UI pieces (dialog, dropdown menu, text effects, scroll reveal)
constants/*_DATA.ts        portfolio content: works, experiences, education
i18n/config.ts             locales, Localized<T>, labels
i18n/dictionaries/         interface texts in en.ts, ru.ts, kk.ts
styles/globals.css         CSS variables and hand-written component CSS
uno.config.cjs, uno-rules.cjs   UnoCSS config and custom rules
public/                    images, icons and self-hosted fonts
```

## Conventions

- **Content lives in data, not in components.** To change portfolio content, edit `constants/*_DATA.ts`; to change interface text, edit `i18n/dictionaries/*.ts`. Translatable fields are `{ en, ru, kk }` objects, and dates are `"YYYY-MM"`.
- **Every text exists in all three languages.** `ru.ts` and `kk.ts` are typed as `Dictionary`, so TypeScript reports any key missing from them.
- **Styling:** UnoCSS utility classes and Radix colour tokens (`bg-base1`, `c-base12`, `text-accent11`). Class names must appear literally in the source, because UnoCSS extracts them statically. Icons are UnoCSS icon classes (`i-ph-*`, `i-logos-*`).
- **Images** are imported statically from `public/` and rendered with `next/image` and explicit `sizes`, with alt text.
- **Formatting:** Prettier with 2-space indent, `printWidth` 120, LF line endings; ESLint extends `next/core-web-vitals` and `prettier`. Both are configured in `package.json`.
- **Commits** describe what changed for the site, in the imperative ("Add Kazakh version", "Remove unused assets").

## Acceptance criteria

The site is accepted when these user stories pass:

| Story                                                                                           | Acceptance criterion (Given / When / Then)                                                                                                                                       |
| ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| US-01. As a recruiter, I want to see who the author is and what they build on the first screen. | AC-01. Given a visitor opens `/`, when the page loads, then the hero shows the name and tagline, and the Works link in the header scrolls to the projects.                       |
| US-02. As a Kazakh-speaking visitor, I want to read the site in Kazakh.                         | AC-02. Given any language page, when the visitor chooses Қазақша in the language menu, then `/kk` opens with `lang="kk"` and every section heading in Kazakh.                    |
| US-03. As a visitor who changes language, I want to stay where I was reading.                   | AC-03. Given a visitor reading the Tools section in Russian, when they switch to English, then the English page opens at `#tools`.                                               |
| US-04. As a phone user, I want to navigate without horizontal scrolling.                        | AC-04. Given a 360 to 390 px screen, when the visitor opens the menu and taps Contact, then the menu closes, the Contact section is shown and the page does not scroll sideways. |
| US-05. As a hiring manager, I want details of a project.                                        | AC-05. Given the Works section, when the visitor clicks a project card, then a dialog shows its description, technologies and links, and Esc closes it.                          |
| US-06. As a visitor, I want to get in touch without the author exposing private data.           | AC-06. Given the Contact section, when the visitor chooses Schedule a call or Email me, then Cal.com booking or the email client opens, and no phone number or address is shown. |
| US-07. As a keyboard user, I want to change the language without a mouse.                       | AC-07. Given keyboard-only use, when the visitor tabs to the language button and uses Enter and the arrow keys, then the language changes; all images have alt text.             |
| US-08. As a search engine, I want each language version described correctly.                    | AC-08. Given a crawler fetches `/ru`, then the title, description, canonical URL and hreflang alternates are present, and `sitemap.xml` lists all three URLs.                    |

Non-functional targets: no horizontal scrolling from 360 to 1280 px in all three languages; reduced-motion support; HTTPS only; no secrets in the repository; pages prerendered as static HTML.

## Design

### Language switching (sequence diagram)

```mermaid
sequenceDiagram
  actor V as Visitor
  participant S as LanguageSwitcher
  participant B as Browser
  participant P as proxy.ts (Vercel)
  participant N as Next.js app/[locale] page
  V->>S: open menu, choose Қазақша
  S->>S: currentSection() returns "tools"
  S->>B: location.assign("/kk#tools") with view transition
  B->>P: GET /kk
  P->>N: path has a locale prefix, no rewrite
  N-->>B: prerendered HTML, lang="kk", Kazakh dictionary
  B-->>V: Kazakh page scrolled to #tools
  Note over P,N: a path without prefix (/) is rewritten to /en
```

### Components (class diagram)

```mermaid
classDiagram
  class RootLayout {
    +locale: Locale
    +generateMetadata()
  }
  class Page {
    +locale: Locale
  }
  class Header
  class LanguageSwitcher {
    +currentSection()
    +switchTo(locale)
  }
  class SideNav
  class Footer
  class Sections {
    Hero Works Experiences Education Tools AboutMe ContactMe
  }
  class Dictionary {
    +getDictionary(locale)
  }
  class ContentData {
    +getWork(locale, id)
    +getExperiences(locale)
    +getEducation(locale, id)
  }
  RootLayout --> Header
  RootLayout --> SideNav
  RootLayout --> Footer
  RootLayout --> Page
  Header --> LanguageSwitcher
  Page --> Sections
  Sections ..> Dictionary
  Sections ..> ContentData
  Header ..> Dictionary
```

## AI-assisted development

The site was built with Claude Code (Claude Opus 5.5) working directly in this repository. [`CLAUDE.md`](CLAUDE.md) is the instruction file the agent reads first: it describes the stack, commands, styling pipeline, architecture and conventions. Keep it up to date when any of those change.

## License

The source code is released under the [MIT License](LICENSE).

The license does not cover the personal content (texts, project screenshots, Open Graph image) or third-party material in this repository, which keep their own terms:

| Material                                                                                                       | Source                                 | License                                                |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------ |
| Next.js, React, motion, Radix UI, UnoCSS, unocss-preset-radix-ui-colors, clsx, tailwind-merge, developer-icons | npm packages                           | MIT                                                    |
| Phosphor icons (`@iconify-json/ph`)                                                                            | Iconify                                | MIT                                                    |
| Brand logos (`@iconify-json/logos`)                                                                            | Iconify                                | CC0-1.0; the logos are trademarks of their owners      |
| Company and university logos                                                                                   | Their owners                           | Trademarks, shown only next to the author's role there |
| Dropdown menu (`components/ui/dropdown-menu.tsx`)                                                              | shadcn/ui, ported to UnoCSS            | MIT                                                    |
| Text Shimmer (`components/ui/shimmer-text.tsx`)                                                                | motion-primitives                      | MIT                                                    |
| Gradient Text, Blur Reveal, Encrypted Text, Caret                                                              | shadcn registry, Aceternity UI, remocn | Terms of the original source                           |
| Geist, Space Mono, JetBrains Mono, Inconsolata (`public/fonts`)                                                | Font authors                           | SIL Open Font License 1.1                              |
| Nohemi (`public/fonts/nohemi`)                                                                                 | Pangram Pangram                        | Pangram Pangram font license                           |
| Claude Code thinking words (`constants/CLAUDE_THINKING_WORDS.ts`)                                              | Anthropic, Claude Code                 | Quoted for an easter egg; Anthropic's terms            |
