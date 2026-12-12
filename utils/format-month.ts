const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * "2025-09" -> "September 2025" (or "Sep 2025" with `short`).
 * Undefined means the period is still going: "Present".
 */
export function formatMonth(yearMonth: string | undefined, short = false): string {
  if (!yearMonth) return "Present";
  const [year, month] = yearMonth.split("-");
  const names = short ? MONTHS_SHORT : MONTHS;
  return `${names[Number(month) - 1]} ${year}`;
}
