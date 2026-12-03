// Languages of the site. English is the default and lives at the root ("/"); the others get a prefix
// ("/ru", "/kk"). proxy.ts rewrites un-prefixed URLs to /en internally, so app/[locale] serves them all.
export const locales = ["en", "ru", "kk"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? "");
}

/** a value per language, e.g. a text field in constants/*_DATA.ts */
export type Localized<T = string> = Record<Locale, T>;

/** the home page path of a language: "/" for the default one, "/ru" for the others */
export function localeHome(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}`;
}

export const SITE_URL = "https://www.mecheyev.xyz";

/** for the language switcher: short label on the button, full name for its title / screen readers */
export const LOCALE_LABELS: Record<Locale, { short: string; name: string }> = {
  en: { short: "EN", name: "English" },
  ru: { short: "RU", name: "Русский" },
  kk: { short: "KZ", name: "Қазақша" },
};

/** Open Graph locale (language_TERRITORY) */
export const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  ru: "ru_RU",
  kk: "kk_KZ",
};
