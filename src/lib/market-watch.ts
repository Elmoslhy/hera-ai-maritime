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

/** Address-bar name of a theme, such as "dark-fleet-and-sanctions". */
export const themeSlug = (theme: string): string =>
  theme.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The themes found in the items, each once, in the order they first appear. */
export const themesOf = (items: MarketWatchItem[]): string[] => [...new Set(items.map((i) => i.theme))];

/** The items shown for a chosen theme; no theme, or one no item carries, shows them all. */
export function itemsForTheme(items: MarketWatchItem[], slug: string | undefined): MarketWatchItem[] {
  const picked = items.filter((i) => themeSlug(i.theme) === slug);
  return picked.length > 0 ? picked : items;
}
