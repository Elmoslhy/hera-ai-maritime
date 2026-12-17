// HERA Market Watch editions, one each weekday. Each update replaces this file only:
// the current edition moves to the top of pastEditions and the new one takes its place.
import type { MarketWatchEdition } from "@/lib/market-watch";

export const currentEdition: MarketWatchEdition = {
  number: 2,
  date: "18 December 2026",
  dayName: "Friday",
  coverage: "News published 16 to 17 December",
  briefTitle: "Europe widens its shadow fleet blacklist to 735 tankers",
  briefText:
    "The EU listed 74 more vessels and barred services to tankers insured in Russia. The UK kept a sanctioned tanker in detention, the US targeted a network accused of moving cocaine on commercial ships, and intruders boarded a bulk carrier in the Gulf of Aden.",
  items: [
    {
      theme: "Dark fleet and sanctions",
      region: "Europe",
      date: "17 Dec 2026",
      headline: "EU adds 74 tankers to its shadow fleet list, bringing the total to 735",
      summary:
        "The Council of the EU adopted its 22nd sanctions package against Russia on 17 December. It lists 74 more vessels and removes 11 that took significant steps to stop circumventing EU rules, for a total of 735 listed vessels. Services to oil and LNG tankers insured in Russia are now prohibited, and economic sanctions are extended until the end of December 2029.",
      whyItMatters:
        "Every new listing has to be matched to the right ship at sea, even when names, flags and identities change. Verified vessel identity is what turns a list into enforcement.",
      sourceName: "Council of the EU",
      sourceUrl: "https://www.consilium.europa.eu/en/press/press-releases/2026/12/17/22nd-package-of-sanctions-eu-extends-sanctions-for-three-more-years-and-cuts-off-russia-s-financial-networks-revenue-streams-and-access-to-the-eu/",
    },
    {
      theme: "Dark fleet and sanctions",
      region: "English Channel",
      date: "14 Dec 2026",
      headline: "UK keeps the sanctioned tanker Smyrtos in detention",
      summary:
        "The UK Transport Secretary told Parliament on 14 December that the detention of the tanker Smyrtos will continue. British forces boarded the ship in the English Channel in June 2026 while it was carrying Russian oil, and its master has been charged over alleged sanctions violations.",
      whyItMatters:
        "A detention that lasts rests on a record that holds up: where the ship went, what it carried and who operated it, documented from independent sources.",
      sourceName: "SAFETY4SEA",
      sourceUrl: "https://safety4sea.com/uk-extends-detention-of-russian-shadow-fleet-tanker/",
    },
    {
      theme: "Smuggling and trafficking",
      region: "Caribbean",
      date: "16 Dec 2026",
      headline: "US sanctions a Bahamas network accused of moving cocaine on commercial ships",
      summary:
        "The US Treasury sanctioned 17 individuals and six companies on 16 December. It accuses a Bahamas-based network of moving about 15 metric tons of cocaine a year, mainly to the United States, using container ships, fishing boats, speedboats, yachts and aircraft. These are allegations, not a finding of guilt.",
      whyItMatters:
        "Smuggling hides inside ordinary trade. Spotting vessels that behave unlike their declared business helps authorities focus inspections where they count.",
      sourceName: "gCaptain",
      sourceUrl: "https://gcaptain.com/u-s-sanctions-bahamas-drug-network-accused-of-using-commercial-ships-to-move-cocaine/",
    },
    {
      theme: "Piracy and armed robbery",
      region: "Gulf of Aden",
      date: "15 Dec 2026",
      headline: "Four intruders board a bulk carrier in the Gulf of Aden",
      summary:
        "A westbound bulk carrier in the Internationally Recommended Transit Corridor, 98 nautical miles south of Nishtun, Yemen, was approached by a small craft on 15 December and the crew took shelter in the safe room. Military authorities confirmed four unauthorised people on board and a skiff carrying boarding equipment. Ships in the area are advised to proceed with caution.",
      whyItMatters:
        "Every minute of warning counts for a crew. An early, reliable picture of small craft near a transit corridor gives crews and naval forces time to act.",
      sourceName: "MarineLink",
      sourceUrl: "https://www.marinelink.com/news/four-intruders-board-bulk-carrier-off-545118",
    },
  ],
};

// Newest first, at most ten: when a new edition is added, the oldest beyond ten is removed.
export const pastEditions: MarketWatchEdition[] = [
  {
    number: 1,
    date: "16 December 2026",
    dayName: "Wednesday",
    coverage: "Launch edition, 1 to 16 December",
    briefTitle: "Enforcement at sea moves from statements to boardings",
    briefText:
      "Europe carried out its first boarding of a sanctioned tanker, more than 20 states agreed to inspect more, and new research showed how often tankers misreport their position. In the Strait of Hormuz, strikes on tankers continue.",
    items: [
      {
        theme: "Dark fleet and sanctions",
        region: "Arabian Sea",
        date: "1 Dec 2026",
        headline: "EU naval force boards a sanctioned, flagless tanker for the first time",
        summary:
          "Spanish special forces from the frigate Santa María, operating under the EU's Operation Atalanta, boarded the tanker Soufia 1 in the Arabian Sea on 1 December. The ship sailed without a flag and without cargo, with 24 crew aboard. No one was hurt.",
        whyItMatters:
          "Action at sea depends on knowing which ship is which before a team goes aboard. Confirming a vessel's identity and recent movements in advance is what makes a boarding lawful and safe.",
        sourceName: "Euronews",
        sourceUrl: "https://www.euronews.com/2026/12/02/spanish-frigate-joins-eus-first-boarding-of-shadow-fleet-tanker",
      },
      {
        theme: "Policy and regulation",
        region: "Europe",
        date: "5 Dec 2026",
        headline: "More than 20 countries agree to step up shadow fleet inspections",
        summary:
          "At a ministerial meeting in Paris led by France and the United Kingdom, participating states agreed to inspect more suspected shadow fleet tankers, to widen sanctions with new criteria for vessels and operators, and to hold flag states to account. Some plan reporting on insurance cover.",
        whyItMatters:
          "More inspections create more demand for evidence that holds up: identity, ownership, insurance and voyage history, verified across independent sources.",
        sourceName: "The Defense Post",
        sourceUrl: "https://thedefensepost.com/2026/12/05/france-uk-allies-agree-to-step-up-shadow-fleet-boardings/",
      },
      {
        theme: "Chokepoints and regions",
        region: "Strait of Hormuz",
        date: "14 Dec 2026",
        headline: "Tanker set on fire in the Strait of Hormuz, the fifth strike reported this month",
        summary:
          "A tanker caught fire after being hit by an unidentified projectile about 11 nautical miles northeast of Limah, Oman, early on 14 December. No casualties were reported. The regional threat level remains severe, with 219 confirmed vessel incidents counted since 1 March.",
        whyItMatters:
          "In a contested strait, operators, charterers and insurers need a current and verified picture of what is transiting, refreshed as fast as conditions change.",
        sourceName: "Cyprus Mail",
        sourceUrl: "https://cyprus-mail.com/2026/12/14/fresh-tanker-attack-in-hormuz-puts-shipping-companies-on-alert",
      },
      {
        theme: "Spoofing and jamming",
        region: "Persian Gulf",
        date: "15 Dec 2026",
        headline: "Independent study confirms 245 tankers broadcast false positions",
        summary:
          "The nonprofit SkyTruth examined 309 tankers between January 2025 and March 2026 and confirmed false position reports from 245 of them, most in the Persian Gulf, using satellite imagery verified by hand. One very large crude carrier appeared to use the identity of a ship scrapped in 2018. The researchers stress that deception alone does not prove a sanctions breach.",
        whyItMatters:
          "A position report is a claim, not a fact. Testing that claim against independent observation is the principle HERA AI is built on.",
        sourceName: "gCaptain",
        sourceUrl: "https://gcaptain.com/satellite-images-expose-hundreds-of-tankers-hiding-their-true-locations",
      },
      {
        theme: "Spoofing and jamming",
        region: "Baltic and North Sea",
        date: "16 Dec 2026",
        headline: "Open map of navigation interference at sea planned for 2027",
        summary:
          "A Copenhagen company plans an open-source map of satellite navigation jamming and spoofing at sea, with work starting in January 2027 through ESA's business incubation centre in Denmark. Shore measurements off Gdańsk in 2025 showed ships without a satellite position fix about 17% of the time at the worst point.",
        whyItMatters:
          "Where navigation signals are jammed or faked, a ship's reported position cannot be taken on trust. Cross-checking against independent sources becomes essential.",
        sourceName: "Digital Ship",
        sourceUrl: "https://thedigitalship.com/news/electronics-navigation/worldwide-ais-network-to-map-gnss-spoofing-at-sea/",
      },
      {
        theme: "Illegal fishing",
        region: "Western and Central Pacific",
        date: "4 Dec 2026",
        headline: "25 Indonesian-flagged fishing vessels proposed for the Pacific IUU list",
        summary:
          "Australia nominated 25 vessels for the provisional 2027 list of illegal, unreported and unregulated fishing vessels of the Western and Central Pacific Fisheries Commission, alleging unauthorised fishing in 2025 and 2026, including in Australian waters. The commission decides at its annual meeting in Port Vila, Vanuatu.",
        whyItMatters:
          "Listings rest on evidence of where a vessel fished and when. Consistent, verifiable vessel histories help authorities act with confidence.",
        sourceName: "PINA",
        sourceUrl: "https://pina.com.fj/2026/12/04/25-indonesian-vessels-face-possible-wcpfc-iuu-listing/",
      },
    ],
  },
];
