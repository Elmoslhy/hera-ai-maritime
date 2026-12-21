import { createFileRoute } from "@tanstack/react-router";
import { Footer, Nav, ScrollProgress } from "@/components/seker/Chrome";
import { SecondLookSection } from "@/components/seker/DroneFilm";
import { DashboardSection } from "@/components/seker/Dashboard";
import { DescentSection } from "@/components/seker/Descent";
import { MarketWatchTeaser } from "@/components/seker/MarketWatchTeaser";
import { bundledFeed } from "@/data/marketWatch";
import { loadMarketWatch } from "@/lib/market-watch";
import {
  ConstellationSection,
  ContactSection,
  SensorToDecisionSection,
  NameSection,
  GetItSection,
  HeroSection,
  IndustriesSection,
  ProblemSection,
  ProofSection,
  WhyNowSection,
} from "@/components/seker/Sections";
import { localizeHead } from "@/i18n/head";

const TITLE = "SEKER | Sovereign intelligence, from sensor to decision";
const DESCRIPTION =
  "SEKER fuses six independent sensors across sea and land into verified intelligence, with a confidence score and the evidence behind every finding.";
const OG_IMAGE = "https://seker-space.com/og-home.jpg";

export const Route = createFileRoute("/")({
  head: (ctx) => localizeHead(ctx, {
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://seker-space.com/" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
  }, "/"),
  loader: () => loadMarketWatch(bundledFeed),
  component: Index,
});

function Index() {
  const marketWatch = Route.useLoaderData();
  return (
    <div className="bg-navy">
      <ScrollProgress />
      <Nav />
      <main>
        <HeroSection />
        <NameSection />
        <SensorToDecisionSection />
        <MarketWatchTeaser feed={marketWatch} />
        <ProblemSection />
        <WhyNowSection />
        <DescentSection />
        <DashboardSection />
        <GetItSection />
        <IndustriesSection />
        <ConstellationSection />
        <SecondLookSection />
        <ProofSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
