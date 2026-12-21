import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { isMarketWatchFeed, keptEditions, newerFeed, PAST_EDITIONS_KEPT, sourcesOf, themesOf, twoDigits } from "@/lib/market-watch";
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

  test("every edition is dated on the weekday it names, Monday to Friday", () => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    for (const e of editions) {
      const day = days[new Date(`${e.date} UTC`).getUTCDay()];
      assert.equal(e.dayName, day, `edition ${e.number}`);
      assert.ok(day !== "Saturday" && day !== "Sunday");
      assert.ok(e.coverage.length > 0);
    }
  });

  test("past editions run newest first and only the last ten are kept", () => {
    const numbers = editions.map((e) => e.number);
    assert.deepEqual(numbers, [...numbers].sort((x, y) => y - x));
    assert.equal(new Set(numbers).size, numbers.length);
    assert.ok(pastEditions.length <= PAST_EDITIONS_KEPT);
    const twelve = Array.from({ length: 12 }, (_, i) => ({ ...currentEdition, number: 12 - i }));
    assert.deepEqual(keptEditions(twelve).map((e) => e.number), [12, 11, 10, 9, 8, 7, 6, 5, 4, 3]);
  });

  test("the launch edition is kept as edition 1, Wednesday 16 December 2026", () => {
    const first = editions.find((e) => e.number === 1);
    if (!first) return;
    assert.equal(first.date, "16 December 2026");
    assert.equal(first.dayName, "Wednesday");
    assert.equal(first.coverage, "Launch edition, 1 to 16 December");
    assert.equal(first.items.length, 6);
    assert.equal(themesOf(first.items).length, 5);
    assert.equal(sourcesOf(first.items).length, 6);
    assert.equal(twoDigits(first.number), "01");
  });

  test("the bundled feed passes the same check the site applies to the published one", () => {
    assert.ok(isMarketWatchFeed({ currentEdition, pastEditions }));
    assert.equal(isMarketWatchFeed({ currentEdition: { ...currentEdition, items: [] }, pastEditions }), false);
    const older = { currentEdition: { ...currentEdition, number: currentEdition.number - 1 }, pastEditions };
    const bundled = { currentEdition, pastEditions };
    assert.equal(newerFeed(older, bundled), bundled);
    assert.equal(newerFeed("not a feed", bundled), bundled);
  });

  test("the launch post is dated 16 December 2026", () => {
    assert.equal(publishedNews().find((n) => n.slug === "introducing-hera-market-watch")?.date, "2026-12-16");
  });
});
