import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { isoWeek, sourcesOf, themesOf, twoDigits } from "@/lib/market-watch";
import { currentEdition, pastEditions } from "./marketWatch";
import { publishedNews } from "@/content/newsroom";

const editions = [currentEdition, ...pastEditions];

describe("HERA Market Watch", () => {
  test("every development links to its original source", () => {
    for (const item of editions.flatMap((e) => e.items)) {
      assert.match(item.sourceUrl, /^https:\/\/[^/]+\/.+/);
      assert.ok(item.sourceName.length > 0);
    }
  });

  test("no edition uses an em dash", () => {
    assert.equal(JSON.stringify(editions).includes("\u2014"), false);
  });

  test("the week number follows the ISO calendar", () => {
    assert.equal(isoWeek("16 December 2026"), 51);
    assert.equal(isoWeek("1 January 2027"), 53);
    assert.equal(isoWeek("4 January 2027"), 1);
    assert.equal(isoWeek("not a date"), undefined);
  });

  test("the launch post is dated 16 December 2026", () => {
    assert.equal(publishedNews().find((n) => n.slug === "introducing-hera-market-watch")?.date, "2026-12-16");
  });

  test("the first edition counts six developments, five themes and six sources", () => {
    if (currentEdition.number !== 1) return;
    assert.equal(currentEdition.items.length, 6);
    assert.equal(themesOf(currentEdition.items).length, 5);
    assert.equal(sourcesOf(currentEdition.items).length, 6);
    assert.equal(twoDigits(currentEdition.number), "01");
  });
});
