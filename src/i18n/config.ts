// Languages the public site is published in. English has no address prefix; the others live under /fr, /de, /lb and /ar.
export const LOCALES = ["en", "fr", "de", "lb", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const SITE_ORIGIN = "https://seker-space.com";

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  de: "Deutsch",
  lb: "Lëtzebuergesch",
  ar: "العربية",
};

export const OG_LOCALES: Record<Locale, string> = { en: "en_GB", fr: "fr_FR", de: "de_DE", lb: "lb_LU", ar: "ar_AR" };

export function isRtl(locale: Locale): boolean {
  return locale === "ar";
}

// The deck is presented in English only.
function isEnglishOnly(path: string): boolean {
  return path === "/deck" || path.startsWith("/deck/");
}

/** Splits a public pathname into its language and the internal route path. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const clean = pathname.split(/[?#]/)[0] ?? "/";
  const match = /^\/(fr|de|lb|ar)(\/.*)?$/.exec(clean);
  if (!match) return { locale: DEFAULT_LOCALE, path: clean || "/" };
  const path = match[2] && match[2] !== "/" ? match[2] : "/";
  if (isEnglishOnly(path)) return { locale: DEFAULT_LOCALE, path };
  return { locale: match[1] as Locale, path };
}

/** Files (images, films, feeds) are shared by every language and never get a prefix. */
function isFile(path: string): boolean {
  const last = (path.split(/[?#]/)[0] ?? "").split("/").pop() ?? "";
  return last.includes(".");
}

/** Public address of an internal route path in the given language. */
export function localizePath(path: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE || !path.startsWith("/") || path.startsWith("//")) return path;
  if (isFile(path) || isEnglishOnly(path.split(/[?#]/)[0] ?? "")) return path;
  if (/^\/(fr|de|lb|ar)(\/|$|[?#])/.test(path)) return path;
  return path === "/" ? `/${locale}` : path.startsWith("/#") || path.startsWith("/?") ? `/${locale}${path}` : `/${locale}${path}`;
}
