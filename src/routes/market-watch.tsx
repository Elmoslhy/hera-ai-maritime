import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer, Nav, ScrollProgress } from "@/components/seker/Chrome";
import { Reveal } from "@/components/seker/primitives";
import { currentEdition, pastEditions } from "@/data/marketWatch";
import { itemsForTheme, themeSlug, themesOf, type MarketWatchItem } from "@/lib/market-watch";
import { useT } from "@/i18n/context";
import { localizeHead } from "@/i18n/head";

const TITLE = "HERA Market Watch | Seker";
const DESC =
  "A weekly selection of maritime security and trade developments, summarised by Seker with links to every original source.";

type MarketWatchSearch = { theme?: string };

export const Route = createFileRoute("/market-watch")({
  validateSearch: (search: Record<string, unknown>): MarketWatchSearch => {
    const theme = search["theme"];
    return typeof theme === "string" && theme ? { theme: theme.slice(0, 60) } : {};
  },
  head: (ctx) =>
    localizeHead(ctx, {
      meta: [
        { title: TITLE },
        { name: "description", content: DESC },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    }, "/market-watch"),
  component: MarketWatchPage,
});

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
const label = "font-mono text-[11px] uppercase tracking-[0.18em] text-gold";
const panel = "rounded-sm border border-gold/25 bg-[#060d18]/70";
const chip = `rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${focus}`;
const gold =
  "inline-block bg-gold px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-navy-deep transition-opacity hover:opacity-90";

function ItemCard({ item }: { item: MarketWatchItem }) {
  const t = useT();
  return (
    <li className={`${panel} flex min-w-0 flex-col p-6`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className={label}>{item.theme}</p>
        <p className="font-mono text-[11px] text-muted-foreground">{item.region} · {item.date}</p>
      </div>
      <h3 className="text-balance mt-5 text-xl font-normal leading-snug text-foreground">{item.headline}</h3>
      <p className="text-pretty mt-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
      <hr className="my-5 border-white/10" />
      <p className={label}>WHY IT MATTERS</p>
      <p className="text-pretty mt-2 text-sm leading-relaxed text-foreground/85">{item.whyItMatters}</p>
      <div className="mt-auto pt-6">
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener nofollow"
          className={`text-sm text-gold hover:underline ${focus}`}
        >
          {t("Read the original at")} <span translate="no">{item.sourceName}</span> →
        </a>
      </div>
    </li>
  );
}

function MarketWatchPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const edition = currentEdition;
  const themes = themesOf(edition.items);
  const active = themes.find((theme) => themeSlug(theme) === search.theme);
  const shown = itemsForTheme(edition.items, active ? search.theme : undefined);

  const pick = (theme: string | undefined) => {
    void navigate({
      to: ".",
      search: theme ? { theme: themeSlug(theme) } : {},
      replace: true,
      resetScroll: false,
    });
  };
  const pill = (on: boolean) =>
    `${chip} ${on ? "border-gold bg-gold text-navy-deep" : "border-gold/30 text-foreground/80 hover:border-gold hover:text-gold"}`;

  return (
    <div className="min-h-screen bg-navy">
      <ScrollProgress />
      <Nav />
      <main>
        <section className="bg-navy-deep px-6 pt-40 pb-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="min-w-0">
              <Reveal><p className="text-eyebrow text-gold">HERA MARKET WATCH</p></Reveal>
              <Reveal delay={0.1}>
                <h1 className="text-balance mt-6 text-4xl font-light leading-[1.08] tracking-tight text-foreground sm:text-5xl">
                  What moved at sea this week, and why it matters
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-pretty mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
                  A short weekly selection of maritime security and trade developments, summarised in our own words by the Seker team, with a link to every original source.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs tracking-[0.12em] text-foreground/80">
                  <li>Edition {edition.number}</li>
                  <li>Week ending {edition.weekEnding}</li>
                  <li>{edition.items.length} developments</li>
                </ul>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <aside className={`${panel} p-6 sm:p-8`}>
                <p className={label}>THE WEEK IN BRIEF</p>
                <h2 className="text-balance mt-4 text-2xl font-light leading-snug text-foreground">{edition.briefTitle}</h2>
                <p className="text-pretty mt-3 text-sm leading-relaxed text-muted-foreground">{edition.briefText}</p>
                <ul className="mt-6 divide-y divide-white/10 border-t border-white/10">
                  {edition.items.map((item) => (
                    <li key={item.headline} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                      <span className="text-sm text-foreground/85">{item.region}</span>
                      <span className={label}>{item.theme}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          </div>
        </section>

        <section className="px-6 pt-16 pb-24">
          <div className="mx-auto max-w-6xl">
            <div role="group" aria-label="Filter by theme" className="flex flex-wrap gap-2">
              <button type="button" aria-pressed={!active} onClick={() => pick(undefined)} className={pill(!active)}>
                All
              </button>
              {themes.map((theme) => (
                <button key={theme} type="button" aria-pressed={active === theme} onClick={() => pick(theme)} className={pill(active === theme)}>
                  {theme}
                </button>
              ))}
            </div>
            <ul data-testid="market-watch-cards" className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((item) => <ItemCard key={item.headline} item={item} />)}
            </ul>
          </div>
        </section>

        <section className="px-6 pb-24" aria-labelledby="past-editions">
          <div className="mx-auto max-w-6xl border-t border-white/10 pt-16">
            <h2 id="past-editions" className="text-3xl font-light text-foreground">Past editions</h2>
            {pastEditions.length === 0 ? (
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Each new edition moves the previous one here. This is the first edition.
              </p>
            ) : (
              <div className="mt-8 space-y-3">
                {pastEditions.map((past) => (
                  <details key={past.number} className={`${panel} group`}>
                    <summary className={`flex cursor-pointer flex-wrap items-baseline gap-x-6 gap-y-1 p-5 ${focus}`}>
                      <span className={label}>Edition {past.number}</span>
                      <span className="font-mono text-[11px] text-muted-foreground">Week ending {past.weekEnding}</span>
                      <span className="min-w-0 basis-full text-base text-foreground sm:basis-auto">{past.briefTitle}</span>
                    </summary>
                    <ul className="grid gap-5 border-t border-white/10 p-5 md:grid-cols-2 lg:grid-cols-3">
                      {past.items.map((item) => <ItemCard key={item.headline} item={item} />)}
                    </ul>
                  </details>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="bg-navy-deep px-6 py-24 text-center">
          <Reveal>
            <h2 className="text-balance mx-auto max-w-3xl text-2xl font-light text-foreground sm:text-3xl">
              Watching a vessel, a fleet or a stretch of sea of your own?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/access" className={`${gold} mt-10 ${focus}`}>Request access to HERA AI</Link>
          </Reveal>
        </section>

        <section className="px-6 py-12">
          <p className="text-pretty mx-auto max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            HERA Market Watch is published by Seker for information only. Each item is a short summary in our own words of publicly available reporting, with a link to the original publisher, who owns the reporting. We do not reproduce articles. It is not legal, investment or operational advice, and the facts remain those of the cited sources.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
