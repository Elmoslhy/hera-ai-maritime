import { createFileRoute } from "@tanstack/react-router";
import { Footer, Nav, ScrollProgress } from "@/components/seker/Chrome";
import { SecondLookSection } from "@/components/seker/DroneFilm";
import { DashboardSection } from "@/components/seker/Dashboard";
import { DescentSection } from "@/components/seker/Descent";
import {
  ConstellationSection,
  ContactSection,
  GetItSection,
  HeroSection,
  IndustriesSection,
  ProblemSection,
  ProofSection,
  WhyNowSection,
} from "@/components/seker/Sections";

const TITLE = "SEKER | Ships can lie. Physics cannot.";
const DESCRIPTION =
  "HERA AI checks every vessel against signals it cannot fake or switch off, and fuses them into one verified answer on dark fleets, sanctions risk and vessel identity.";
const OG_IMAGE = "https://seker-space.com/og-home.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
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
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-navy">
      <ScrollProgress />
      <Nav />
      <main>
        <HeroSection />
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
