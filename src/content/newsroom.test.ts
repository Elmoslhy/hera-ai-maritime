import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { publishedNews } from "./newsroom";

describe("newsroom", () => {
  test("the Market Watch post shows first, then the earlier posts in their existing order", () => {
    const slugs = publishedNews().map((n) => n.slug);
    assert.deepEqual(slugs.slice(0, 4), [
      "introducing-hera-market-watch",
      "our-vision-mission-and-principles",
      "maritime-intelligence-in-plain-words",
      "seker-growing-fast-q4-2026",
    ]);
  });

  test("each new post ends with a button to its page", () => {
    const cta = (slug: string) => publishedNews().find((n) => n.slug === slug)?.cta?.href;
    assert.equal(cta("our-vision-mission-and-principles"), "/principles");
    assert.equal(cta("maritime-intelligence-in-plain-words"), "/glossary");
    assert.equal(cta("introducing-hera-market-watch"), "/market-watch");
  });
});
