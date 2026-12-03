import type { MetadataRoute } from "next";
import { localeHome, locales, SITE_URL } from "@/i18n/config";

// One entry per language, each listing all the language versions of the page.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((locale) => [locale, `${SITE_URL}${localeHome(locale)}`]));
  return locales.map((locale) => ({
    url: `${SITE_URL}${localeHome(locale)}`,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
