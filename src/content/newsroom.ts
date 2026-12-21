// Newsroom content. Posts sharing a date keep the order they are listed in here, newest first.
// Newsroom content. Only status "published" items render anywhere.
export type NewsType = "Press release" | "News" | "Event" | "Company" | "Resources" | "Announcement";

export type NewsItem = {
  slug: string;
  type: NewsType;
  status: "published" | "draft";
  date: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  /** Pixel size of `image` when it is not the usual 1600 × 1000, so link previews describe it correctly. */
  imageSize?: [number, number];
  /** Plain backdrop for the article page when the card image carries wording of its own. */
  heroImage?: string;
  alt: string;
  /** Place and date opening a press release; omitted on posts that open with their own first line. */
  dateline?: string;
  body: string[];
  quote?: { text: string; author: string; role: string };
  cta?: { label: string; href: string };
};

export const newsroom = {
  hero: {
    heading: "Newsroom",
    subheading: "Announcements, milestones and resources for journalists, partners and investors.",
  },
  boilerplate: "Seker Space Intelligence is a Luxembourg maritime space company building European sovereign capability in maritime intelligence. Seker combines its own multi-sensor space payload with HERA AI, its AI-driven data-fusion platform, to deliver verified vessel intelligence to commercial customers and public institutions.",
  mediaContact: {
    label: "Media enquiries",
    email: "pr@seker-space.com",
    subject: "Press enquiry",
    text: "For interviews, images or background information, write to us and we will reply promptly.",
  },
  factSheet: [
    {
      label: "Headquarters",
      value: "Luxembourg",
    },
    {
      label: "Focus",
      value: "European sovereign maritime intelligence",
    },
    {
      label: "Platform",
      value: "HERA AI, maritime data fusion platform",
    },
    {
      label: "Space segment",
      value: "Multi-sensor payload in development",
    },
    {
      label: "Leadership",
      value: "Mustafa Elmoslhey, Founder and CEO",
    },
    {
      label: "Legal entity",
      value: "Seker Space Intelligence S.à r.l.",
    },
    {
      label: "Press contact",
      value: "pr@seker-space.com",
      href: "mailto:pr@seker-space.com",
    },
  ],
};

export const newsItems: NewsItem[] = [
  {
    slug: "introducing-hera-market-watch",
    type: "Announcement",
    status: "published",
    date: "2026-12-16",
    title: "Introducing HERA Market Watch",
    // No separate standfirst was supplied: the opening line doubles as the card text and is shown once on the article.
    subtitle: "Today we are launching HERA Market Watch, a free daily selection of the developments shaping maritime security and trade.",
    summary: "Today we are launching HERA Market Watch, a free daily selection of the developments shaping maritime security and trade.",
    image: "/media/news-market-watch.jpg",
    heroImage: "/media/news-glossary-bg.jpg",
    alt: "Dark navy card with the title HERA Market Watch and its themes in gold.",
    body: [
      "Today we are launching HERA Market Watch, a free daily selection of the developments shaping maritime security and trade.",
      "Each edition brings together what moved at sea since the last one, from sanctions enforcement and chokepoint security to navigation interference and illegal fishing. Every item is summarised in our own words, explains why it matters for those who act at sea, and links to the original source.",
      "HERA Market Watch reflects how we work: precise, verified and on time. It is open to everyone at seker-space.com/market-watch, with a new edition every weekday morning.",
    ],
    cta: { label: "Read HERA Market Watch", href: "/market-watch" },
  },
  {
    slug: "our-vision-mission-and-principles",
    type: "Company",
    status: "published",
    date: "2026-12-14",
    title: "Our vision, mission and principles",
    subtitle: "We are publishing the vision, mission, Tenets and core values that guide every decision we make.",
    summary: "We are publishing the vision, mission, Tenets and core values that guide every decision we make.",
    image: "/media/news-principles.jpg",
    heroImage: "/media/careers-ocean.jpg",
    alt: "Calm dark sea with the line: A world where the sea can no longer hide.",
    body: [
      "Today we are publishing the principles that guide Seker Space Intelligence.",
      "Our vision is a world where the sea can no longer hide. Our mission is to deliver precision maritime intelligence, allowing our clients to act with confidence.",
      "Five Seker Tenets describe how we work: Defend Humanity, Precision to the Point, Innovate Relentlessly, Own It, and Adapt and Deliver. Six core values set out what we will never compromise: Integrity, Trust, Courage, Respect, Excellence and Independence.",
      "These principles shape the intelligence we deliver, the partners we choose and the people we hire. Our clients make critical decisions on what we deliver, and they deserve to know what we stand for.",
    ],
    cta: { label: "Read our principles", href: "/principles" },
  },
  {
    slug: "maritime-intelligence-in-plain-words",
    type: "Resources",
    status: "published",
    date: "2026-12-14",
    title: "Maritime intelligence, in plain words",
    subtitle: "Our new glossary explains the acronyms and terms of maritime intelligence, one plain line at a time.",
    summary: "Our new glossary explains the acronyms and terms of maritime intelligence, one plain line at a time.",
    image: "/media/news-glossary.jpg",
    heroImage: "/media/news-glossary-bg.jpg",
    alt: "Dark navy card showing the acronyms AIS, SAR, RF, MDA, VDES and STS in gold.",
    body: [
      "Maritime intelligence has a language of its own. AIS, SAR, RF, MDA, VDES, STS: the acronyms come quickly, and our clients have told us they can get in the way of what matters.",
      "We listened. Today we are launching the Seker Maritime Intelligence Glossary, a cheat sheet that explains the terms of our industry in one plain line each. It covers the acronyms, the vessel behaviours we detect, such as dark vessels and spoofing, and the identity, compliance and data terms that appear in our reports.",
      "The glossary is searchable and free to use. Share it with your teams, and tell us if a term is missing. We will add it.",
    ],
    cta: { label: "Open the glossary", href: "/glossary" },
  },
  {
    slug: "seker-growing-fast-q4-2026",
    type: "News",
    status: "published",
    date: "2026-11-25",
    title: "Seker is growing fast, with new clients in Q4 2026",
    subtitle: "Seker is growing fast and has signed new clients in the fourth quarter of 2026, across trading, insurance, banking and the public sector.",
    summary: "Seker is growing fast and has signed new clients in Q4 2026.",
    image: "/careers/mission.webp",
    imageSize: [1600, 1200],
    alt: "A small satellite in orbit above the ocean at dawn, with faint vessel wakes on the sea below.",
    dateline: "LUXEMBOURG, 25 November 2026",
    body: [
      "Seker Space Intelligence is growing fast, with new clients signed in the fourth quarter of 2026 across trading, insurance, banking and the public sector.",
      "The new clients use HERA AI, Seker's AI-driven data-fusion platform, for verified vessel intelligence, from identity checks and cargo verification to sanctions and risk monitoring.",
    ],
    cta: {
      label: "Contact us",
      href: "mailto:sales@seker-space.com?subject=New%20clients%20Q4%202026",
    },
  },
];

export const SITE_URL = "https://seker-space.com";

export const publishedNews = (): NewsItem[] =>
  newsItems
    .filter((n) => n.status === "published")
    .sort((a, b) => b.date.localeCompare(a.date));

export const formatNewsDate = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
