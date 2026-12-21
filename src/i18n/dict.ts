import { DEFAULT_LOCALE, type Locale } from "./config";

type Index = { exact: Map<string, string>; folded: Map<string, string> };

const cache: Partial<Record<Locale, Index>> = {};

const loaders: Record<Exclude<Locale, "en">, () => Promise<{ default: Record<string, string> }>> = {
  fr: () => import("./locales/fr"),
  de: () => import("./locales/de"),
  lb: () => import("./locales/lb"),
  ar: () => import("./locales/ar"),
};

const HAS_LETTER = /\p{L}/u;

export function normalize(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/** Loads one language's wording. Awaited before rendering, on the server and in the browser. */
export async function loadDict(locale: Locale): Promise<void> {
  if (locale === "en" || cache[locale]) return;
  const table = (await loaders[locale]()).default;
  const exact = new Map<string, string>();
  const folded = new Map<string, string>();
  for (const [key, value] of Object.entries(table)) {
    if (!value) continue;
    const k = normalize(key);
    exact.set(k, value);
    folded.set(k.toLowerCase(), value);
  }
  cache[locale] = { exact, folded };
  for (const [key, value] of Object.entries(extra[locale] ?? {})) addEntry(cache[locale]!, key, value);
}

// Wording that arrives with content read at request time (HERA Market Watch editions newer than the locale files).
const extra: Partial<Record<Locale, Record<string, string>>> = {};

function addEntry(index: Index, key: string, value: string) {
  if (!value) return;
  const k = normalize(key);
  if (index.exact.has(k)) return;
  index.exact.set(k, value);
  index.folded.set(k.toLowerCase(), value);
}

/** Adds wording for one language; the locale files win where both have an entry. Safe to call on every render. */
export function addWording(locale: Locale, entries: Record<string, string> | undefined): void {
  if (locale === "en" || !entries) return;
  const store = (extra[locale] ??= {});
  const index = cache[locale];
  for (const [key, value] of Object.entries(entries)) {
    if (store[key] === value) continue;
    store[key] = value;
    if (index) addEntry(index, key, value);
  }
}

// Development aid: every English string that reached the page, so missing wording can be listed.
const seen: Set<string> | undefined = import.meta.env.DEV
  ? ((globalThis as { __i18nSeen?: Set<string> }).__i18nSeen ??= new Set<string>())
  : undefined;

const missing: Set<string> | undefined = import.meta.env.DEV
  ? ((globalThis as { __i18nMissing?: Set<string> }).__i18nMissing ??= new Set<string>())
  : undefined;

/** Returns the wording for the given language, or the English original when none exists. */
export function translate(locale: Locale, text: string): string {
  if (!HAS_LETTER.test(text)) {
    if (locale !== "ar") return text;
    // Figures such as "138 → <10" read left to right in Arabic too; a lone arrow follows the reading direction.
    if (/\d/.test(text)) return /[→<>%+\-−]/.test(text) ? `\u2066${text}\u2069` : text;
    return text.includes("→") ? text.replace(/→/g, "←") : text;
  }
  const key = normalize(text);
  seen?.add(key);
  if (locale === DEFAULT_LOCALE) return text;
  const index = cache[locale];
  if (!index) return text;
  let hit = index.exact.get(key);
  if (hit === undefined) {
    const loose = index.folded.get(key.toLowerCase());
    // Labels are often upper-cased in the page; keep that treatment in the translation.
    if (loose !== undefined) hit = key === key.toUpperCase() ? loose.toLocaleUpperCase(locale) : loose;
  }
  if (hit === undefined) {
    missing?.add(key);
    // Untranslated figures and codes ("+41°C", "IMO 94XXXX7") keep their left-to-right order inside Arabic text.
    if (locale === "ar" && /\d/.test(text) && !/[\u0600-\u06FF]/.test(text)) return `\u2066${text}\u2069`;
    return text;
  }
  const lead = /^\s*/.exec(text)?.[0] ?? "";
  const trail = /\s*$/.exec(text)?.[0] ?? "";
  return (lead ? " " : "") + hit + (trail ? " " : "");
}
