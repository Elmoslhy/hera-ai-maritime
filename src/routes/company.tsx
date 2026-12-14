import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer, Nav, ScrollProgress } from "@/components/seker/Chrome";
import { Reveal, SectionBackground } from "@/components/seker/primitives";
const heroSar = { url: "/media/company-hero-sar-port.jpg" };
import moustafa from "@/assets/team/moustafa-elmoslhy.jpg";
import akash from "@/assets/team/akash-sharma.jpg";
import { localizeHead } from "@/i18n/head";
import { CoreValueTiles, TenetCards } from "@/components/seker/Tenets";
import { mission, vision } from "@/content/tenets";

const TITLE = "Company | SEKER";
const DESC =
  "SEKER Space Intelligence is a Luxembourg company building independent maritime intelligence for the people who act on the sea.";
const HERO =
  "SEKER Space Intelligence is a Luxembourg company. We aggregate and analyse vessel tracking, identity and sanctions data to identify potentially suspicious activity and support vessel due diligence and risk monitoring, for customers worldwide.";

export const Route = createFileRoute("/company")({
  head: (ctx) => localizeHead(ctx, {
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }, "/company"),
  component: CompanyPage,
});

const BELIEFS: [string, string][] = [
  ["Accuracy over volume", "Every ship checked field by field, so each answer can be trusted."],
  ["Independent of what ships report", "We check what every ship broadcasts against independent sources, and our own sensors will add more."],
  ["Built in Europe, working worldwide", "An EU-developed maritime intelligence platform with EU-owned intellectual property, EU-based operations, and sensitive data stored, analysed and accessed exclusively within the EU. Serving customers around the world."],
];

const TEAM = [
  {
    photo: moustafa,
    alt: "Moustafa Elmoslhy, Founder and CEO of Seker",
    name: "Mustafa Elmoslhy",
    title: "Founder and CEO",
    bio: ["A mechatronics engineer, Moustafa was Managing Director and Head of Engineering at a satellite manufacturing company in the EU with offices worldwide. Before that, he led autonomous vehicle development as an R&D Engineering Manager at Amazon Robotics, across Europe and North America. Across his career he has managed projects worth $100M to $750M and contributed to several patented technologies in space and robotics."],
  },
  {
    photo: akash,
    alt: "Akash Sharma, Chief Growth Officer of Seker",
    name: "Akash Sharma",
    title: "Chief Growth Officer",
    bio: [
      "Akash leads Seker's commercial growth worldwide. He builds and manages our relationships with customers, data providers and industry partners, takes new clients from first conversation to commercial contract, and leads our expansion in India and Asia.",
      "Before joining Seker, Akash was a Senior Manager at EY, where he focused on the space and satellite data sector. He brings that experience in how satellite data is bought, valued and put to work to every client we serve.",
    ],
  },
];

const gold =
  "inline-block bg-gold px-7 py-3.5 font-mono text-xs tracking-[0.2em] text-navy-deep transition-opacity hover:opacity-90";
const outline =
  "inline-block border border-gold/60 px-7 py-3.5 font-mono text-xs tracking-[0.2em] text-gold transition-colors hover:bg-gold/10";

const card = "rounded-sm border border-gold/25 bg-[#060d18]/70";

function CompanyPage() {
  return (
    <div className="min-h-screen bg-navy">
      <ScrollProgress />
      <Nav />
      <main>
        <section className="relative flex min-h-[80vh] items-center overflow-hidden px-6 pt-28 pb-20">
          <SectionBackground
            src={heroSar.url}
            alt="Radar view of a busy port with many bright vessel returns tracked by SEKER"
            overlay="bg-navy/88 md:bg-navy/72"
            imgClassName="object-[86%_74%] md:object-[62%_50%]"
          />
          <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
            <Reveal><p className="text-eyebrow text-gold">Company</p></Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-balance mt-6 text-4xl font-light leading-[1.08] tracking-tight text-foreground sm:text-6xl">
                We deliver intelligence on every ship at sea.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-pretty mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">{HERO}</p>
            </Reveal>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="mx-auto max-w-3xl">
            <Reveal className="text-center">
              <p className="text-eyebrow text-gold">Leadership</p>
              <h2 className="mt-6 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
                Leadership team.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {TEAM.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.08}>
                  <div className="h-full rounded-sm border border-gold/25 bg-[#060d18]/70 p-6">
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={m.photo}
                        alt={m.alt}
                        loading="lazy"
                        width={928}
                        height={1152}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <h3 className="mt-5 text-xl font-light text-foreground">{m.name}</h3>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-gold">
                      {m.title}
                    </p>
                    {m.bio.map((para) => (
                      <p key={para} className="text-pretty mt-4 text-sm leading-relaxed text-muted-foreground">
                        {para}
                      </p>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <p className="text-eyebrow text-gold">What we believe</p>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {BELIEFS.map(([t, b], i) => (
                <Reveal key={t} delay={i * 0.08}>
                  <div className="h-full rounded-sm border border-gold/25 bg-[#060d18]/70 p-6">
                    <span className="font-mono text-xs tracking-[0.22em] text-gold">0{i + 1}</span>
                    <h2 className="text-balance mt-3 text-xl font-light text-foreground">{t}</h2>
                    <p className="text-pretty mt-3 text-sm leading-relaxed text-muted-foreground">{b}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-navy-deep px-6 py-24 text-center">
          <Reveal><p className="text-eyebrow text-gold">Join us</p></Reveal>
          <Reveal delay={0.1}>
            <p className="text-balance mx-auto mt-6 max-w-2xl text-2xl font-light text-foreground sm:text-3xl">
              We are hiring engineers and analysts who want to see what others miss.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <Link to="/careers" className={`${outline} mt-10`}>SEE OPEN ROLES →</Link>
          </Reveal>
        </section>

        <section className="px-6 py-24 text-center">
          <Reveal><p className="text-eyebrow text-gold">News and contact</p></Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/newsroom" className={outline}>NEWSROOM →</Link>
              <a href="/#contact" className={gold}>DISCUSS YOUR USE CASE</a>
            </div>
          </Reveal>
        </section>
        <section className="bg-navy-deep px-6 py-24 text-center">
          <div className="mx-auto max-w-4xl">
            <Reveal><h2 className="text-eyebrow text-gold">Our Vision</h2></Reveal>
            <Reveal delay={0.1}>
              <p className="text-balance mt-6 text-4xl font-light leading-[1.08] tracking-tight text-foreground sm:text-6xl">
                {vision}
              </p>
            </Reveal>
            <Reveal delay={0.15}><h2 className="text-eyebrow mt-20 text-gold">Our Mission</h2></Reveal>
            <Reveal delay={0.2}>
              <p className="text-balance mx-auto mt-6 max-w-2xl text-2xl font-light text-foreground sm:text-3xl">
                {mission}
              </p>
            </Reveal>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl">The Seker Tenets</h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <TenetCards cardClass={card} />
            </Reveal>
          </div>
        </section>

        <section className="bg-navy-deep px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="text-center">
              <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl">Our Core Values</h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <CoreValueTiles cardClass={card} />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
