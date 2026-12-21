import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, CloudDownload, History, ScanSearch, type LucideIcon } from "lucide-react";
import { Footer, Nav, ScrollProgress } from "@/components/seker/Chrome";
import { Reveal } from "@/components/seker/primitives";
import {
  PILOT_MAILTO, currentAnnouncement, currentClients, currentDelivery, currentHero, currentPilot, currentSignals,
} from "@/content/current";
import { twoDigits } from "@/lib/market-watch";
import { localizeHead } from "@/i18n/head";

const TITLE = "HERA Current | Daily maritime intelligence for commodity markets | Seker";
const DESC =
  "HERA Current turns space-based maritime intelligence into daily signals on global energy and trade flows for traders, funds and analysts.";

export const Route = createFileRoute("/current")({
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
    }, "/current"),
  component: CurrentPage,
});

const DELIVERY_ICONS: LucideIcon[] = [History, BadgeCheck, CloudDownload, ScanSearch];

/** Numbered Space Mono label with the section heading under it. */
function SectionHead({ n, label, title, id }: { n: string; label: string; title: string; id: string }) {
  return (
    <>
      <p className="mw-head mw-mono">
        <span className="mw-cyan">{n}</span>
        <span className="mw-gold">{label}</span>
        <span aria-hidden className="mw-rule" />
      </p>
      <h2 id={id} className="hc-h2">{title}</h2>
    </>
  );
}

function PilotButton() {
  return <a href={PILOT_MAILTO} className="mw-btn mw-btn-gold">Request a pilot{" →"}</a>;
}

function CurrentPage() {
  return (
    <div className="mw">
      <div aria-hidden className="mw-sky"><div className="mw-orbit" /></div>
      <ScrollProgress />
      <Nav />
      <main className="mw-wrap">
        <section className="mw-hero hc-hero">
          <div className="min-w-0">
            <Reveal>
              <p className="mw-mono mw-cyan" style={{ fontSize: 12 }}>
                <span aria-hidden className="hc-dot" />{currentHero.label}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mw-h1" translate="no" style={{ marginTop: 24 }}>
                <img
                  src="/brand/hera-current-logo-white.png"
                  alt="HERA Current"
                  width={836}
                  height={790}
                  fetchPriority="high"
                  className="block h-auto w-full max-w-[260px] sm:max-w-[380px]"
                />
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mw-tag hc-tag">{currentHero.subtitle}</p>
              <p className="hc-lead">{currentHero.body}</p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mw-btns hc-btns">
                <PilotButton />
                <a href="#announcement" className="mw-mono mw-link">Read the announcement{" ↓"}</a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mw-section" aria-labelledby="hc-01">
          <SectionHead n="01" label="SIGNALS" title="What you get" id="hc-01" />
          <ul data-testid="current-signals" className="hc-cards">
            {currentSignals.map((signal, i) => (
              <li key={signal.title} className="mw-panel mw-card">
                <div className="mw-head mw-mono">
                  <span className="mw-gold">SIGNAL {twoDigits(i + 1)}</span>
                  <span aria-hidden className="mw-rule" />
                </div>
                <h3 translate="no">{signal.title}</h3>
                <p className="hc-text">{signal.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mw-section" aria-labelledby="hc-02">
          <SectionHead n="02" label="CLIENTS" title="Who it is for" id="hc-02" />
          <ul data-testid="current-clients" className="mw-themes hc-cols">
            {currentClients.map((client) => (
              <li key={client.title}>
                <h3>{client.title}</h3>
                <p className="hc-text">{client.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mw-section" aria-labelledby="hc-03">
          <SectionHead n="03" label="DELIVERY" title="Built for data teams" id="hc-03" />
          <ul data-testid="current-delivery" className="hc-delivery">
            {currentDelivery.map((item, i) => {
              const Icon = DELIVERY_ICONS[i] ?? History;
              return (
                <li key={item.title}>
                  <Icon aria-hidden className="hc-icon" strokeWidth={1.25} />
                  <p className="hc-text"><strong>{item.title}</strong>{" "}<span>{item.text}</span></p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mw-section" id="announcement" aria-labelledby="hc-04">
          <SectionHead n="04" label="ANNOUNCEMENT" title="From our founder" id="hc-04" />
          <figure className="mw-panel hc-quote">
            <blockquote>{currentAnnouncement.quote}</blockquote>
            <figcaption>
              <span className="hc-by">{currentAnnouncement.attribution}</span>
              <span className="mw-mono mw-muted">{currentAnnouncement.dateline}</span>
            </figcaption>
          </figure>
        </section>

        <section className="mw-panel mw-panel-cyan mw-cta hc-pilot" aria-labelledby="hc-05">
          <p className="mw-mono"><span className="mw-cyan">05</span>{" · "}<span className="mw-gold">PILOTS</span></p>
          <h2 id="hc-05">{currentPilot.title}</h2>
          <p className="hc-lead">{currentPilot.body}</p>
          <div className="mt-9"><PilotButton /></div>
        </section>
        <div className="h-20" />
      </main>
      <Footer />
    </div>
  );
}
