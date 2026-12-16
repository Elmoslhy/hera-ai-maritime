import { Link } from "@tanstack/react-router";
import { Reveal } from "./primitives";
import { currentEdition } from "@/data/marketWatch";
import { twoDigits } from "@/lib/market-watch";

/** How many of the current edition's headlines the homepage band shows. */
export const TEASER_HEADLINES = 3;

/** Homepage band pointing to /market-watch; everything in it is read from the current edition. */
export function MarketWatchTeaser() {
  const edition = currentEdition;
  return (
    <section className="mw-band" aria-labelledby="mw-teaser-title">
      <Reveal>
        <div data-testid="market-watch-teaser" className="mw-panel mw-band-grid">
          <div className="min-w-0">
            <p className="mw-mono mw-gold">
              <span translate="no">HERA MARKET WATCH</span>{" · "}EDITION {twoDigits(edition.number)}
            </p>
            <p className="mw-mono mw-cyan mt-1.5">WEEK ENDING {edition.weekEnding}</p>
            <h2 id="mw-teaser-title">What moved at sea this week.</h2>
            <p className="mw-band-text">
              A weekly selection of maritime security and trade developments, summarised by the Seker team with a link to every source.
            </p>
            <Link to="/market-watch" className="mw-btn mw-btn-gold mt-8">READ THIS WEEK'S WATCH{" →"}</Link>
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
