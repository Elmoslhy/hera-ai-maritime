import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer, Nav, ScrollProgress } from "@/components/seker/Chrome";
import { Reveal } from "@/components/seker/primitives";
import { bundledFeed } from "@/data/marketWatch";
import { keptEditions, loadMarketWatch, sourcesOf, themesOf, twoDigits, type MarketWatchItem } from "@/lib/market-watch";
import { useLocale, useT } from "@/i18n/context";
import { addWording } from "@/i18n/dict";
import { localizeHead } from "@/i18n/head";

const TITLE = "HERA Market Watch | Seker";
const DESC =
  "A daily selection of maritime security and trade developments, summarised by Seker with links to every original source.";

export const Route = createFileRoute("/market-watch")({
  head: (ctx) =>
    localizeHead(ctx, {
      meta: [
        { title: TITLE },
        { name: "description", content: DESC },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESC },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    }, "/market-watch"),
  loader: () => loadMarketWatch(bundledFeed),
  component: MarketWatchPage,
});

function SectionTitle({ n, title, id }: { n: string; title: string; id: string }) {
  return (
    <h2 id={id} className="mw-head mw-mono">
      <span className="mw-cyan">{n}</span>
      <span className="mw-gold">{title}</span>
      <span aria-hidden className="mw-rule" />
    </h2>
  );
}

/** One source row: number, publisher line, then our headline linking to the original. */
function SourceRow({ item, n, id }: { item: MarketWatchItem; n: number; id?: string }) {
  return (
    <li id={id} className="mw-row">
      <span className="mw-mono mw-cyan">{twoDigits(n)}</span>
      <div className="min-w-0">
        <p className="mw-mono mw-muted">
          <span className="mw-gold" translate="no">{item.sourceName}</span> · {item.date} · {item.theme}
        </p>
        <a href={item.sourceUrl} target="_blank" rel="noopener nofollow" className="mw-row-title">
          {item.headline} <span aria-hidden className="mw-gold">↗</span>
        </a>
      </div>
    </li>
  );
}

/** One compact row inside an opened past edition. */
function PastItem({ item }: { item: MarketWatchItem }) {
  return (
    <li>
      <p className="mw-mono mw-muted">{item.theme} · {item.region} · {item.date}</p>
      <a href={item.sourceUrl} target="_blank" rel="noopener nofollow" className="mw-row-title">
        {item.headline} <span aria-hidden className="mw-gold">↗</span>
      </a>
    </li>
  );
}

function MarketWatchPage() {
  const feed = Route.useLoaderData();
  const locale = useLocale();
  addWording(locale, feed.translations?.[locale as "fr"]);
  const t = useT();
  const edition = feed.currentEdition;
  const pastEditions = feed.pastEditions;
  const items = edition.items;
  const themes = themesOf(items);
  const numberOf = (item: MarketWatchItem) => items.indexOf(item) + 1;

  return (
    <div className="mw">
      <div aria-hidden className="mw-sky"><div className="mw-orbit" /></div>
      <ScrollProgress />
      <Nav />
      <main className="mw-wrap">
        <section className="mw-hero">
          <div className="min-w-0">
            <Reveal>
              <img
                src="/brand/hera-watch-logo-white.png"
                alt="HERA Watch"
                translate="no"
                width={836}
                height={790}
                fetchPriority="high"
                className="mx-auto mb-6 block h-auto w-full max-w-[220px] sm:max-w-[300px]"
              />
            </Reveal>
            <Reveal>
              <p className="mw-mono" style={{ fontSize: 12 }}>
                <span className="mw-gold">HERA AI · </span><span className="mw-cyan">MARKET WATCH</span>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mw-h1">
                <span className="mw-muted">{edition.dayName}</span>
                <span>{edition.date}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mw-tag">
                The maritime picture of the day: the dark fleet, sanctions, chokepoints, smuggling and illegal fishing, selected by the Seker team every weekday morning.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mw-btns">
                <a href="#top-of-the-watch" className="mw-btn mw-btn-gold">READ THE WATCH{" →"}</a>
                <a href="#sources" className="mw-btn">ALL SOURCES{" · "}{items.length}</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <aside className="mw-panel p-7">
              <div className="mw-head mw-mono">
                <span className="mw-gold">TODAY'S RECORD</span>
                <span aria-hidden className="mw-rule" />
                <span className="mw-cyan">EDITION {twoDigits(edition.number)}</span>
              </div>
              <div className="mw-stats">
                <div><strong>{items.length}</strong><span className="mw-mono mw-muted">DEVELOPMENTS</span></div>
                <div><strong>{themes.length}</strong><span className="mw-mono mw-muted">THEMES</span></div>
                <div><strong>{sourcesOf(items).length}</strong><span className="mw-mono mw-muted">SOURCES LINKED</span></div>
              </div>
              <dl className="mw-fields mt-6">
                <div><dt className="mw-mono mw-cyan">date</dt><dd>{edition.date}</dd></div>
                <div><dt className="mw-mono mw-cyan">covering</dt><dd>{edition.coverage}</dd></div>
                <div><dt className="mw-mono mw-cyan">by</dt><dd>Seker analysts</dd></div>
                <div><dt className="mw-mono mw-cyan">sources</dt><dd>public reporting, linked on every item</dd></div>
              </dl>
              <p className="mw-brief">
                {`${t("Today in brief:")} ${t(edition.briefTitle).trim()}. ${t(edition.briefText).trim()}`}
              </p>
            </aside>
          </Reveal>
        </section>

        <section className="mw-section" id="top-of-the-watch" aria-labelledby="mw-01">
          <SectionTitle n="01" title="TOP OF THE WATCH" id="mw-01" />
          <ul data-testid="market-watch-cards" className="mw-cards">
            {items.map((item, i) => (
              <li key={item.headline} className="mw-panel mw-card">
                <div className="mw-head mw-mono">
                  <span className="mw-gold">WATCH {twoDigits(i + 1)}</span>
                  <span aria-hidden className="mw-rule" />
                  <a href={`#source-${twoDigits(i + 1)}`} className="mw-num" aria-label={`${t("Sources")} ${twoDigits(i + 1)}`}>{twoDigits(i + 1)}</a>
                </div>
                <h3>{item.headline}</h3>
                <dl className="mw-fields">
                  <div><dt className="mw-mono mw-cyan">WHERE</dt><dd>{item.region} · {item.date}</dd></div>
                  <div><dt className="mw-mono mw-cyan">WHAT HAPPENED</dt><dd>{item.summary}</dd></div>
                  <div className="mw-why"><dt className="mw-mono mw-gold">WHY IT MATTERS</dt><dd>{item.whyItMatters}</dd></div>
                </dl>
                <div className="mw-card-foot">
                  <span className="mw-mono mw-muted">{item.theme}</span>
                  <a href={item.sourceUrl} target="_blank" rel="noopener nofollow" className="mw-mono mw-link">
                    {t("READ AT")} <span translate="no">{item.sourceName}</span> ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mw-section" aria-labelledby="mw-02">
          <SectionTitle n="02" title="BY THEME" id="mw-02" />
          <ul data-testid="market-watch-themes" className="mw-themes">
            {themes.map((theme) => (
              <li key={theme}>
                <h3>{theme}</h3>
                {items.filter((item) => item.theme === theme).map((item) => (
                  <p key={item.headline}>
                    <a href={`#source-${twoDigits(numberOf(item))}`} className="mw-num" aria-label={`${t("Sources")} ${twoDigits(numberOf(item))}`}>{twoDigits(numberOf(item))}</a>
                    <span>{item.region}</span>
                  </p>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section className="mw-section" id="sources" aria-labelledby="mw-03">
          <SectionTitle n="03" title="SOURCES" id="mw-03" />
          <ol data-testid="market-watch-sources" className="mw-rows">
            {items.map((item, i) => (
              <SourceRow key={item.headline} item={item} n={i + 1} id={`source-${twoDigits(i + 1)}`} />
            ))}
          </ol>
        </section>

        <section className="mw-section" aria-labelledby="mw-04">
          <SectionTitle n="04" title="PAST EDITIONS" id="mw-04" />
          <ul className="mw-rows mw-past">
            {keptEditions(pastEditions).map((past) => (
              <li key={past.number}>
                <details>
                  <summary className="mw-row">
                    <span className="mw-mono mw-cyan">{twoDigits(past.number)}</span>
                    <span className="min-w-0">
                      <span className="mw-mono mw-muted block">
                        <span className="mw-gold">{past.dayName} {past.date}</span>{" · "}{past.items.length}{" "}{past.items.length === 1 ? "item" : "items"}
                      </span>
                      <span className="mw-row-title">{past.briefTitle}</span>
                    </span>
                  </summary>
                  <ol className="mw-past-items">
                    {past.items.map((item) => <PastItem key={item.headline} item={item} />)}
                  </ol>
                </details>
              </li>
            ))}
          </ul>
          <p className="mw-kept">The last ten editions are kept here.</p>
        </section>

        <section className="mw-panel mw-panel-cyan mw-cta">
          <h2>Watching a vessel, a fleet or a stretch of sea of your own?</h2>
          <Link to="/access" className="mw-btn mw-btn-gold mt-9">REQUEST ACCESS TO HERA AI{" →"}</Link>
        </section>

        <p className="mw-note">
          HERA Market Watch is published by Seker every weekday morning, for information only. Each item is a short summary in our own words of publicly available reporting, with a link to the original publisher, who owns the reporting. We do not reproduce articles. It is not legal, investment or operational advice, and the facts remain those of the cited sources.
        </p>
      </main>
      <Footer />
    </div>
  );
}
