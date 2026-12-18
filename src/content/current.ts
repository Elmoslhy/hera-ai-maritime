// Copy for the HERA Current product page (/current). The wording is the owner's, word for word.
export const PILOT_MAILTO = "mailto:info@seker-space.com?subject=HERA%20Current%20pilot";

export const currentHero = {
  label: "NEW PRODUCT · GLOBAL COVERAGE",
  title: "HERA Current",
  subtitle: "See physical trade flows before the market does.",
  body: "HERA Current delivers space-based maritime intelligence as daily signals for commodity traders, funds and market intelligence teams. It reveals where cargoes move, where ships wait and which vessels operate in the dark, days before official figures appear.",
};

export type CurrentEntry = { title: string; text: string };

/** The five signals. Their names are product names and stay as written in every language. */
export const currentSignals: CurrentEntry[] = [
  { title: "Chokepoint Pulse", text: "Daily transits and risk signals at the key straits and canals, including Hormuz, Bab el-Mandeb, Suez, Malacca, Panama, the Bosphorus, the Danish Straits and the Cape of Good Hope." },
  { title: "Commodity Flow Nowcast", text: "Loadings and discharges of crude oil, refined products and LNG at major export and import terminals worldwide." },
  { title: "Dark Fleet Monitor", text: "Vessels that go silent, falsify their position or transfer cargo at sea, confirmed and pinned to place and day." },
  { title: "Port Congestion Index", text: "Waiting ships, time at anchor and queues at key ports." },
  { title: "Investigations", text: "On-demand answers on the vessels, ports and routes that matter to you." },
];

export const currentClients: CurrentEntry[] = [
  { title: "Commodity traders", text: "Oil, products, LNG, agricultural and metals desks that need to see supply before it shows up in the numbers." },
  { title: "Funds", text: "Commodity, macro and event-driven funds that want clean, point-in-time daily data." },
  { title: "Market intelligence teams", text: "Analysts who need evidence they can stand behind." },
];

/** Shown as "title: text", in the order of the page's four icons. */
export const currentDelivery: CurrentEntry[] = [
  { title: "Point-in-time history:", text: "every value stored as it was known on the day." },
  { title: "Confidence on every value:", text: "each number traced to the evidence behind it." },
  { title: "Daily files, cloud shares and API:", text: "delivered the way your team already works." },
  { title: "Evidence in HERA AI:", text: "open the observation behind any number." },
];

export const currentAnnouncement = {
  quote: "\"The sea moves the world's energy and raw materials, and those who trade them need to see what is really happening, not what was reported last week. HERA Current gives markets an early, verified view of physical trade, including the cargoes that move in the dark. It applies the same precision we deliver to maritime security to the decisions our clients make every day.\"",
  attribution: "Moustafa Elmoslhey, Founder and CEO, Seker",
  dateline: "Luxembourg, 18 December 2026",
};

export const currentPilot = {
  title: "Start with a two-week pilot",
  body: "Pilots on the ports and routes that matter to you open in January 2027. Places are limited.",
};
