"use client";

import { useEffect, useRef } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getDictionary, isLocale, LOCALE_LABELS, localeHome, locales, type Locale } from "@/i18n";

// Section anchors of the home page, top to bottom (ids of the section headings, the same in every language).
const SECTIONS = ["works", "experience", "education", "tools", "about", "contact"];

/** the section the reader is in: the last heading above the upper third of the screen */
function currentSection(): string | undefined {
  const line = window.innerHeight / 3;
  let current: string | undefined;
  for (const id of SECTIONS) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= line) current = id;
  }
  return current;
}

// Every language is its own prerendered page, so switching is a page load. To keep it smooth:
// - the other languages are prefetched when the menu opens, so the next page is usually already cached;
// - the reader lands on the same section (#tools, ...) in the new language;
// - browsers with cross-document View Transitions cross-fade the two pages (@view-transition in
//   globals.css); the others fade the page out before leaving ([data-lang-leaving] in globals.css).
export default function LanguageSwitcher({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = getDictionary(locale).nav;
  const prefetched = useRef(false);

  // coming back with the back button can restore this page from the back/forward cache mid-fade
  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) delete document.documentElement.dataset.langLeaving;
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  const prefetch = () => {
    if (prefetched.current) return;
    prefetched.current = true;
    for (const l of locales) {
      if (l === locale) continue;
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = localeHome(l);
      document.head.appendChild(link);
    }
  };

  const switchTo = (value: string) => {
    if (!isLocale(value) || value === locale) return;
    const section = currentSection();
    const url = `${localeHome(value)}${section ? `#${section}` : ""}`;
    const go = () => window.location.assign(url);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return go();
    if ("CSSViewTransitionRule" in window) {
      // the browser cross-fades the pages; first let the menu finish closing so it isn't in the snapshot
      window.setTimeout(go, 120);
    } else {
      document.documentElement.dataset.langLeaving = "";
      window.setTimeout(go, 220);
    }
  };

  return (
    <DropdownMenu modal={false} onOpenChange={(open) => open && prefetch()}>
      <DropdownMenuTrigger
        onPointerEnter={prefetch}
        aria-label={`${t.language}: ${LOCALE_LABELS[locale].name}`}
        className={`lang-trigger flex items-center gap-1 rd-1.5 px-1.5 py-1 text-xs tracking-wider c-base11 hover:c-base12 hover:bg-base3A data-[state=open]:bg-base3A data-[state=open]:c-base12 transition-colors duration-150 cursor-pointer outline-none focus-visible:outline-1.5 focus-visible:outline-accent9 ${className}`}
      >
        <span className="i-ph-globe-simple text-sm" aria-hidden="true" />
        <span>{LOCALE_LABELS[locale].short}</span>
        <span className="lang-caret i-ph-caret-down text-2.5 opacity-70" aria-hidden="true" />
      </DropdownMenuTrigger>
      {/* compact: narrower than the shadcn default, with smaller rows */}
      <DropdownMenuContent align="end" className="min-w-30 p-0.5 font-content">
        <DropdownMenuRadioGroup value={locale} onValueChange={switchTo}>
          {locales.map((l) => (
            <DropdownMenuRadioItem key={l} value={l} lang={l} className="cursor-pointer gap-3 py-1 pl-6 pr-1.5 text-xs">
              {LOCALE_LABELS[l].name}
              <DropdownMenuShortcut>{LOCALE_LABELS[l].short}</DropdownMenuShortcut>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
