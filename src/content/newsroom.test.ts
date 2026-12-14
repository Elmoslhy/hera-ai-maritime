import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { publishedNews } from "./newsroom";

describe("newsroom", () => {
  test("the principles post shows first, then the glossary post, then the earlier posts unchanged", () => {
    const slugs = publishedNews().map((n) => n.slug);
    assert.deepEqual(slugs.slice(0, 3), [
      "our-vision-mission-and-principles",
      "maritime-intelligence-in-plain-words",
      "seker-growing-fast-q4-2026",
    ]);
  });

  test("each new post ends with a button to its page", () => {
    const cta = (slug: string) => publishedNews().find((n) => n.slug === slug)?.cta?.href;
    assert.equal(cta("our-vision-mission-and-principles"), "/principles");
    assert.equal(cta("maritime-intelligence-in-plain-words"), "/glossary");
  });
});
