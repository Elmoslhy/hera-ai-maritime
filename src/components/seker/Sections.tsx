import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { z } from "zod";
const heroSar = { url: "/media/company-hero-sar-port.jpg" };
import ocean from "@/assets/ocean.jpg";
import vessels from "@/assets/vessels.jpg";
import { SekerLogo } from "./Logo";
import { HeroScene } from "./HeroScene";
import { Reveal, SectionBackground } from "./primitives";
import { IndustryExplorer } from "./IndustryExplorer";
import { useLocale, useT } from "@/i18n/context";
import { BrandFilm } from "./BrandFilm";
import { sekerSourceImage } from "@/content/hera-images";

const PIPELINE_SENSORS = ["AIS-T", "AIS-S", "SAR", "RF", "THERMAL INFRARED", "GNSS"];
const PIPELINE_STEPS = [
  ["01", "SENSE", "Six independent sensors watch sea and land."],
  ["02", "FUSE", "HERA AI tests every source against the others."],
  ["03", "PROVE", "Every finding carries a confidence score and the evidence behind it."],
  ["04", "DECIDE", "Alerts, briefings and API outputs your team can act on and defend."],
] as const;

/** Short introduction to the company name, shown directly under the hero. */
export function NameSection() {
  return (
    <section className="bg-navy-deep px-6 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.22em] text-gold sm:text-[13px]">OUR NAME</p>
          <h2 className="text-balance mt-4 text-3xl font-light tracking-tight text-foreground sm:text-5xl">Named after the ancient Egyptian falcon.</h2>
          <p className="text-pretty mt-5 max-w-2xl text-lg font-light leading-relaxed text-foreground/85">
            Seker, also spelled Sokar, is the ancient Egyptian falcon. Like the falcon, we see everything from high above and miss nothing. That is how we watch the sea.
          </p>
        </Reveal>
        <Reveal>
          <img
            src="/media/seker-falcon.jpg"
            alt="Seker in ancient Egyptian art, a standing figure with a falcon head."
            width={1024}
            height={1536}
            loading="lazy"
            decoding="async"
            className="mx-auto aspect-[2/3] w-full max-w-sm rounded-lg object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

export function SensorToDecisionSection() {
  const reduce = useReducedMotion();
  return (
    <section className="relative bg-navy px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="text-balance text-3xl font-light tracking-tight text-foreground sm:text-5xl">From sensor to decision</h2>
        </Reveal>
        <div className="relative mt-14">
          {/* connector: horizontal on desktop, vertical on mobile */}
          <div aria-hidden className="absolute start-[7px] top-2 bottom-2 w-px bg-cyan/40 lg:start-0 lg:end-0 lg:top-[7px] lg:bottom-auto lg:h-px lg:w-auto" />
          {!reduce && (
            <>
              <motion.span
                aria-hidden
                className="absolute start-0 top-0 hidden h-[15px] w-[15px] rounded-full bg-gold shadow-[0_0_16px_4px_rgba(201,168,76,0.6)] lg:block"
                initial={{ insetInlineStart: "0%", opacity: 0 }}
                whileInView={{ opacity: 1, insetInlineStart: ["0%", "75%"] }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.3 },
                  insetInlineStart: { duration: 3.2, ease: "easeInOut", delay: 0.3, repeat: Infinity, repeatType: "mirror" },
                }}
              />
              <motion.span
                aria-hidden
                className="absolute start-0 top-0 h-[15px] w-[15px] rounded-full bg-gold shadow-[0_0_16px_4px_rgba(201,168,76,0.6)] lg:hidden"
                initial={{ top: "0%", opacity: 0 }}
                whileInView={{ opacity: 1, top: ["0%", "85%"] }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.3 },
                  top: { duration: 3.2, ease: "easeInOut", delay: 0.3, repeat: Infinity, repeatType: "mirror" },
                }}
              />
            </>
          )}
          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {PIPELINE_STEPS.map(([num, name, text], i) => (
              <li key={name} className="relative ps-10 lg:ps-0 lg:pt-10">
                <span aria-hidden className="absolute start-0 top-0 h-[15px] w-[15px] rounded-full border border-cyan bg-navy" />
                <Reveal delay={i * 0.1}>
                  <p className="font-mono text-[13px] tracking-[0.2em] text-gold">{num} {name}</p>
                  <p className="text-pretty mt-3 text-base leading-relaxed text-foreground">{text}</p>
                  {i === 0 && (
                    <div className="mt-5">
                      <span className="rounded-[2px] border border-cyan/40 bg-cyan/10 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-cyan">ALL LIVE TODAY</span>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {PIPELINE_SENSORS.map((c) => (
                          <li key={c} className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-cyan">{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// Lowercase "i" whose own dot is replaced by the brand gold tittle.
function DotI() {
  return (
    <span className="relative inline-block text-transparent before:absolute before:inset-0 before:text-foreground before:content-['ı']">
      i<span aria-hidden="true" className="absolute left-1/2 top-[0.23em] h-[0.11em] w-[0.11em] -translate-x-1/2 rounded-full bg-gold" />
    </span>
  );
}

export function HeroSection() {
  const locale = useLocale();
  const t = useT();
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20 pb-24">
      
      <div className="absolute inset-0 bg-navy-deep" />
      <HeroScene />
      <div className="relative z-10 flex w-full flex-col items-center px-6 text-center">
        <Reveal>
          <SekerLogo className="mx-auto w-[min(72vw,460px)] text-foreground" />
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative mt-9 sm:mt-10">
            {/* soft navy scrim so the gold label stays readable over the bright side of the Earth */}
            <div className="pointer-events-none absolute -inset-x-8 -inset-y-3 bg-[radial-gradient(ellipse_at_center,rgba(6,12,21,0.95)_0%,rgba(6,12,21,0.74)_58%,transparent_80%)] blur-md" />
            <p className="relative font-mono text-[11px] tracking-[0.22em] text-gold sm:text-[13px]">SPACE INTELLIGENCE</p>
          </div>
          <h1 aria-label="Precise intelligence for critical decisions." className="text-balance mt-4 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
            {locale === "en" ? (
              <>Prec<DotI />se <DotI />ntell<DotI />gence<br />for cr<DotI />t<DotI />cal dec<DotI />s<DotI />ons.</>
            ) : (
              // The gold dots belong to the English letterforms; other languages show the plain headline.
              <>{t("Precise intelligence")}<br />{t("for critical decisions.")}</>
            )}
          </h1>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="relative mx-auto mt-7 max-w-2xl lg:max-w-[560px]">
            {/* soft navy scrim so the copy stays readable over the bright side of the Earth */}
            <div className="pointer-events-none absolute -inset-x-12 -inset-y-9 bg-[radial-gradient(ellipse_at_center,rgba(6,12,21,0.9)_0%,rgba(6,12,21,0.6)_45%,transparent_76%)] blur-2xl" />
            <p className="hero-lead relative text-pretty text-[15px] font-normal leading-[1.75] text-foreground/90 sm:text-lg">
              SEKER fuses six independent sensors to find all ships, including the dark fleet. Our intelligence tells navies, insurers, traders, ports and banks who each ship is, what it is doing and what risk it carries, with a confidence score on every finding.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.4} className="w-full max-w-[560px]">
          <div className="relative mt-8 w-full rounded-md border border-gold/40 bg-navy-deep/90 px-5 py-5 shadow-2xl backdrop-blur-md sm:px-8 sm:py-6">
            <div className="flex items-center justify-center gap-3">
              <span aria-hidden className="h-px w-6 bg-gold/60 sm:w-10" />
              <span className="whitespace-nowrap font-mono text-xs font-bold tracking-[0.24em] text-gold sm:text-sm">NEW FROM SEKER</span>
              <span aria-hidden className="h-px w-6 bg-gold/60 sm:w-10" />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Link to="/market-watch" className="flex items-center justify-center gap-2 rounded-sm border border-cyan/35 bg-cyan/10 px-4 py-3 font-mono text-xs font-bold tracking-[0.1em] text-foreground transition-colors hover:border-gold/60 hover:bg-gold/10 hover:text-gold sm:text-sm">
                <span translate="no">HERA MARKET WATCH</span><span aria-hidden className="text-gold">→</span>
              </Link>
              <Link to="/current" className="flex items-center justify-center gap-2 rounded-sm border border-cyan/35 bg-cyan/10 px-4 py-3 font-mono text-xs font-bold tracking-[0.1em] text-foreground transition-colors hover:border-gold/60 hover:bg-gold/10 hover:text-gold sm:text-sm">
                <span translate="no">HERA CURRENT</span><span aria-hidden className="text-gold">→</span>
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.5}>
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
            <Link
              to="/"
              hash="film"
              className="inline-block bg-gold px-9 py-4 font-mono text-sm font-bold tracking-[0.22em] text-navy-deep transition-opacity hover:opacity-90"
            >
              SEE IT IN ACTION →
            </Link>
            <Link to="/" hash="contact" className="text-sm text-foreground underline decoration-gold/60 underline-offset-4 hover:text-gold">
              Book a demo
            </Link>
          </div>
        </Reveal>
      </div>
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-mono text-[9px] tracking-[0.3em] text-muted-foreground/70">
          SCROLL TO EXPLORE
        </span>
        <svg
          width="20"
          height="46"
          viewBox="0 0 22 52"
          fill="none"
          aria-hidden
          className="animate-bounce text-foreground/50"
        >
          <rect x="1" y="1" width="20" height="32" rx="10" stroke="currentColor" strokeWidth="1" />
          <circle cx="11" cy="10" r="2" fill="currentColor" />
          <path d="M5 40l6 5 6-5" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M5 46l6 5 6-5" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5" />
        </svg>
      </div>
    </section>
  );
}

export function LaunchSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* full-screen video background */}
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover"
          poster={vessels}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/hero-video.webm" type='video/webm; codecs="vp9"' />
        </video>
        <div className="absolute inset-0 bg-navy/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_0%,rgba(9,18,31,0.85)_80%)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl py-24 text-center">
        <Reveal>
          <p className="text-eyebrow text-gold">Vessel Intelligence</p>
        </Reveal>
        <Reveal delay={0.12}>
          <h2 className="text-balance mt-7 text-4xl font-light leading-[1.05] tracking-tight text-foreground sm:text-7xl">
            Know every vessel.
          </h2>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="text-pretty mx-auto mt-7 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            One intelligence profile per vessel, updated continuously.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-4 text-start sm:grid-cols-2 lg:grid-cols-3">
          {PROFILE.map(([t, b], i) => (
            <Reveal key={t} delay={0.3 + i * 0.06}>
              <div className="h-full rounded-sm border border-gold/25 bg-[#060d18]/70 backdrop-blur-md">
                <div className="flex items-center gap-3 border-b border-gold/15 px-4 py-3">
                  <span className="font-mono text-xs tracking-[0.22em] text-gold">0{i + 1}</span>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-foreground">{t}</span>
                </div>
                <p className="text-pretty px-4 py-4 text-sm leading-relaxed text-muted-foreground">{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROFILE: [string, string][] = [
  ["Identity and ownership", "Who the vessel is, who owns it, and every name, flag and identity it has used."],
  ["Voyages and port calls", "Where it has been, where it is going and how it got there."],
  ["Cargo and draught", "How loaded it is and how much it is likely carrying."],
  ["Encounters at sea", "Which vessels it met, for how long, and whether either stopped broadcasting."],
  ["Flag and compliance", "Whether its flag is genuine and its certificates and inspections are in order."],
  ["Risk indicators", "Sanctions exposure, identity changes and behaviour that does not add up."],
];


const GET_IT: {
  title: string;
  line: string;
  label: string;
  kind: "access" | "contact";
}[] = [
  {
    title: "HERA AI Platform",
    line: "See every ship, alert and briefing in one place.",
    label: "PLATFORM LOGIN →",
    kind: "access",
  },
  {
    title: "HERA AI API",
    line: "Plug checked vessel data straight into your own systems.",
    label: "ASK FOR API ACCESS →",
    kind: "contact",
  },
  {
    title: "Seker Briefings",
    line: "Written briefs on the ships and waters you care about, with the evidence behind each finding.",
    label: "ASK FOR A BRIEFING →",
    kind: "contact",
  },
];

const getItLink =
  "mt-auto inline-block self-start pt-6 font-mono text-[11px] tracking-[0.2em] text-cyan transition-colors hover:text-gold";

export function GetItSection() {
  return (
    <section id="get-it" className="scroll-mt-24 bg-navy-deep px-6 py-28">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="text-center">
          <p className="text-eyebrow text-gold">How you get it</p>
          <h2 className="text-balance mx-auto mt-6 max-w-3xl text-3xl font-light tracking-tight text-foreground sm:text-5xl">
            Three ways to use HERA AI.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {GET_IT.map((x, i) => (
            <Reveal key={x.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-lg border border-white/10 bg-navy/70 p-6">
                <span className="block h-1.5 w-1.5 rounded-full bg-cyan" />
                <h3 className="mt-4 text-lg font-light text-foreground">{x.title}</h3>
                <p className="text-pretty mt-2 text-sm font-light text-muted-foreground">{x.line}</p>
                {x.kind === "access" ? (
                  <Link to="/access" className={getItLink}>
                    {x.label}
                  </Link>
                ) : (
                  <Link to="/" hash="contact" className={getItLink}>
                    {x.label}
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection() {
  return (
    <section id="industries" className="scroll-mt-24 bg-navy px-6 py-28">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="text-center">
          <p className="text-eyebrow text-gold">Industries</p>
          <h2 className="text-balance mx-auto mt-6 max-w-3xl text-3xl font-light tracking-tight text-foreground sm:text-5xl">
            Built for decisions at sea and on land.
          </h2>
        </Reveal>
        <IndustryExplorer />
      </div>
    </section>
  );
}

const WHY: [string, string][] = [
  ["INDEPENDENT OBSERVATION", "Built on independent sources, not only on what ships choose to report."],
  ["GROUND TRUTH FROM PORTS", "Port sources worldwide confirm what ships actually did alongside."],
  ["EVERY INDUSTRY, ONE RECORD", "The same fused record answers the trader, the insurer, the bank, the port and the navy, each in the format they already work with."],
  ["SOVEREIGN BY DESIGN", "An EU-developed maritime intelligence platform with EU-owned intellectual property, EU-based operations, and sensitive data stored, analysed and accessed exclusively within the EU."],
];

const CHIPS = ["SHIP REGISTRY", "AIS-T", "AIS-S", "SAR", "RF", "THERMAL INFRARED", "GNSS", "OPTICAL", "PORT SOURCES", "SANCTIONS LISTS", "FUSED IN HERA AI"];

export function ConstellationSection() {
  return (
    <section className="relative overflow-hidden px-6 py-28">
      <SectionBackground
        src={heroSar.url}
        alt="Radar view of a busy port with many bright vessel returns tracked by SEKER"
        overlay="bg-navy/84"
        imgClassName="object-[86%_74%] md:object-[62%_50%]"
      />
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <Reveal>
          <p className="text-eyebrow text-gold">Why SEKER</p>
        </Reveal>
        <Reveal delay={0.12}>
          <h2 className="mt-6 text-balance text-3xl font-light leading-[1.1] tracking-tight text-foreground sm:text-6xl">
            Every source fused. One confidence score.
          </h2>
          <p className="text-pretty mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            HERA AI fuses ship registry and ownership data, terrestrial and satellite AIS, radar and optical satellite imagery, port sources and official sanctions lists into one record per vessel. Every source is tested against the others, so each answer carries a confidence score and the evidence behind it. That is the intelligence every maritime industry is looking for, delivered end to end.
          </p>
        </Reveal>
        <Reveal className="mt-10">
          <img src={sekerSourceImage.src} alt={sekerSourceImage.alt} width={3200} height={1800} loading="lazy" className="block h-auto w-full" />
        </Reveal>
        <div className="mt-10 grid gap-4 text-start sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(([t, b], i) => (
            <Reveal key={t} delay={0.18 + i * 0.06}>
              <div className="h-full rounded-sm border border-gold/25 bg-[#060d18]/70 p-5 backdrop-blur-md">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{t}</p>
                <p className="text-pretty mt-3 text-sm leading-relaxed text-muted-foreground">{b}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {CHIPS.map((c) => (
              <span
                key={c}
                className={`rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] ${
                  c === "FUSED IN HERA AI" ? "border-gold/40 bg-gold/10 text-gold" : "border-cyan/25 bg-cyan/5 text-cyan"
                }`}
              >
                {c}
              </span>
            ))}
          </div>
          <Link to="/constellation" hash="whats-next" className="mt-8 inline-block font-mono text-[11px] tracking-[0.2em] text-cyan hover:text-gold">What's next: SEKER-1 · SEKER-2 →</Link>
        </Reveal>
      </div>
    </section>
  );
}

export function ProblemSection() {
  return (
    <section className="relative overflow-hidden bg-navy-deep px-6 py-24">
      <SectionBackground src={ocean} alt="Moonlit dark sea" overlay="bg-navy-deep/92" />
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="text-eyebrow text-gold">WHY ACCURACY MATTERS</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-balance mt-6 text-3xl font-light tracking-tight text-foreground sm:text-5xl">
            A wrong answer at sea is expensive.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-pretty mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Every ship reports its own name and position from a transponder. Signals are self-declared and can be switched off or faked.&nbsp;
            <br />Any decision built on self-reported data inherits its blind spots.&nbsp;
            <br />Europe cannot enforce sanctions, protect seabed infrastructure, or police its waters on a ship’s own reported data.
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm sm:grid-cols-3">
          {[
            ["INSURING THE WRONG SHIP", "You pay the claim."],
            ["TRADING WITH THE WRONG SHIP", "You pay the fine. Sanctions penalties now reach hundreds of millions."],
            ["MISSING THE WRONG SHIP", "The drugs, the illegal catches or the threats get through."],
          ].map(([t, d]) => (
            <div key={t} className="bg-navy px-6 py-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{t}</p>
              <p className="text-pretty mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <Reveal>
          <p className="text-pretty mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-foreground">
            Every HERA AI answer comes with a confidence score.&nbsp;
            <br />You know how sure we are before you act.
          </p>
        </Reveal>
        <div id="film" className="scroll-mt-24" />
        <Reveal delay={0.1} className="mt-16">
          <p className="text-eyebrow text-gold">See it working</p>
          <h2 className="text-balance mx-auto mt-4 max-w-3xl text-2xl font-light tracking-tight text-foreground sm:text-4xl">
            Three minutes. How HERA AI finds the ships that do not want to be seen.
          </h2>
          <p className="text-pretty mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Dark ships, meetings at sea, spoofed positions and cargo that is not
            declared, shown in the platform your team would use.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-10">
          <BrandFilm />
        </Reveal>
        <Reveal delay={0.2} className="mt-10">
          <Link
            to="/"
            hash="contact"
            className="inline-block bg-gold px-9 py-4 font-mono text-sm font-bold tracking-[0.22em] text-navy-deep transition-opacity hover:opacity-90"
          >
            BOOK A DEMO →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const WHY_NOW: [string, string, string][] = [
  ["138 → <10", "Cargo ships crossing a day, 2025 vs October 2026", "text-alert"],
  ["0.25% → 10%", "War-risk premium as a share of a ship's value", "text-cyan"],
];

const FLASHPOINTS: [string, string][] = [
  ["Strait of Hormuz", "Traffic collapses, ships go dark and positions are jammed."],
  ["Red Sea", "Attacks on shipping have pushed trade around Africa."],
  ["Black Sea", "War-risk zones, grain corridors and sanctions evasion."],
  ["Baltic Sea", "Shadow tankers and damage to undersea cables."],
  ["South China Sea", "Disputed waters on one of the busiest trade routes."],
];

const HORMUZ_DOES: [string, string][] = [
  ["See what is really happening", "Which ships really pass a chokepoint, which wait at anchor and which positions are jammed or fake."],
  ["Keep ships clear of danger", "Alerts on jamming, dark ships and seizures in the waters you sail."],
  ["Price the real risk", "Where a ship really was and who it really is, before you set the war-risk premium."],
  ["Read supply early", "Real transits, waiting tankers and dark convoys, for oil, gas and freight markets."],
  ["Know who is arriving", "Identity and sanctions status before a ship reaches your berth."],
];

export function WhyNowSection() {
  return (
    <section className="relative overflow-hidden bg-navy-deep px-6 py-24">
      <SectionBackground src={ocean} alt="Moonlit dark sea" overlay="bg-navy-deep/92" />
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="text-eyebrow text-gold">Why now</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-balance mt-6 text-3xl font-light tracking-tight text-foreground sm:text-5xl">
            Tension at sea keeps rising.
            <span className="mt-2 block text-gold">Every flashpoint makes a ship's own signal less reliable.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-pretty mx-auto mt-8 max-w-2xl text-base leading-relaxed text-foreground/85">
            Conflict, sanctions and signal jamming now reach every major sea lane, from the Gulf and the Red Sea to the Black Sea, the Baltic and the waters of Asia. Each flashpoint pushes more ships to go dark or fake their position, and more insurers, traders, ports and navies to look for answers that do not depend on what a ship reports.
          </p>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 text-start backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-5">
          {FLASHPOINTS.map(([t, l]) => (
            <div key={t} className="bg-navy px-5 py-6">
              <p className="text-base text-gold">{t}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-gold">One example · Strait of Hormuz, 2026</p>
        <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm sm:grid-cols-2">
          {WHY_NOW.map(([v, l, t]) => (
            <StatBlock key={l} value={<span className={`font-mono text-4xl sm:text-5xl ${t}`}>{v}</span>} label={l} />
          ))}
        </div>
        <Reveal delay={0.1}>
          <p className="text-pretty mx-auto mt-10 max-w-2xl text-base leading-relaxed text-foreground/85">
            Hormuz will not be the last flashpoint. The need for independent answers grows with each one.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-gold">What HERA AI does when tension rises</p>
        </Reveal>
        <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-white/5 text-start backdrop-blur-sm">
          {HORMUZ_DOES.map(([t, l], i) => (
            <div key={t} className={`grid grid-cols-1 gap-2 bg-navy px-6 py-5 sm:grid-cols-[minmax(0,16rem)_1fr] sm:gap-8 ${i ? "border-t border-white/10" : ""}`}>
              <p className="text-base text-gold">{t}</p>
              <p className="text-base leading-relaxed text-foreground">{l}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">On the HERA AI platform, by API or as written briefings.</p>
        <p className="mt-5 font-mono text-[10px] leading-relaxed tracking-[0.18em] text-muted-foreground/70">
          JMIC OCT 2026 · MARSH; INSURANCE BUSINESS 2026
        </p>
      </div>
    </section>
  );
}

const PROOF: [string, string][] = [
  ["16", "HERA AI capabilities live today"],
  ["5", "Official sanctions lists screened"],
  ["Q4 2028", "In-orbit demonstration of our own payload"],
  ["Independent", "Not owned by any data reseller or platform"],
];

export function ProofSection() {
  return (
    <section className="bg-navy-deep px-6 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/5 text-center sm:grid-cols-2 lg:grid-cols-4">
        {PROOF.map(([v, l], i) => (
          <StatBlock key={l} value={<span className={`font-mono text-4xl ${i % 2 ? "text-cyan" : "text-gold"}`}>{v}</span>} label={l} />
        ))}
      </div>
    </section>
  );
}

function StatBlock({ value, label, hera }: { value: React.ReactNode; label: string; hera?: string }) {
  return (
    <div className="flex flex-col bg-navy px-6 py-10">
      <Reveal className={hera ? "flex flex-1 flex-col" : undefined}>
        {value}
        <p className="mt-3 whitespace-pre-line font-mono text-[9px] leading-relaxed tracking-[0.18em] text-muted-foreground">
          {label.toUpperCase()}
        </p>
        {hera && (
          <div className="mt-auto pt-6">
            <div className="border-t border-white/10 pt-4">
              <p className="font-mono text-[10px] tracking-[0.2em] text-gold">HERA AI</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{hera}</p>
            </div>
          </div>
        )}
      </Reveal>
    </div>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-navy px-6 py-32">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <h2 className="text-balance text-center text-3xl font-light tracking-tight text-foreground sm:text-5xl">
            Tell us the decision you need to make.
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="text-pretty mt-5 text-center text-base text-muted-foreground">
            We will show you the intelligence behind it.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-center font-mono text-sm tracking-[0.14em] text-cyan">
            <a href="mailto:sales@seker-space.com" className="select-all hover:underline">sales@seker-space.com</a>
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  company: z.string().trim().min(1, "Company is required").max(120),
  email: z.string().trim().email("Enter a valid work email").max(255),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const fieldClass =
  "w-full rounded-md border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-gold/60";
const labelClass =
  "mb-2 block font-mono text-[10px] tracking-[0.2em] text-muted-foreground";

function ContactForm() {
  const [values, setValues] = useState({ name: "", company: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website }),
      });
      if (!res.ok) throw new Error("request failed");
      setValues({ name: "", company: "", email: "", message: "" });
      setWebsite("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-10 space-y-5 text-start">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="absolute h-px w-px overflow-hidden opacity-0"
        style={{ position: "absolute", insetInlineStart: "-9999px" }}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="c-name">NAME</label>
          <input id="c-name" className={fieldClass} value={values.name} onChange={set("name")} maxLength={100} placeholder="Jane Doe" />
          {errors.name && <p className="mt-1.5 font-mono text-[10px] text-alert">{errors.name}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="c-company">COMPANY</label>
          <input id="c-company" className={fieldClass} value={values.company} onChange={set("company")} maxLength={120} placeholder="Organisation" />
          {errors.company && <p className="mt-1.5 font-mono text-[10px] text-alert">{errors.company}</p>}
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="c-email">WORK EMAIL</label>
        <input id="c-email" type="email" className={fieldClass} value={values.email} onChange={set("email")} maxLength={255} placeholder="jane@company.com" />
        {errors.email && <p className="mt-1.5 font-mono text-[10px] text-alert">{errors.email}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="c-message">MESSAGE</label>
        <textarea id="c-message" rows={5} className={fieldClass} value={values.message} onChange={set("message")} maxLength={1000} placeholder="What decisions are you trying to make?" />
        {errors.message && <p className="mt-1.5 font-mono text-[10px] text-alert">{errors.message}</p>}
      </div>
      <div className="flex flex-col items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 font-mono text-[11px] tracking-[0.2em] text-navy transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "SENDING…" : "DISCUSS YOUR USE CASE →"}
        </button>
        {status === "sent" && (
          <p className="font-mono text-[10px] tracking-[0.18em] text-cyan">
            Thank you. We will be in touch.
          </p>
        )}
        {status === "error" && (
          <p className="font-mono text-[10px] tracking-[0.18em] text-alert">
            Something went wrong. Please email <a href="mailto:sales@seker-space.com" className="underline">sales@seker-space.com</a> directly.
          </p>
        )}
      </div>
    </form>
  );
}