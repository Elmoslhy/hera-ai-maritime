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

/** Per-language wording for edition text, keyed by the English string, for editions newer than the locale files. */
export type MarketWatchWording = Partial<Record<"fr" | "de" | "lb" | "ar", Record<string, string>>>;

export type MarketWatchFeed = {
  currentEdition: MarketWatchEdition;
  pastEditions: MarketWatchEdition[];
  translations?: MarketWatchWording;
};

/** The published copy of src/data/market-watch.json, read at request time so new editions need no site republish. */
export const MARKET_WATCH_FEED_URL =
  "https://raw.githubusercontent.com/Elmoslhy/hera-ai-maritime/main/src/data/market-watch.json";

const isText = (v: unknown): v is string => typeof v === "string" && v.length > 0;

const isItem = (v: unknown): v is MarketWatchItem => {
  const i = v as MarketWatchItem;
  return !!i && [i.theme, i.region, i.date, i.headline, i.summary, i.whyItMatters, i.sourceName].every(isText)
    && isText(i.sourceUrl) && i.sourceUrl.startsWith("https://");
};

const isEdition = (v: unknown): v is MarketWatchEdition => {
  const e = v as MarketWatchEdition;
  return !!e && Number.isInteger(e.number) && [e.date, e.dayName, e.coverage, e.briefTitle, e.briefText].every(isText)
    && Array.isArray(e.items) && e.items.length > 0 && e.items.every(isItem);
};

/** True when a fetched feed has the shape the page needs; anything else falls back to the bundled copy. */
export const isMarketWatchFeed = (v: unknown): v is MarketWatchFeed => {
  const f = v as MarketWatchFeed;
  return !!f && isEdition(f.currentEdition) && Array.isArray(f.pastEditions) && f.pastEditions.every(isEdition)
    && (f.translations === undefined || typeof f.translations === "object");
};

/** The newer of the fetched feed and the bundled copy, by current edition number. */
export const newerFeed = (fetched: unknown, bundled: MarketWatchFeed): MarketWatchFeed =>
  isMarketWatchFeed(fetched) && fetched.currentEdition.number >= bundled.currentEdition.number ? fetched : bundled;

let memo: { at: number; feed: MarketWatchFeed } | undefined;
const MEMO_MS = 60_000;

/** Reads the published feed (2.5 s limit, kept for a minute), or returns the bundled copy if it cannot. */
export async function loadMarketWatch(bundled: MarketWatchFeed): Promise<MarketWatchFeed> {
  if (memo && Date.now() - memo.at < MEMO_MS) return newerFeed(memo.feed, bundled);
  try {
    const res = await fetch(MARKET_WATCH_FEED_URL, { signal: AbortSignal.timeout(2500) });
    if (!res.ok) return bundled;
    const feed = newerFeed(await res.json(), bundled);
    memo = { at: Date.now(), feed };
    return feed;
  } catch {
    return bundled;
  }
}
