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
  /** The day the edition is published, written like "18 December 2026". */
  date: string;
  /** Its weekday, "Monday" to "Friday". */
  dayName: string;
  /** What the edition covers, for example "News published 16 to 17 December". */
  coverage: string;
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

/** How many past editions the page keeps. */
export const PAST_EDITIONS_KEPT = 10;

/** Past editions as shown, newest first: anything beyond the last ten is dropped. */
export const keptEditions = (past: MarketWatchEdition[]): MarketWatchEdition[] => past.slice(0, PAST_EDITIONS_KEPT);
