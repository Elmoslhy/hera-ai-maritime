import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { glossary, letterOf, matchesGlossary } from "./glossary";

const visible = (query: string, category: Parameters<typeof matchesGlossary>[2]) =>
  glossary.filter((g) => matchesGlossary(g, query, category)).map((g) => g.id);

describe("glossary", () => {
  test("lists forty terms, each with its own direct link", () => {
    assert.equal(glossary.length, 40);
    assert.equal(new Set(glossary.map((g) => g.id)).size, 40);
    assert.ok(glossary.some((g) => g.id === "ais"));
  });

  test("the search matches the term and the definition", () => {
    assert.deepEqual(visible("spoof", "all"), ["spoofing"]);
    // "seven-digit" appears only in the definition of the IMO number.
    assert.deepEqual(visible("seven-digit", "all"), ["imo-number"]);
    assert.deepEqual(visible("no such term", "all"), []);
    assert.equal(visible("  ", "all").length, 40);
  });

  test("each chip shows only its own group", () => {
    assert.equal(visible("", "acronyms").length, 16);
    assert.equal(visible("", "behaviour").length, 9);
    assert.equal(visible("", "identity").length, 8);
    assert.equal(visible("", "sensing").length, 7);
    assert.deepEqual(visible("ship", "sensing"), ["tasking"]);
  });

  test("terms are filed under their first letter", () => {
    assert.equal(letterOf("Dark vessel"), "D");
    assert.equal(letterOf("État du pavillon"), "E");
    assert.equal(letterOf("الغاطس"), "غ");
  });
});
