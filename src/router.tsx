import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { DEFAULT_LOCALE, localizePath, splitLocale, type Locale } from "./i18n/config";
import { loadDict } from "./i18n/dict";

export const getRouter = async () => {
  const queryClient = new QueryClient();

  // In the browser the wording must be ready before the page hydrates; the server loads it in the root route.
  if (typeof window !== "undefined") await loadDict(splitLocale(window.location.pathname).locale);

  // One router is created per server request, so this holds that request's language.
  let requestLocale: Locale = DEFAULT_LOCALE;
  const currentLocale = () =>
    typeof window !== "undefined" ? splitLocale(window.location.pathname).locale : requestLocale;

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // /fr, /de, /lb and /ar are the same routes as English: the prefix is removed before matching
    // and added back to every link, so routes and links stay written once.
    rewrite: {
      input: ({ url }) => {
        const { locale, path } = splitLocale(url.pathname);
        requestLocale = locale;
        if (locale !== DEFAULT_LOCALE) url.pathname = path;
        return url;
      },
      output: ({ url }) => {
        url.pathname = localizePath(url.pathname, currentLocale());
        return url;
      },
    },
  });

  return router;
};
