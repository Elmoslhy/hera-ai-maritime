// Glossary terms. The page, its search, its direct links (/glossary#ais) and the search-engine data all read from here.
export type GlossaryCategory = "acronyms" | "behaviour" | "identity" | "sensing";

export const glossaryCategories: { key: GlossaryCategory; label: string }[] = [
  { key: "acronyms", label: "ACRONYMS" },
  { key: "behaviour", label: "VESSEL BEHAVIOUR" },
  { key: "identity", label: "IDENTITY AND COMPLIANCE" },
  { key: "sensing", label: "DATA AND SENSING" },
];

export type GlossaryTerm = {
  /** Anchor on the page, derived from the English term so links stay the same in every language. */
  id: string;
  term: string;
  full?: string;
  category: GlossaryCategory;
  definition: string;
};

export const glossary: GlossaryTerm[] = [
  { id: "ais", term: "AIS", full: "Automatic Identification System", category: "acronyms", definition: "A radio system ships use to broadcast their identity, position, course and speed to other ships and to shore." },
  { id: "ais-t", term: "AIS-T", full: "Terrestrial AIS", category: "acronyms", definition: "AIS messages received by stations on the coast, with the best detail close to shore." },
  { id: "ais-s", term: "AIS-S", full: "Satellite AIS", category: "acronyms", definition: "AIS messages received from space, covering the open ocean far from any coast." },
  { id: "dwt", term: "DWT", full: "Deadweight Tonnage", category: "acronyms", definition: "How much weight a ship can safely carry, including cargo, fuel and stores." },
  { id: "eez", term: "EEZ", full: "Exclusive Economic Zone", category: "acronyms", definition: "The sea area, up to 200 nautical miles from the coast, where a state has rights over fishing and resources." },
  { id: "eo", term: "EO", full: "Earth Observation", category: "acronyms", definition: "Imagery and data about the Earth collected from satellites, aircraft or drones." },
  { id: "gnss", term: "GNSS", full: "Global Navigation Satellite System", category: "acronyms", definition: "Satellite positioning systems such as GPS and Galileo that ships use to know where they are." },
  { id: "imo-number", term: "IMO number", full: "International Maritime Organization number", category: "acronyms", definition: "A unique seven-digit number that stays with a ship for its whole life, whatever its name or flag." },
  { id: "iuu-fishing", term: "IUU fishing", full: "Illegal, Unreported and Unregulated fishing", category: "acronyms", definition: "Fishing that breaks the law, goes unreported or takes place where no rules are respected." },
  { id: "leo", term: "LEO", full: "Low Earth Orbit", category: "acronyms", definition: "Orbits roughly 300 to 2,000 km above the Earth, where most observation satellites fly." },
  { id: "mda", term: "MDA", full: "Maritime Domain Awareness", category: "acronyms", definition: "Understanding everything happening at sea that could affect security, safety, the economy or the environment." },
  { id: "mmsi", term: "MMSI", full: "Maritime Mobile Service Identity", category: "acronyms", definition: "The nine-digit number that identifies a ship's radio, and therefore its AIS signal." },
  { id: "rf", term: "RF", full: "Radio Frequency", category: "acronyms", definition: "Radio signals emitted by ships, such as radars and communications, that can be detected and located." },
  { id: "sar", term: "SAR", full: "Synthetic Aperture Radar", category: "acronyms", definition: "Radar imaging from space that sees ships day and night, through cloud and in any weather." },
  { id: "sts", term: "STS", full: "Ship-to-Ship transfer", category: "acronyms", definition: "Moving cargo, often oil, from one ship to another at sea instead of in port." },
  { id: "vdes", term: "VDES", full: "VHF Data Exchange System", category: "acronyms", definition: "The next generation of AIS, with more capacity and secure two-way data links." },
  { id: "dark-vessel", term: "Dark vessel", category: "behaviour", definition: "A ship at sea that is not broadcasting AIS, or whose broadcast does not match what is really there." },
  { id: "ais-gap", term: "AIS gap", category: "behaviour", definition: "A period when a ship stops broadcasting, either for a technical reason or to hide its activity." },
  { id: "spoofing", term: "Spoofing", category: "behaviour", definition: "Broadcasting a false position or a false identity to mislead anyone watching." },
  { id: "loitering", term: "Loitering", category: "behaviour", definition: "A ship lingering in one area without a clear commercial reason." },
  { id: "meeting-at-sea", term: "Meeting at sea", category: "behaviour", definition: "Two or more ships coming together away from port, which can indicate a transfer of cargo or people." },
  { id: "port-call", term: "Port call", category: "behaviour", definition: "A ship's visit to a port, with its arrival and departure times." },
  { id: "chokepoint", term: "Chokepoint", category: "behaviour", definition: "A narrow passage, such as a strait or canal, that a large share of world shipping must pass through." },
  { id: "pattern-of-life", term: "Pattern of life", category: "behaviour", definition: "The normal routine of a ship, a fleet or an area, used to spot what is out of place." },
  { id: "geofence", term: "Geofence", category: "behaviour", definition: "A virtual boundary drawn around an area of interest that triggers an alert when a ship enters or leaves it." },
  { id: "flag-state", term: "Flag state", category: "identity", definition: "The country where a ship is registered, whose laws apply on board." },
  { id: "flag-hopping", term: "Flag hopping", category: "identity", definition: "Changing a ship's registration repeatedly, often to escape scrutiny or sanctions." },
  { id: "ship-particulars", term: "Ship particulars", category: "identity", definition: "The core facts about a ship: name, IMO number, type, size, tonnage, build year, owner and manager." },
  { id: "beneficial-owner", term: "Beneficial owner", category: "identity", definition: "The person or company that ultimately owns or controls a ship, often behind layers of other companies." },
  { id: "sanctions-screening", term: "Sanctions screening", category: "identity", definition: "Checking a ship, its owners and its managers against official sanctions lists." },
  { id: "draught", term: "Draught", category: "identity", definition: "How deep a ship sits in the water, which shows how heavily it is loaded." },
  { id: "load-line", term: "Load line", category: "identity", definition: "The marking on a ship's hull that shows the deepest it may legally be loaded." },
  { id: "shadow-fleet", term: "Shadow fleet", category: "identity", definition: "Ships operating outside normal oversight, often to move sanctioned cargo." },
  { id: "data-fusion", term: "Data fusion", category: "sensing", definition: "Combining many independent sources into one record, each source tested against the others." },
  { id: "confidence-score", term: "Confidence score", category: "sensing", definition: "A clear measure of how certain a finding is, based on how many independent sources agree." },
  { id: "ground-truth", term: "Ground truth", category: "sensing", definition: "Information confirmed on the spot, used to check what other sources report." },
  { id: "hosted-payload", term: "Hosted payload", category: "sensing", definition: "An instrument that flies on someone else's satellite or platform instead of a dedicated one." },
  { id: "tasking", term: "Tasking", category: "sensing", definition: "Directing a satellite, drone or other sensor to collect data over a chosen area or ship." },
  { id: "revisit-time", term: "Revisit time", category: "sensing", definition: "How often a sensor can observe the same place again." },
  { id: "digital-twin", term: "Digital twin", category: "sensing", definition: "A live model of maritime traffic used to replay the past and anticipate what happens next." },
];

/** Lower-cased text without accents, so "detroit" finds "détroit". */
export function foldText(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0652]/g, "").toLowerCase();
}

/** Text a term is ordered by: Arabic terms are ordered without their article. */
export function sortKey(term: string): string {
  return foldText(term).replace(/^ال/, "");
}

/** The jump-bar letter a term is filed under. */
export function letterOf(term: string): string {
  return (sortKey(term)[0] ?? "").toUpperCase();
}

/** True when the entry is in the chosen category and the search text appears in its term, full form or definition. */
export function matchesGlossary(
  entry: { term: string; full?: string | undefined; definition: string; category: GlossaryCategory },
  query: string,
  category: GlossaryCategory | "all",
): boolean {
  if (category !== "all" && entry.category !== category) return false;
  const q = foldText(query.trim());
  if (!q) return true;
  return [entry.term, entry.full ?? "", entry.definition].some((text) => foldText(text).includes(q));
}
