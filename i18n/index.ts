import { type Locale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";
import ru from "./dictionaries/ru";
import kk from "./dictionaries/kk";

export * from "./config";
export type { Dictionary, HeroWord } from "./dictionaries/en";

const dictionaries: Record<Locale, Dictionary> = { en, ru, kk };

/** the UI texts of a language; plain objects, so usable in server and client components alike */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/**
 * "2025-09" -> "September 2025" (or "Sep 2025" with `short`), in the given language.
 * Undefined means the period is still going: "Present".
 */
export function formatMonth(locale: Locale, yearMonth: string | undefined, short = false): string {
  const { dates } = getDictionary(locale);
  if (!yearMonth) return dates.present;
  const [year, month] = yearMonth.split("-");
  const names = short ? dates.monthsShort : dates.months;
  return `${names[Number(month) - 1]} ${year}`;
}
