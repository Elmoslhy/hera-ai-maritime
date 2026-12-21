// HERA Market Watch editions, one each weekday. They live in src/data/market-watch.json, which the
// daily update replaces: the current edition moves to the top of pastEditions and the new one takes its place.
// The site also reads the newest copy of that file from GitHub at request time (see loadMarketWatch),
// so a committed edition shows without republishing the site; this bundled copy is the fallback.
import feed from "./market-watch.json";
import type { MarketWatchFeed } from "@/lib/market-watch";

export const bundledFeed: MarketWatchFeed = feed as MarketWatchFeed;
export const currentEdition = bundledFeed.currentEdition;
export const pastEditions = bundledFeed.pastEditions;
