import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Compass, Handshake, HeartHandshake, Scale, Shield, type LucideIcon } from "lucide-react";
import { Footer, Nav, ScrollProgress } from "@/components/seker/Chrome";
import { Reveal, SectionBackground } from "@/components/seker/primitives";
import { TenetCards } from "@/components/seker/Tenets";
import { careersPage } from "@/content/careers";
import { mission, principlesValues, vision } from "@/content/tenets";
import { localizeHead } from "@/i18n/head";

const TITLE = "Our Principles | SEKER";
const DESC = "The vision, mission, Seker Tenets and core values that guide SEKER Space Intelligence.";

export const Route = createFileRoute("/principles")({
  head: (ctx) => localizeHead(ctx, {
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }, "/principles"),
  component: PrinciplesPage,
});

const VALUE_ICONS: Record<string, LucideIcon> = {
  Integrity: Scale,
  Trust: Handshake,
  Courage: Shield,
  Respect: HeartHandshake,
  Excellence: Award,
  Independence: Compass,
};

const gold =
  "inline-block bg-gold px-7 py-3.5 font-mono text-xs tracking-[0.2em] text-navy-deep transition-opacity hover:opacity-90";
const outline =
  "inline-block border border-gold/60 px-7 py-3.5 font-mono text-xs tracking-[0.2em] text-gold transition-colors hover:bg-gold/10";
const card = "rounded-sm border border-gold/25 bg-[#060d18]/70";

function PrinciplesPage() {
  return (
    <div className="min-h-screen bg-navy">
      <ScrollProgress />
      <Nav />
      <main>
        <section className="relative flex min-h-[80vh] items-center overflow-hidden px-6 pt-28 pb-20">
          <SectionBackground src={careersPage.hero.image} alt={careersPage.hero.alt} overlay="bg-navy/70" />
          <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
            <Reveal><p className="text-eyebrow text-gold">Our Principles</p></Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-balance mt-6 text-4xl font-light leading-[1.08] tracking-tight text-foreground sm:text-6xl">
                {vision}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-pretty mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                What we stand for, how we work and what we will never compromise.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="px-6 py-24" aria-label="Our Vision and Our Mission">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
            {([["Our Vision", vision], ["Our Mission", mission]] as const).map(([label, text], i) => (
              <Reveal key={label} delay={i * 0.08}>
                <div className={`h-full p-8 sm:p-12 ${card}`}>
                  <h2 className="text-eyebrow text-gold">{label}</h2>
                  <p className="text-balance mt-6 text-2xl font-light leading-snug text-foreground sm:text-3xl">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="bg-navy-deep px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <p className="text-eyebrow text-gold">The Seker Tenets</p>
              <h2 className="mt-6 text-3xl font-light tracking-tight text-foreground sm:text-4xl">How we work</h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <TenetCards cardClass={`${card} [&_h3]:font-semibold`} />
            </Reveal>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <p className="text-eyebrow text-gold">Core Values</p>
              <h2 className="mt-6 text-3xl font-light tracking-tight text-foreground sm:text-4xl">What we will never compromise</h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {principlesValues.map((v) => {
                  const Icon = VALUE_ICONS[v.title] ?? Compass;
                  return (
                    <li key={v.title} className={`h-full p-5 ${card}`}>
                      <Icon aria-hidden className="h-6 w-6 text-gold" strokeWidth={1.25} />
                      <h3 className="mt-4 font-mono text-xs uppercase tracking-[0.22em] text-gold">{v.title}</h3>
                      <p className="text-pretty mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="bg-navy-deep px-6 py-24 text-center">
          <Reveal>
            <p className="text-balance mx-auto max-w-3xl text-2xl font-light text-foreground sm:text-3xl">
              Our principles guide every decision we make, from the intelligence we deliver to the people we hire.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a href="/#contact" className={gold}>TALK TO US →</a>
              <Link to="/careers" className={outline}>JOIN THE TEAM →</Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  );
}
