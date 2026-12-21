import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search as SearchIcon } from "lucide-react";
import { Footer, Nav, ScrollProgress } from "@/components/seker/Chrome";
import { Reveal } from "@/components/seker/primitives";
import {
  glossary,
  glossaryCategories,
  letterOf,
  matchesGlossary,
  sortKey,
  type GlossaryCategory,
} from "@/content/glossary";
import { SITE_ORIGIN, localizePath } from "@/i18n/config";
import { useLocale, useT } from "@/i18n/context";
import { translate } from "@/i18n/dict";
import { headLocale, localizeHead } from "@/i18n/head";

const NAME = "Maritime Intelligence Glossary";
const TITLE = "Maritime Intelligence Glossary: AIS, SAR, Dark Vessels and More | Seker";
const DESC =
  "Plain definitions of maritime intelligence terms: AIS, SAR, RF, MDA, VDES, dark vessels, spoofing, ship-to-ship transfers and more.";

type GlossarySearch = { q?: string; cat?: GlossaryCategory };

export const Route = createFileRoute("/glossary")({
  validateSearch: (search: Record<string, unknown>): GlossarySearch => {
    const out: GlossarySearch = {};
    const q = search["q"];
    if (typeof q === "string" && q.trim()) out.q = q.slice(0, 80);
    const cat = glossaryCategories.find((c) => c.key === search["cat"]);
    if (cat) out.cat = cat.key;
    return out;
  },
  head: (ctx) => {
    const locale = headLocale(ctx);
    const tr = (text: string) => translate(locale, text);
    const url = SITE_ORIGIN + localizePath("/glossary", locale);
    const ld = {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      "@id": url,
      name: tr(NAME),
      description: tr(DESC),
      url,
      inLanguage: locale,
      hasDefinedTerm: glossary.map((g) => ({
        "@type": "DefinedTerm",
        "@id": `${url}#${g.id}`,
        name: tr(g.term),
        ...(g.full ? { alternateName: g.full } : {}),
        description: tr(g.definition),
        url: `${url}#${g.id}`,
        inDefinedTermSet: url,
      })),
    };
    return localizeHead(ctx, {
      meta: [
        { title: TITLE },
        { name: "description", content: DESC },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(ld) }],
    }, "/glossary");
  },
  component: GlossaryPage,
});

const LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const chip =
  "rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.18em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
const gold =
  "inline-block bg-gold px-7 py-3.5 font-mono text-xs tracking-[0.2em] text-navy-deep transition-opacity hover:opacity-90";

function GlossaryPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const t = useT();
  const locale = useLocale();
  const [query, setQuery] = useState(search.q ?? "");
  const category: GlossaryCategory | "all" = search.cat ?? "all";

  // Terms are shown, ordered and searched in the visitor's language.
  const entries = useMemo(
    () =>
      glossary
        .map((g) => ({ ...g, label: t(g.term).trim(), text: t(g.definition).trim() }))
        .sort((a, b) => sortKey(a.label).localeCompare(sortKey(b.label), locale)),
    [t, locale],
  );
  const letters = useMemo(() => {
    const extra = [...new Set(entries.map((e) => letterOf(e.label)))].filter((l) => !LATIN.includes(l));
    return [...LATIN, ...extra.sort((a, b) => a.localeCompare(b, locale))];
  }, [entries, locale]);

  const visible = entries.filter((e) =>
    matchesGlossary({ term: e.label, full: e.full, definition: e.text, category: e.category }, query, category),
  );
  const firstOfLetter = new Map<string, string>();
  for (const e of visible) {
    const letter = letterOf(e.label);
    if (!firstOfLetter.has(letter)) firstOfLetter.set(letter, e.id);
  }

  const onQuery = (value: string) => {
    setQuery(value);
    void navigate({
      to: ".",
      search: (prev) => (value.trim() ? { ...prev, q: value } : prev.cat ? { cat: prev.cat } : {}),
      replace: true,
      resetScroll: false,
    });
  };
  const onCategory = (key: GlossaryCategory | "all") => {
    void navigate({
      to: ".",
      search: (prev) => (key === "all" ? (prev.q ? { q: prev.q } : {}) : { ...prev, cat: key }),
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <div className="min-h-screen bg-navy">
      <ScrollProgress />
      <Nav />
      <main>
        <section className="bg-navy-deep px-6 pt-40 pb-20 text-center">
          <div className="mx-auto max-w-4xl">
            <Reveal><p className="text-eyebrow text-gold">Glossary</p></Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-balance mt-6 text-4xl font-light leading-[1.08] tracking-tight text-foreground sm:text-6xl">
                The language of maritime intelligence.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-pretty mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Plain definitions of the terms and acronyms you will meet in our work and in our reports.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="px-6 pt-16 pb-24">
          <div className="mx-auto max-w-6xl">
            <div className="relative mx-auto max-w-2xl">
              <SearchIcon aria-hidden className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" strokeWidth={1.5} />
              <input
                type="search"
                aria-label="Search a term"
                placeholder="Search a term"
                value={query}
                onChange={(e) => onQuery(e.target.value)}
                maxLength={80}
                className="w-full rounded-sm border border-gold/25 bg-[#060d18]/70 py-3.5 ps-11 pe-4 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground/70 focus:border-gold"
              />
            </div>

            <div role="group" aria-label="Filter by category" className="mt-6 flex flex-wrap justify-center gap-2">
              {([{ key: "all", label: "ALL" }, ...glossaryCategories] as const).map((c) => (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={category === c.key}
                  onClick={() => onCategory(c.key)}
                  className={`${chip} ${
                    category === c.key
                      ? "border-gold bg-gold text-navy-deep"
                      : "border-gold/30 text-foreground/80 hover:border-gold hover:text-gold"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <nav aria-label="Jump to a letter" className="mt-8 flex flex-wrap justify-center gap-1 font-mono text-sm" translate="no">
              {letters.map((letter) => {
                const id = firstOfLetter.get(letter);
                const box = "flex h-9 w-9 items-center justify-center rounded-sm";
                return id ? (
                  <a key={letter} href={`#${id}`} className={`${box} border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-navy-deep`}>
                    {letter}
                  </a>
                ) : (
                  <span key={letter} aria-disabled="true" className={`${box} border border-white/5 text-foreground/20`}>
                    {letter}
                  </span>
                );
              })}
            </nav>

            {visible.length === 0 ? (
              <p role="status" className="mt-16 text-center text-base text-muted-foreground">No term matches your search.</p>
            ) : (
              <ul data-testid="glossary-list" className="mt-12 grid gap-3 md:grid-cols-2">
                {visible.map((e) => (
                  <li key={e.id} id={e.id} className="scroll-mt-28 rounded-sm border border-gold/25 bg-[#060d18]/70 p-5 target:border-gold">
                    <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-lg font-semibold text-foreground">{e.term}</span>
                      {e.full && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">{e.full}</span>
                      )}
                    </h2>
                    <p className="text-pretty mt-2 text-sm leading-relaxed text-muted-foreground">{e.definition}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="bg-navy-deep px-6 py-24 text-center">
          <Reveal>
            <p className="text-balance mx-auto max-w-3xl text-2xl font-light text-foreground sm:text-3xl">
              Missing a term? Ask us and we will add it.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="/#contact" className={`${gold} mt-10`}>CONTACT US →</a>
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
