import { LOCALES, OG_LOCALES, SITE_ORIGIN, localizePath, splitLocale, type Locale } from "./config";
import { translate } from "./dict";

type Meta = Record<string, unknown>;
type Head = { meta?: Meta[]; links?: Meta[]; scripts?: Meta[] };
type HeadCtx = { match: { context: unknown } };

/** The language of the page being rendered, for use in a route's head(). */
export function headLocale(ctx: HeadCtx): Locale {
  if (typeof window !== "undefined") return splitLocale(window.location.pathname).locale;
  const locale = (ctx.match.context as { locale?: Locale } | undefined)?.locale;
  return locale ?? "en";
}

/** Translates a page title part by part, so "Role | Company" keeps its separators. */
export function translateTitle(locale: Locale, title: string): string {
  const whole = translate(locale, title);
  if (whole !== title) return whole;
  return title
    .split(/( \| | · )/)
    .map((part) => (part === " | " || part === " · " ? part : translate(locale, part)))
    .join("");
}

const TEXT_META = new Set(["description", "og:title", "og:description", "twitter:title", "twitter:description"]);

/**
 * Puts a route's head into the visitor's language: translated title and description, a canonical
 * address for this language, and links that tell search engines about the other languages.
 */
export function localizeHead<T extends Head>(ctx: HeadCtx, head: T, path: string | null): T {
  const locale = headLocale(ctx);
  const meta = (head.meta ?? []).map((entry) => {
    if (typeof entry["title"] === "string") return { ...entry, title: translateTitle(locale, entry["title"]) };
    const name = (entry["name"] ?? entry["property"]) as string | undefined;
    if (name && TEXT_META.has(name) && typeof entry["content"] === "string") {
      return { ...entry, content: translateTitle(locale, entry["content"]) };
    }
    return entry;
  });
  if (path === null) return { ...head, meta };
  const url = (l: Locale) => SITE_ORIGIN + localizePath(path, l);
  const withUrl = meta.filter((m) => m["property"] !== "og:url" && m["property"] !== "og:locale");
  withUrl.push({ property: "og:url", content: url(locale) }, { property: "og:locale", content: OG_LOCALES[locale] });
  const links = (head.links ?? []).filter((l) => l["rel"] !== "canonical");
  links.push({ rel: "canonical", href: url(locale) });
  for (const l of LOCALES) links.push({ rel: "alternate", hrefLang: l, href: url(l) });
  links.push({ rel: "alternate", hrefLang: "x-default", href: url("en") });
  return { ...head, meta: withUrl, links };
}
