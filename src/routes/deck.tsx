import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Satellite, Orbit, Drone, ChevronLeft, ChevronRight, Check, X } from "lucide-react";
import { HeroHud } from "@/components/seker/HeroScene";
import { IntelPanel } from "@/components/seker/IntelPanel";
import { SensorImagers } from "@/components/seker/SensorImagers";
import { FindingCard } from "@/components/seker/UseCases";
import { DeckScenarioMap } from "@/components/seker/DeckMaps";
import { WalkthroughFilm, WalkthroughViewToggle, useWalkthroughView } from "@/components/seker/WalkthroughFilm";
import { cableCorridorCase, cargoClaimCase, originCase, preArrivalCase, transshipmentCase, sensors, useCases, type UseCase } from "@/content/intelligence";
import { LiveMap, DigitalTwin, WindowChrome } from "@/components/seker/Dashboard";
import { OpsMap } from "@/components/seker/UseCases";
import { taskingSection, taskingLanes } from "@/content/intelligence";
import { industries } from "@/content/industries";
import ocean from "@/assets/ocean.jpg";
import vessels from "@/assets/vessels.jpg";
import vesselTop from "@/assets/vessel-top.png";
import satReal from "@/assets/satellite-real.png";
import satNet from "@/assets/satellite-network.jpg";
import globe from "@/assets/earth-globe.png";

export const Route = createFileRoute("/deck")({
  validateSearch: (s: Record<string, unknown>): { slide: number; industry?: string } => ({
    slide: Math.max(1, Number(s.slide) || 1),
    ...(typeof s.industry === "string" ? { industry: s.industry } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Seker Space Intelligence | Deck" },
      { name: "description", content: "Seker Space Intelligence presentation deck for HERA AI." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Seker Space Intelligence | Deck" },
      { property: "og:description", content: "Seker Space Intelligence presentation deck for HERA AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Deck,
});

const W = 1920, H = 1080;

/* ---------- building blocks ---------- */
function Bg({ src, dim = "bg-navy-deep/70", className = "h-full w-full object-cover" }: { src: string; dim?: string; className?: string }) {
  return (
    <div className="deck-bg absolute inset-0">
      <img src={src} alt="" className={className} />
      <div className={`absolute inset-0 ${dim}`} />
    </div>
  );
}
function Text({ children, className = "left-[120px] top-[110px]" }: { children: ReactNode; className?: string }) {
  return <div className={`deck-text absolute z-10 ${className}`}>{children}</div>;
}
function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[24px] uppercase tracking-[0.3em] text-gold">{children}</p>;
}
function Headline({ a, b }: { a: string; b?: string }) {
  return (
    <h2 className="mt-6 text-[104px] font-light leading-[1.02] tracking-tight text-foreground">
      {a}
      {b && (<><br /><span className="text-gold">{b}</span></>)}
    </h2>
  );
}
function Line({ children }: { children: ReactNode }) {
  return <p className="mt-8 max-w-[1000px] text-[32px] font-light text-foreground/80">{children}</p>;
}
function Brackets({ w, h = w, className = "" }: { w: number; h?: number; className?: string }) {
  const c = "absolute h-12 w-12 border-gold";
  return (
    <div className={`absolute ${className}`} style={{ width: w, height: h }}>
      <span className={`${c} left-0 top-0 border-l-[3px] border-t-[3px]`} />
      <span className={`${c} right-0 top-0 border-r-[3px] border-t-[3px]`} />
      <span className={`${c} bottom-0 left-0 border-b-[3px] border-l-[3px]`} />
      <span className={`${c} bottom-0 right-0 border-b-[3px] border-r-[3px]`} />
    </div>
  );
}
function Tag({ tone, children, className = "" }: { tone: "alert" | "cyan" | "gold"; children: ReactNode; className?: string }) {
  const t = { alert: "border-alert/60 text-alert", cyan: "border-cyan/50 text-cyan", gold: "border-gold/50 text-gold" }[tone];
  const d = { alert: "bg-alert", cyan: "bg-cyan", gold: "bg-gold" }[tone];
  return (
    <div className={`absolute whitespace-nowrap rounded border bg-navy-deep/85 px-4 py-2 font-mono text-[20px] tracking-[0.18em] ${t} ${className}`}>
      <span className="flex items-center gap-3"><span className={`blink-dot h-2.5 w-2.5 rounded-full ${d}`} />{children}</span>
    </div>
  );
}
function Hud({ km, ais }: { km: number; ais: "on" | "lost" }) {
  const row = (k: string, on: boolean, lost = false) => (
    <div className="flex items-center justify-between border-t border-white/10 py-3">
      <span className="text-foreground/80">{k}</span>
      <span className={`h-3 w-3 rounded-full ${lost ? "bg-alert shadow-[0_0_10px_var(--color-alert)]" : on ? "bg-cyan shadow-[0_0_10px_var(--color-cyan)]" : "bg-white/20"}`} />
    </div>
  );
  return (
    <div className="deck-text absolute right-[100px] top-1/2 z-10 w-[340px] -translate-y-1/2 rounded-lg border border-white/10 bg-navy/70 p-6 font-mono text-[18px] tracking-[0.18em] backdrop-blur">
      <p className="text-muted-foreground">DISTANCE</p>
      <p className="mb-4 mt-1 text-[44px] tracking-normal text-gold">{km} km</p>
      {row("AIS", ais === "on", ais === "lost")}
      {row("TIR", km === 0)}
      {row("RF", km === 0)}
    </div>
  );
}
function Stars() {
  return (
    <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
      {Array.from({ length: 220 }).map((_, i) => (
        <circle key={i} cx={(i * 137.5) % 1920} cy={(i * 61.8) % 1080} r={i % 7 === 0 ? 1.8 : 0.9} fill="#eef2f7" opacity={i % 3 ? 0.3 : 0.75} />
      ))}
    </svg>
  );
}
function TitleCentre() {
  return (
    <div className="deck-text absolute inset-0 z-10 flex flex-col items-center justify-center text-center">
      <img src="/brand/seker-logo-white.png" alt="Seker Space" translate="no" width={1016} height={463} className="mx-6 h-[165px] w-[520px] object-contain" />
      <h1 className="mt-10 text-[104px] font-light leading-[1.02] tracking-tight text-foreground">
        The right intelligence<br /><span className="text-gold">starts with better data.</span>
      </h1>
    </div>
  );
}
function GlobeScene() {
  return (
    <div className="deck-bg absolute inset-0 bg-navy-deep">
      <Stars />
      <img src={globe} alt="" className="absolute left-1/2 top-1/2 w-[820px] -translate-x-1/2 -translate-y-1/2 opacity-80 drop-shadow-[0_0_120px_rgba(77,217,192,0.25)]" />
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
        <ellipse cx="960" cy="540" rx="640" ry="190" transform="rotate(-14 960 540)" fill="none" stroke="#4dd9c0" strokeWidth="1.5" strokeDasharray="8 10" opacity="0.5" />
        <ellipse cx="960" cy="540" rx="600" ry="260" transform="rotate(22 960 540)" fill="none" stroke="#c9a84c" strokeWidth="1.2" strokeDasharray="4 12" opacity="0.45" />
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(9,18,31,0.55),rgba(9,18,31,0.2)_60%)]" />
    </div>
  );
}

const ICONS = [Satellite, Orbit, Drone];
const selected = taskingLanes
  .flatMap((l, li) => l.passes.filter((p) => p.status === "selected").map((p) => ({ ...p, li })))
  .sort((a, b) => a.start - b.start);

function StatTiles({ items }: { items: string[][] }) {
  return (
    <div className="flex gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
      {items.map(([v, l, t]) => (
        <div key={v} className="w-[380px] bg-navy/85 px-8 py-6">
          <p className={`whitespace-nowrap font-mono leading-none ${v.length > 8 ? "text-[44px] pt-[8px]" : "text-[56px]"} ${t}`}>{v}</p>
          <p className="mt-3 text-[22px] font-light text-foreground/80">{l}</p>
        </div>
      ))}
    </div>
  );
}
type Mark = "y" | "n" | "p";
function Cell({ m }: { m: Mark }) {
  if (m === "y") return <Check className="mx-auto h-8 w-8 text-cyan" aria-label="Yes" />;
  if (m === "n") return <X className="mx-auto h-7 w-7 text-muted-foreground/60" aria-label="No" />;
  return <span className="font-mono text-[20px] tracking-[0.12em] text-gold">Partly</span>;
}
const COMPETITORS: [string, string, Mark[]][] = [
  ["HERA AI", "Seker, Luxembourg", ["y", "y", "y", "y"]],
  ["OrbitSailor", "OHB LuxSpace, Luxembourg", ["n", "n", "y", "y"]],
  ["Unseenlabs", "France", ["y", "n", "p", "y"]],
  ["HawkEye 360", "United States", ["y", "n", "p", "n"]],
  ["ICEYE", "Finland", ["y", "n", "p", "y"]],
  ["Kpler", "Belgian headquarters, US capital", ["n", "y", "y", "p"]],
  ["Windward", "Owned by a US investor", ["p", "y", "y", "n"]],
  ["Lloyd's List Intelligence", "United Kingdom", ["n", "y", "y", "y"]],
];

/* ---------- slides ---------- */
const SLIDES: { title: string; node: ReactNode }[] = [
  {
    title: "Title",
    node: (
      <>
        <GlobeScene />
        <div className="deck-text absolute left-[50px] top-[250px] z-10 h-[500px] w-[268px] origin-top-left scale-[1.35] [&>*]:!left-0 [&>*]:!right-auto [&>*]:!top-0 [&>*]:!translate-y-0 [&>*]:!block"><IntelPanel /></div>
        <div className="deck-text absolute right-[50px] top-[250px] z-10 h-[500px] w-[286px] origin-top-right scale-[1.35] [&>*]:!left-0 [&>*]:!right-auto [&>*]:!top-0 [&>*]:!translate-y-0 [&>*]:!block"><HeroHud /></div>
        <TitleCentre />
      </>
    ),
  },
  {
    title: "The problem",
    node: (
      <>
        <Bg src={vessels} dim="bg-navy-deep/65" />
        <Brackets w={110} h={260} className="left-[993px] top-[537px] -translate-x-1/2 -translate-y-1/2 -rotate-[28deg]" />
        <Brackets w={110} h={260} className="left-[1636px] top-[923px] -translate-x-1/2 -translate-y-1/2 -rotate-[28deg]" />
        <span className="absolute left-[1423px] top-[88px] h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full border-2 border-alert/60 [animation-duration:2.4s]" />
        <span className="absolute left-[1423px] top-[88px] h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-alert/80" />
        <Tag tone="alert" className="right-[530px] top-[170px]">AIS · SIGNAL LOST</Tag>
        <Text>
          <Eyebrow>The problem</Eyebrow>
          <Headline a="Ships that hide" b="cost billions every year." />
        </Text>
        <div className="deck-text absolute bottom-[110px] left-[120px] z-10">
          <StatTiles items={[["978", "Shadow fleet tankers, 18.5% of the world's tanker fleet", "text-gold"], ["€31bn+", "Europe's illegal drug market; 70% of EU customs drug seizures happen at ports", "text-alert"], ["$26–50bn", "Lost to illegal fishing every year", "text-cyan"], ["$275M", "One US sanctions penalty for ships with spoofed AIS", "text-gold"]]} />
          <p className="mt-5 font-mono text-[16px] tracking-[0.2em] text-muted-foreground">S&amp;P GLOBAL 2025 · EUDA AND EUROPOL 2024 · SUMAILA ET AL. 2020 · OFAC 2026</p>
        </div>
      </>
    ),
  },
  {
    title: "Strait of Hormuz",
    node: (
      <>
        <Bg src={ocean} dim="bg-navy-deep/70" />
        <Text>
          <Eyebrow>Why now</Eyebrow>
          <Headline a="Tension at sea keeps rising." b="Hormuz is one example, not the reason." />
        </Text>
        <div className="deck-text absolute bottom-[110px] left-[120px] z-10">
          <p className="mb-4 font-mono text-[18px] uppercase tracking-[0.2em] text-gold">One example · Strait of Hormuz, 2026</p>
          <StatTiles items={[["138 → <10", "Cargo ships crossing a day, 2025 vs October 2026", "text-gold"], ["52%", "Of traffic moved with AIS switched off in September", "text-alert"], ["0.25% → 10%", "War-risk premium as a share of a ship's value", "text-cyan"], ["$330bn", "Extra paid by fuel importers, March to August 2026", "text-gold"]]} />
          <p className="mt-5 font-mono text-[16px] tracking-[0.2em] text-muted-foreground">JMIC OCT 2026 · WINDWARD Q3 2026 · MARSH; INSURANCE BUSINESS 2026 · CREA 2026</p>
        </div>
      </>
    ),
  },
  {
    title: "In orbit",
    node: (
      <>
        <div className="deck-bg absolute inset-0 bg-navy-deep">
          <Stars />
          <img src={satNet} alt="" className="absolute bottom-0 left-0 h-[42%] w-full object-cover object-bottom opacity-80 [mask-image:linear-gradient(to_top,black_55%,transparent)]" />
        </div>
        <img src={satReal} alt="" className="deck-drift absolute left-[1180px] top-[520px] w-[560px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_80px_rgba(77,217,192,0.3)]" />
        <Text>
          <Eyebrow>In orbit</Eyebrow>
          <Headline a="Watching every vessel" b="from space." />
          <div className="relative mt-10 h-[48px]"><Tag tone="gold" className="left-0 top-0">OUR PAYLOAD IN ORBIT · Q4 2028</Tag></div>
        </Text>
        <Hud km={547} ais="on" />
      </>
    ),
  },
  {
    title: "The signal stops",
    node: (
      <>
        <Bg src={ocean} dim="bg-navy/70" />
        <div className="absolute left-1/2 top-[64%] -translate-x-1/2 -translate-y-1/2">
          <img src={vesselTop} alt="" className="w-[520px] opacity-60" />
          <span className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full border-2 border-alert/60 [animation-duration:2.4s]" />
          <span className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-alert/80" />
          <Tag tone="alert" className="-right-[260px] -top-[40px]">AIS · SIGNAL LOST<br /><span className="text-[16px] text-foreground/70">Transmitter switched off</span></Tag>
        </div>
        <Text>
          <Eyebrow>The signal stops</Eyebrow>
          <Headline a="When the signal stops," b="most intelligence goes blind." />
        </Text>
        <Hud km={120} ais="lost" />
      </>
    ),
  },
  {
    title: "Located",
    node: (
      <>
        <Bg src={ocean} dim="bg-navy/65" />
        {[["left-[580px]", "SEKER-1"], ["left-[1200px]", "SEKER-2"]].map(([l, n]) => (
          <div key={n} className={`absolute top-[450px] ${l} w-[140px] text-center`}>
            <p className="mb-1 font-mono text-[16px] tracking-[0.2em] text-cyan">{n}</p>
            <img src={satReal} alt="" className="w-full" />
          </div>
        ))}
        <svg viewBox="0 0 1920 1080" className="absolute inset-0 h-full w-full" aria-hidden>
          <line x1="650" y1="590" x2="960" y2="680" stroke="#4dd9c0" strokeWidth="2" strokeDasharray="10 10" />
          <line x1="1270" y1="590" x2="960" y2="680" stroke="#4dd9c0" strokeWidth="2" strokeDasharray="10 10" />
        </svg>
        <div className="absolute left-[960px] top-[680px] -translate-x-1/2 -translate-y-1/2">
          <img src={vesselTop} alt="" className="w-[480px]" />
          <Brackets w={560} h={300} className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          <Tag tone="gold" className="left-1/2 top-[calc(50%+170px)] -translate-x-1/2">LOCATED · TIR + RF FUSED</Tag>
        </div>
        <div className="deck-text absolute left-[60px] top-[40px] z-10 w-[178px] origin-top-left scale-[2.1] [&_*]:!opacity-100 [&>div>div]:!w-[178px]">
          <SensorImagers thermal={1} rf={1} fused={1} />
        </div>
        <Text className="left-[520px] top-[70px]">
          <Eyebrow>Located</Eyebrow>
          <Headline a="Better data, by design." />
          <Line>Our own data fusion.</Line>
        </Text>
        <Hud km={0} ais="lost" />
      </>
    ),
  },
  {
    title: "Our vision",
    node: (
      <>
        <div className="deck-bg absolute inset-0 bg-navy-deep"><Stars /></div>
        <Text className="left-[120px] top-[70px]">
          <Eyebrow>Our vision</Eyebrow>
          <Headline a="The complete record" b="of every ship." />
          <Line>Who owns it, who runs it, where it has been, who it met and what it carries. Checked, not declared.</Line>
        </Text>
        <div className="deck-text absolute bottom-[110px] left-[120px] z-10 grid w-[1220px] grid-cols-3 gap-6">
          {[["Ownership", "Registered owner, beneficial owner, manager and operator"], ["Identity and history", "Every name, flag and transponder, one hull"], ["Where it has been", "Every voyage and port call; faked positions rejected"], ["Meetings at sea", "Ship-to-ship meetings and draught changes"], ["Sanctions and risk", "Every official list, plus exposure through meetings"], ["News and briefings", "Public news and Seker briefings on the ship"]].map(([k, v]) => (
            <div key={k} className="min-h-[170px] rounded-lg border border-white/10 bg-navy/75 p-7 backdrop-blur">
              <p className="font-mono text-[18px] uppercase tracking-[0.18em] text-cyan">{k}</p>
              <p className="mt-4 text-[24px] font-light leading-snug text-foreground/85">{v}</p>
            </div>
          ))}
        </div>
        <div className="deck-text absolute bottom-[110px] right-[120px] z-10 flex h-[364px] w-[400px] flex-col justify-center rounded-lg border border-cyan/30 bg-navy/75 p-8 backdrop-blur">
          <p className="font-mono text-[120px] leading-none text-cyan">92%</p>
          <p className="mt-4 text-[28px] font-light text-foreground">HERA AI confidence: high</p>
          <div className="mt-6 h-[4px] w-full rounded-full bg-white/10"><div className="h-full w-[92%] rounded-full bg-cyan" /></div>
          <p className="mt-4 font-mono text-[16px] tracking-[0.16em] text-muted-foreground">How many sources agree</p>
        </div>
        <p className="absolute bottom-[40px] left-[120px] font-mono text-[16px] tracking-[0.2em] text-muted-foreground">ILLUSTRATIVE VESSEL</p>
      </>
    ),
  },
  {
    title: "The platform",
    node: (
      <>
        <div className="deck-bg absolute inset-0 bg-navy-deep" />
        <Text className="left-[120px] top-[70px]">
          <Eyebrow>HERA AI in action</Eyebrow>
          <h2 className="mt-4 text-[88px] font-light tracking-tight text-foreground">The real HERA AI app, working today.</h2>
          <Line>Shown with sample ships in the Strait of Hormuz. No real ship data.</Line>
        </Text>
        <div className="absolute left-1/2 top-[400px] -translate-x-1/2 [&_.twin-grid]:!grid-cols-2 [&_.twin-grid]:!gap-y-0 [perspective:2400px]">
          <div className="deck-bg origin-top [transform:rotateX(12deg)]" style={{ width: 1700 / 1.3 + "px", transform: "rotateX(10deg) scale(1.3)" }}>
            <WindowChrome>
              <div className="grid grid-cols-[1.6fr_1fr] gap-px bg-white/5">
                <div className="bg-[#050a12] p-3"><LiveMap /></div>
                <div className="max-h-[520px] overflow-hidden bg-[#050a12] p-3"><DigitalTwin /></div>
              </div>
            </WindowChrome>
          </div>
        </div>
        <Tag tone="alert" className="right-[150px] top-[470px] z-20">CONFIDENCE 38.4% · REVIEW CANDIDATE</Tag>
        <Tag tone="gold" className="left-[220px] top-[520px] z-20">WATCHED AREA · STRAIT OF HORMUZ</Tag>
        <Tag tone="alert" className="left-[420px] top-[800px] z-20">POSITION ON LAND · REJECTED</Tag>
      </>
    ),
  },
  {
    title: "Task and follow",
    node: (
      <>
        <Bg src={satNet} dim="bg-navy-deep/85" />
        <Text>
          <Eyebrow>{taskingSection.eyebrow}</Eyebrow>
          <Headline a="Task a satellite." b="Follow the vessel." />
        </Text>
        <div className="deck-text absolute bottom-[100px] left-[120px] right-[120px] z-10">
          <div className="grid grid-cols-3 gap-6">
            {taskingSection.cards.map((c, i) => {
              const Icon = ICONS[i];
              return (
                <div key={c.title} className="rounded-lg border border-white/10 bg-navy/75 p-7 backdrop-blur">
                  <div className="flex items-center justify-between"><Icon className="h-9 w-9 text-gold" /><span className="h-2.5 w-2.5 rounded-full bg-cyan" /></div>
                  <p className="mt-5 text-[32px] font-light text-foreground">{c.title}</p>
                  <p className="mt-3 text-[21px] font-light leading-snug text-foreground/75">{c.text}</p>
                </div>
              );
            })}
          </div>
          <div className="relative mt-6 space-y-2 rounded-lg border border-white/10 bg-navy/75 p-5">
            {taskingLanes.map((l) => (
              <div key={l.name} className="flex items-center gap-5">
                <span className="w-[300px] font-mono text-[15px] tracking-[0.12em] text-foreground/75">{l.name.toUpperCase()}</span>
                <div className="relative h-5 flex-1 rounded bg-white/[0.04]">
                  {l.passes.map((p) => (
                    <span key={p.id} className={`absolute top-1 h-3 rounded-sm ${p.status === "selected" ? "bg-gold" : p.status === "standby" ? "bg-cyan/60" : "bg-white/15"}`}
                      style={{ left: `${(p.start / 12) * 100}%`, width: `${Math.max(1.2, (((p.end ?? p.start + 0.3) - p.start) / 12) * 100)}%` }} />
                  ))}
                </div>
              </div>
            ))}
            <svg className="pointer-events-none absolute bottom-5 left-[345px] right-5 top-5" style={{ height: "calc(100% - 40px)", width: "calc(100% - 365px)" }} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <polyline points={selected.map((p) => `${(p.start / 12) * 100},${((p.li + 0.5) / taskingLanes.length) * 100}`).join(" ")}
                fill="none" stroke="#c9a84c" strokeWidth="2" strokeDasharray="6 4" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>
      </>
    ),
  },
  { title: "Who we serve", node: null },
  {
    title: "The market",
    node: (
      <>
        <div className="deck-bg absolute inset-0 bg-navy-deep">
          <Stars />
          <img src={globe} alt="" className="absolute -right-[380px] top-1/2 w-[1200px] -translate-y-1/2" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/70 to-transparent" />
        </div>
        <Text className="left-[120px] top-[90px]">
          <Eyebrow>The market</Eyebrow>
          <div className="mt-10 space-y-8">
            <div><p className="font-mono text-[150px] leading-none text-gold">$5.3bn</p><p className="mt-3 text-[28px] font-light text-foreground/80">Maritime analytics market by 2033</p></div>
            <div><p className="font-mono text-[150px] leading-none text-cyan">15.8%</p><p className="mt-3 text-[28px] font-light text-foreground/80">Growth a year to 2033</p></div>
          </div>
          <div className="mt-12 flex gap-16">
            {[["$3.85bn", "Kpler valuation, June 2026"], ["$2.4bn", "HawkEye 360 at its NYSE listing, May 2026"], ["€10bn", "ICEYE valuation, June 2026"]].map(([v, l]) => (
              <div key={v} className="max-w-[340px]"><p className="font-mono text-[64px] leading-none text-gold">{v}</p><p className="mt-3 text-[22px] font-light text-foreground/75">{l}</p></div>
            ))}
          </div>
          <Line>Europe needs its own independent maritime intelligence layer.</Line>
          <p className="mt-6 font-mono text-[16px] tracking-[0.2em] text-muted-foreground">SKYQUEST 2026 · COMPANY FILINGS AND PRESS 2026</p>
        </Text>
      </>
    ),
  },
  {
    title: "The data supply",
    node: (
      <>
        <div className="deck-bg absolute inset-0 bg-navy-deep"><Stars /></div>
        <Text className="left-[120px] top-[70px]">
          <Eyebrow>The data supply</Eyebrow>
          <Headline a="The ship's own signal is" b="now sold by fewer hands." />
        </Text>
        <div className="deck-text absolute left-[120px] top-[440px] z-10 w-[640px] rounded-lg border border-white/10 bg-navy/75 p-8">
          <p className="text-[28px] font-light text-foreground">Where AIS data comes from today</p>
          <div className="mt-8 space-y-7">
            {[["Coastal receivers", 75, "bg-gold"], ["Receivers on other ships", 15, "bg-foreground/50"], ["Satellites", 10, "bg-cyan"]].map(([l, v, c]) => (
              <div key={l as string}>
                <div className="flex justify-between text-[22px] font-light text-foreground/85"><span>{l}</span><span className="font-mono">{v}%</span></div>
                <div className="mt-3 h-4 w-full rounded bg-white/[0.06]"><div className={`h-full rounded ${c}`} style={{ width: `${v}%` }} /></div>
              </div>
            ))}
          </div>
          <p className="mt-8 font-mono text-[16px] tracking-[0.2em] text-muted-foreground">SEKER ESTIMATE 2026</p>
        </div>
        <div className="deck-text absolute right-[120px] top-[440px] z-10 grid w-[980px] grid-cols-2 gap-5">
          {[["Kpler bought Spire Maritime", "About $241M in April 2025. Spire's satellites now deliver the space data to Kpler."], ["S&P Global bought ORBCOMM's AIS business", "ORBCOMM's satellites are reaching the end of their life."], ["Prices up about 2.5 times", "The cost of AIS data has risen about 2.5 times since these acquisitions."], ["Rivals need an independent source", "Windward, Kpler's competitor, is looking for an independent AIS source to compete."]].map(([k, v]) => (
            <div key={k} className="min-h-[200px] rounded-lg border border-white/10 bg-navy/75 p-7">
              <p className="text-[27px] font-light leading-tight text-foreground">{k}</p>
              <p className="mt-3 text-[21px] font-light leading-snug text-foreground/75">{v}</p>
            </div>
          ))}
        </div>
        <div className="deck-text absolute bottom-[70px] left-[120px] right-[120px] z-10 rounded-lg border border-cyan/50 bg-cyan/[0.06] px-8 py-5 text-[26px] font-light text-foreground">
          This is why the market needs a more accurate, independent source from Europe now. It is the exact gap Seker closes.
        </div>
      </>
    ),
  },
  {
    title: "Competition",
    node: (
      <>
        <div className="deck-bg absolute inset-0 bg-navy-deep"><Stars /></div>
        <Text className="left-[120px] top-[60px]">
          <Eyebrow>Competition</Eyebrow>
          <h2 className="mt-4 text-[80px] font-light leading-[1.02] tracking-tight text-foreground">Others do part of the job.<br /><span className="text-gold">HERA AI does all four.</span></h2>
        </Text>
        <div className="deck-text absolute left-[120px] right-[120px] top-[340px] z-10 overflow-hidden rounded-lg border border-white/10 bg-navy/75">
          <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr_1fr] items-end gap-4 border-b border-white/10 px-8 py-4 font-mono text-[16px] uppercase tracking-[0.12em] text-muted-foreground">
            <span>Company</span><span className="text-center">Sees ships independently</span><span className="text-center">Knows each ship</span><span className="text-center">Serves industry, not only governments</span><span className="text-center">European-owned and controlled</span>
          </div>
          {COMPETITORS.map(([nm, sub, marks], r) => (
            <div key={nm} className={`grid grid-cols-[1.6fr_1fr_1fr_1fr_1fr] items-center gap-4 px-8 py-[11px] ${r === 0 ? "border-y border-gold/50 bg-gold/10" : "border-t border-white/5"}`}>
              <p className="text-[24px] font-light text-foreground"><span className={r === 0 ? "text-gold" : ""}>{nm}</span> <span className="text-[18px] text-muted-foreground">({sub})</span></p>
              {marks.map((m, c) => <div key={c} className="text-center"><Cell m={m} /></div>)}
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    title: "Roadmap",
    node: (
      <>
        <Bg src={satNet} dim="bg-navy-deep/85" />
        <Text>
          <Eyebrow>Roadmap</Eyebrow>
          <Headline a="We deliver today." b="By 2028 we own our data." />
        </Text>
        <div className="deck-text absolute bottom-[100px] left-[120px] right-[120px] z-10">
          <div className="flex justify-between font-mono text-[18px] tracking-[0.2em]"><span className="text-gold">DATA WE BUY</span><span className="text-cyan">DATA WE OWN</span></div>
          <div className="mt-3 h-[4px] w-full rounded-full bg-gradient-to-r from-gold to-cyan" />
          <div className="mt-8 grid grid-cols-4 gap-6">
            {[["Today", "Partner and open data", "Full intelligence for customers now, gross margin about 45%", "text-gold"], ["Next", "Our port sensors", "The first data we own and can resell", "text-gold"], ["Then", "Partner drones and our pod", "A second look on demand, from bases near the world's major ports", "text-gold"], ["Q4 2028", "Our payload in orbit", "We own the data: gross margin towards 80%.", "text-cyan"]].map(([k, t, v, c]) => (
              <div key={k} className="min-h-[260px] rounded-lg border border-white/10 bg-navy/75 p-7 backdrop-blur">
                <p className={`font-mono text-[20px] uppercase tracking-[0.2em] ${c}`}>{k}</p>
                <p className="mt-4 text-[30px] font-light leading-tight text-foreground">{t}</p>
                <p className="mt-3 text-[21px] font-light leading-snug text-foreground/75">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </>
    ),
  },
  {
    title: "Where we are",
    node: (
      <>
        <div className="deck-bg absolute inset-0 bg-navy-deep"><Stars /></div>
        <Text className="left-[120px] top-[90px]">
          <Eyebrow>Traction and team</Eyebrow>
        </Text>
        <div className="deck-text absolute left-[120px] right-[120px] top-[190px] z-10 grid grid-cols-4 gap-6">
          {[["7", "HERA AI capabilities live today"], ["5", "Official sanctions lists screened"], ["Q4 2028", "In-orbit demonstration of our own payload"], ["Luxembourg", "Built and owned in Europe"]].map(([v, l]) => (
            <div key={l} className="min-h-[250px] rounded-lg border border-white/10 bg-navy/75 p-8">
              <p className={`whitespace-nowrap font-mono leading-none text-gold ${v.length > 7 ? "text-[54px] pt-[44px]" : v.length > 3 ? "text-[84px] pt-[26px]" : "text-[110px]"}`}>{v}</p>
              <p className="mt-5 text-[26px] font-light leading-snug text-foreground/85">{l}</p>
            </div>
          ))}
        </div>
        <div className="deck-text absolute bottom-[110px] left-[120px] right-[120px] z-10 rounded-lg border border-white/10 bg-navy/75 p-10">
          <p className="text-[28px] font-light leading-snug text-foreground/90"><span className="text-gold">Moustafa Elmoslhy, Founder and Chief Executive.</span> ROV engineer at sea, engineering and research and development leader at Amazon Robotics in Europe and North America, then Managing Director and Head of Engineering of a Luxembourg satellite manufacturing company. Across his career he has managed projects worth $100M to $750M and contributed to several patented technologies in space and robotics.</p>
          <p className="mt-6 text-[26px] font-light text-foreground/75">With a Chief Growth Officer, satellite integration and data fusion specialists, and two retired general officers as advisers.</p>
        </div>
      </>
    ),
  },
  {
    title: "Close",
    node: (
      <>
        <GlobeScene />
        <TitleCentre />
        <p className="deck-text absolute bottom-[230px] left-0 right-0 z-10 text-center text-[30px] font-light text-foreground/80">Better data. The right intelligence.</p>
        <p className="deck-text absolute bottom-[160px] left-0 right-0 z-10 text-center font-mono text-[34px] tracking-[0.2em] text-cyan">sales@seker-space.com</p>
      </>
    ),
  },
];

/* ---------- interactive industry slide ---------- */
const STAGE_NAMES = ["Detect", "Cue", "Collect", "Fuse", "Assess", "Deliver"];
const SANCTIONS = useCases.find((u) => u.id === "identity")!;
const SERVE: { slug: string; name: string; uc: UseCase }[] = [
  { slug: "defense", name: "Defense and coast guard", uc: cableCorridorCase },
  { slug: "insurance", name: "Insurance and P&I", uc: cargoClaimCase },
  { slug: "commodity-trading", name: "Commodity trading", uc: originCase },
  { slug: "ports", name: "Ports and maritime authorities", uc: preArrivalCase },
  { slug: "fisheries", name: "Fisheries and environment", uc: transshipmentCase },
  { slug: "banks", name: "Banks and compliance", uc: SANCTIONS },
];
const WHO = SLIDES.findIndex((x) => x.title === "Who we serve");

function ServeSlide({ ind, onInd, active, frozen }: { ind: number; onInd?: (k: number) => void; active: boolean; frozen?: boolean }) {
  const [stage, setStage] = useState(frozen ? 4 : 0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (!frozen) { setStage(0); setPaused(false); } }, [ind, active, frozen]);
  useEffect(() => {
    if (frozen || !active || paused || stage >= 5) return;
    const t = setTimeout(() => setStage((v) => v + 1), 4000);
    return () => clearTimeout(t);
  }, [stage, active, paused, frozen]);
  const { uc } = SERVE[ind];
  const view = useWalkthroughView(uc.id);
  const geo = uc.geo ?? Math.max(0, useCases.indexOf(uc));
  const lit = new Set(uc.stages[stage].sensors);
  const stop = (e: React.MouseEvent) => e.stopPropagation();
  return (
    <>
      <div className="deck-bg absolute inset-0 bg-navy-deep" />
      <div className="deck-text absolute left-[100px] top-[50px]">
        <Eyebrow>Who we serve</Eyebrow>
        <h2 className="mt-4 text-[72px] font-light leading-[1.02] tracking-tight text-foreground">Six industries,<br /><span className="text-gold">one complete record.</span></h2>
      </div>
      <div className="deck-text absolute left-[100px] right-[100px] top-[268px] flex justify-between gap-3" onClick={stop}>
        {SERVE.map((x, k) => (
          <button key={x.slug} type="button" onClick={() => onInd?.(k)}
            className={`whitespace-nowrap rounded-full border px-4 py-2.5 font-mono text-[14px] uppercase tracking-[0.08em] transition-colors ${k === ind ? "border-gold/60 bg-gold/12 text-gold" : "border-white/12 bg-white/[0.02] text-muted-foreground hover:border-white/25 hover:text-foreground"}`}>
            {x.name}
          </button>
        ))}
      </div>
      <div className="deck-text absolute left-[100px] top-[335px] w-[1060px]" onClick={stop}>
        <div className="overflow-hidden rounded-xl border border-white/10 bg-navy-deep">
          <div className="flex items-center gap-4 border-b border-white/10 px-5 py-3">
            <div className="flex gap-2"><span className="h-3 w-3 rounded-full bg-alert/80" /><span className="h-3 w-3 rounded-full bg-amber/80" /><span className="h-3 w-3 rounded-full bg-cyan/80" /></div>
            <p className="truncate font-mono text-[16px] tracking-[0.2em] text-muted-foreground">HERA AI · {uc.tag}</p>
            <WalkthroughViewToggle deck mode={view.mode} available={view.available} onChange={view.setMode} />
          </div>
          {((frozen && view.available) || view.mode === "film") ? <WalkthroughFilm key={uc.id} uc={uc} stage={stage} active={active} frozen={frozen} deck /> : SERVE[ind].slug === "banks" ? <div className="h-[560px] w-[1060px]"><OpsMap idx={geo} stage={stage} /></div> : <DeckScenarioMap slug={SERVE[ind].slug} stage={stage} />}
        </div>
        <div className="relative mt-5">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-white/10"><div className="h-full bg-gold transition-[width] duration-500" style={{ width: `${((stage + 1) / 6) * 100}%` }} /></div>
          <div className="grid grid-cols-6 pt-4">
            {STAGE_NAMES.map((nm, k) => (
              <button key={nm} type="button" onClick={() => { setStage(k); setPaused(true); }}
                className={`text-left font-mono text-[16px] tracking-[0.14em] ${k === stage ? "text-gold" : "text-muted-foreground hover:text-foreground"}`}>
                0{k + 1} {nm.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="deck-text absolute right-[100px] top-[335px] w-[620px] space-y-3" onClick={stop}>
        <p className="font-mono text-[16px] tracking-[0.2em] text-muted-foreground">{uc.audience.toUpperCase()}</p>
        <h3 className="-mt-3 text-[40px] font-light leading-tight text-foreground">{uc.question}</h3>
        <div>
          <p className="font-mono text-[20px] tracking-[0.2em] text-gold">0{stage + 1} · {STAGE_NAMES[stage].toUpperCase()}</p>
          <p className="mt-2 text-[30px] font-light leading-snug text-foreground/85">{uc.stages[stage].text}</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-navy/70 px-5 py-4">
            <p className="font-mono text-[15px] tracking-[0.2em] text-muted-foreground">SENSORS IN USE</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {sensors.filter((x) => lit.has(x.id)).map((x) => (
                <li key={x.id} className="flex items-center gap-2.5 font-mono text-[15px] tracking-[0.08em] text-foreground">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan shadow-[0_0_8px_var(--color-cyan)]" />
                  {(SERVE[ind].slug === "fisheries" && x.id === "reg" ? "Registries, RFMO and IUU lists" : x.label).toUpperCase()}
                </li>
              ))}
            </ul>
          </div>
        {stage >= 4 && <FindingCard uc={uc} />}
      </div>
      <p className="absolute bottom-[24px] left-[100px] font-mono text-[14px] tracking-[0.2em] text-muted-foreground">SCENARIOS ARE ILLUSTRATIVE</p>
    </>
  );
}

/* ---------- deck shell ---------- */
function Deck() {
  const { slide, industry } = Route.useSearch();
  const navigate = useNavigate({ from: "/deck" });
  const n = SLIDES.length;
  const i = Math.min(n, slide) - 1;
  const [scale, setScale] = useState(0.5);
  const [ui, setUi] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const touchX = useRef<number | null>(null);

  const ind = Math.max(0, SERVE.findIndex((x) => x.slug === industry));
  const goTo = useCallback((k: number, fromEnd = false) => {
    const t = Math.min(n - 1, Math.max(0, k));
    if (t === i) return;
    navigate({ search: t === WHO ? { slide: t + 1, industry: SERVE[fromEnd ? SERVE.length - 1 : 0].slug } : { slide: t + 1 } });
  }, [i, n, navigate]);
  const setInd = useCallback((k: number) => navigate({ search: { slide: WHO + 1, industry: SERVE[k].slug } }), [navigate]);
  const next = () => (i === WHO && ind < SERVE.length - 1 ? setInd(ind + 1) : goTo(i + 1));
  const prev = () => (i === WHO && ind > 0 ? setInd(ind - 1) : goTo(i - 1, true));

  const poke = useCallback(() => {
    setUi(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setUi(false), 2000);
  }, []);

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
    fit();
    window.addEventListener("resize", fit);
    root.current?.focus();
    poke();
    return () => window.removeEventListener("resize", fit);
  }, [poke]);

  useEffect(() => { document.title = `${i + 1}/${n} | ${SLIDES[i].title} | Seker deck`; }, [i, n]);

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowRight" || k === " " || k === "PageDown") { e.preventDefault(); next(); }
    else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); prev(); }
    else if (k === "Home") { e.preventDefault(); goTo(0); }
    else if (k === "End") { e.preventDefault(); goTo(n - 1); }
    else if (k.toLowerCase() === "f") {
      if (document.fullscreenElement) document.exitFullscreen();
      else root.current?.requestFullscreen?.().catch(() => {});
    }
  };

  const stop = (e: React.MouseEvent) => { e.stopPropagation(); root.current?.focus(); };
  const btn = `deck-chrome absolute top-1/2 z-30 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-navy/70 text-foreground backdrop-blur transition-opacity duration-500 hover:border-gold hover:text-gold ${ui ? "opacity-100" : "pointer-events-none opacity-0"}`;

  return (
    <div
      ref={root}
      tabIndex={0}
      onKeyDown={onKey}
      onMouseMove={poke}
      onClickCapture={() => root.current?.focus()}
      onClick={(e) => {
        root.current?.focus();
        const r = root.current!.getBoundingClientRect();
        if (e.clientX - r.left < r.width / 3) prev(); else next();
      }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; poke(); }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) { e.preventDefault(); if (dx < 0) next(); else prev(); }
      }}
      className="deck-root fixed inset-0 z-[100] cursor-default select-none overflow-hidden bg-navy-deep outline-none"
    >
      <style>{`
        @keyframes deck-bg-in { from { opacity: 0; transform: scale(1.06); } to { opacity: 1; transform: none; } }
        @keyframes deck-text-in { from { opacity: 0; translate: 0 28px; } to { opacity: 1; translate: 0 0; } }
        @keyframes deck-drift { 0%,100% { translate: -50% -50%; rotate: -2deg; } 50% { translate: -50% -53%; rotate: 2deg; } }
        .deck-active .deck-bg { animation: deck-bg-in 1.2s cubic-bezier(.2,.7,.2,1) both; }
        .deck-active .deck-text { animation: deck-text-in .9s .45s cubic-bezier(.2,.7,.2,1) both; }
        .deck-drift { animation: deck-drift 9s ease-in-out infinite; transform: none !important; }
        @media (prefers-reduced-motion: reduce) {
          .deck-active .deck-bg, .deck-active .deck-text, .deck-drift { animation: none !important; }
          .deck-drift { translate: -50% -50%; }
        }
        @media print {
          @page { size: 1920px 1080px; margin: 0; }
          html, body { background: #09121F !important; height: auto !important; overflow: visible !important; }
          *:has(.deck-root) { height: auto !important; overflow: visible !important; position: static !important; transform: none !important; }
          body > *:not(.deck-root):not(:has(.deck-root)) { display: none !important; }
          canvas.fixed, .fixed.pointer-events-none { display: none !important; }
          .deck-root { position: static !important; overflow: visible !important; }
          .deck-chrome, .deck-screen-only { display: none !important; }
          .deck-slide { display: block !important; position: relative !important; transform: none !important; left: 0 !important; top: 0 !important; margin: 0 !important; break-after: page; page-break-after: always; }
          .deck-slide.deck-screen-only { display: none !important; }
          .deck-bg, .deck-text, .deck-drift { animation: none !important; opacity: 1 !important; }
          .deck-drift { translate: -50% -50%; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

      <div className="deck-chrome absolute inset-x-0 top-0 z-30 h-[3px] bg-white/5">
        <div className="h-full bg-gold transition-[width] duration-500" style={{ width: `${((i + 1) / n) * 100}%` }} />
      </div>

      {SLIDES.map((s, k) => {
        const style = { width: W, height: H, left: "50%", top: "50%", marginLeft: -W / 2, marginTop: -H / 2, transform: `scale(${scale})` };
        if (k !== WHO) return (
          <div key={k} aria-hidden={k !== i} className={`deck-slide absolute overflow-clip bg-navy-deep ${k === i ? "deck-active" : "hidden"}`} style={style}>{s.node}</div>
        );
        return (
          <div key={k} className="contents">
            <div aria-hidden={k !== i} className={`deck-slide deck-screen-only absolute overflow-clip bg-navy-deep ${k === i ? "deck-active" : "hidden"}`} style={style}>
              <ServeSlide ind={ind} onInd={setInd} active={k === i} />
            </div>
            {SERVE.map((x, j) => (
              <div key={x.slug} aria-hidden className="deck-slide deck-print-only absolute hidden overflow-clip bg-navy-deep" style={style}>
                <ServeSlide ind={j} active={false} frozen />
              </div>
            ))}
          </div>
        );
      })}

      <button type="button" aria-label="Previous slide" onClick={(e) => { stop(e); prev(); }} className={`${btn} left-4`}><ChevronLeft className="h-6 w-6" /></button>
      <button type="button" aria-label="Next slide" onClick={(e) => { stop(e); next(); }} className={`${btn} right-4`}><ChevronRight className="h-6 w-6" /></button>

      <div className="deck-chrome absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 gap-1">
        {SLIDES.map((s, k) => (
          <button key={k} type="button" aria-label={`Go to slide ${k + 1}: ${s.title}`} aria-current={k === i}
            onClick={(e) => { stop(e); goTo(k); }} className="p-1.5">
            <span className={`block h-2 rounded-full transition-all ${k === i ? "w-6 bg-gold" : "w-2 bg-white/30 hover:bg-white/60"}`} />
          </button>
        ))}
      </div>
      <p className="deck-chrome absolute bottom-5 right-6 z-30 font-mono text-xs tracking-[0.2em] text-muted-foreground">
        {String(i + 1).padStart(2, "0")}{i === WHO ? ` · ${ind + 1}/${SERVE.length}` : ""} / {String(n).padStart(2, "0")}
      </p>
    </div>
  );
}
