import { createContext, useCallback, useContext } from "react";
import { DEFAULT_LOCALE, localizePath, type Locale } from "./config";
import { translate } from "./dict";

export const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** For wording that is not plain page text, such as text assembled in code. */
export function useT(): (text: string) => string {
  const locale = useLocale();
  return useCallback((text: string) => translate(locale, text), [locale]);
}

export function useLocalHref(): (path: string) => string {
  const locale = useLocale();
  return useCallback((path: string) => localizePath(path, locale), [locale]);
}
