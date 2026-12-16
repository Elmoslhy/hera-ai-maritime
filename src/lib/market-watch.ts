// Shapes and helpers for HERA Market Watch. The editions themselves live in src/data/marketWatch.ts.
export type MarketWatchItem = {
  theme: string;
  region: string;
  date: string;
  headline: string;
  summary: string;
  whyItMatters: string;
  sourceName: string;
  sourceUrl: string;
};

export type MarketWatchEdition = {
  number: number;
  weekEnding: string;
  briefTitle: string;
  briefText: string;
  items: MarketWatchItem[];
};

/** The themes found in the items, each once, in the order they first appear. */
export const themesOf = (items: MarketWatchItem[]): string[] => [...new Set(items.map((i) => i.theme))];

/** The publishers linked in the items, each once. */
export const sourcesOf = (items: MarketWatchItem[]): string[] => [...new Set(items.map((i) => i.sourceName))];

/** "01", "02" … as shown on cards and source rows. */
export const twoDigits = (n: number): string => String(n).padStart(2, "0");

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** ISO week number of a date written like "16 December 2026"; undefined when the date cannot be read. */
export function isoWeek(date: string): number | undefined {
  const [d, m, y] = date.trim().split(/\s+/);
  const day = Number(d);
  const month = MONTHS.indexOf((m ?? "").toLowerCase());
  const year = Number(y);
  if (!Number.isInteger(day) || month < 0 || !Number.isInteger(year)) return undefined;
  // The ISO week is the week of the date's Thursday, counted from the first Thursday of that year.
  const thursday = new Date(Date.UTC(year, month, day));
  thursday.setUTCDate(thursday.getUTCDate() + 4 - (thursday.getUTCDay() || 7));
  const yearStart = Date.UTC(thursday.getUTCFullYear(), 0, 1);
  return Math.ceil(((thursday.getTime() - yearStart) / 86_400_000 + 1) / 7);
}
