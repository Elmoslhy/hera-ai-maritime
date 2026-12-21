import { Link } from "@tanstack/react-router";
import { Reveal } from "./primitives";
import { bundledFeed } from "@/data/marketWatch";
import { twoDigits, type MarketWatchFeed } from "@/lib/market-watch";
import { useLocale } from "@/i18n/context";
import { addWording } from "@/i18n/dict";

/** How many of the current edition's headlines the homepage band shows. */
export const TEASER_HEADLINES = 3;

/** Homepage band pointing to /market-watch; everything in it is read from the current edition. */
export function MarketWatchTeaser({ feed = bundledFeed }: { feed?: MarketWatchFeed }) {
  const locale = useLocale();
  addWording(locale, feed.translations?.[locale as "fr"]);
  const edition = feed.currentEdition;
  return (
    <section className="mw-band" aria-labelledby="mw-teaser-title">
      <Reveal>
        <div data-testid="market-watch-teaser" className="mw-panel mw-band-grid">
          <div className="min-w-0">
            <p className="mw-mono mw-gold flex flex-wrap items-center gap-y-6">
              <img
                src="/brand/hera-watch-logo-horizontal-white.png"
                alt="HERA Watch"
                translate="no"
                width={1607}
                height={255}
                loading="lazy"
                className="me-6 h-7 w-auto"
              />
              <span className="whitespace-nowrap"><span aria-hidden>·</span> EDITION {twoDigits(edition.number)}</span>
            </p>
            <p className="mw-mono mw-cyan mt-6">{edition.dayName} {edition.date}</p>
            <h2 id="mw-teaser-title">What moved at sea today.</h2>
            <p className="mw-band-text">
              A daily selection of maritime security and trade developments, summarised by the Seker team with a link to every source.
            </p>
            <Link to="/market-watch" className="mw-btn mw-btn-gold mt-8">READ TODAY'S WATCH{" →"}</Link>
          </div>
          <ol className="mw-rows min-w-0">
            {edition.items.slice(0, TEASER_HEADLINES).map((item, i) => (
              <li key={item.headline}>
                <Link to="/market-watch" className="mw-row">
                  <span className="mw-mono mw-cyan">{twoDigits(i + 1)}</span>
                  <span className="min-w-0">
                    <span className="mw-mono mw-muted block">{item.theme}</span>
                    <span className="mw-row-title">{item.headline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  );
}
