import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { itemsForTheme, themeSlug, themesOf } from "@/lib/market-watch";
import { currentEdition, pastEditions } from "./marketWatch";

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

  test("the filter offers each theme once and shows only that theme's developments", () => {
    const { items } = currentEdition;
    const themes = themesOf(items);
    assert.equal(new Set(themes).size, themes.length);
    for (const theme of themes) {
      const shown = itemsForTheme(items, themeSlug(theme));
      assert.ok(shown.length > 0);
      assert.ok(shown.every((i) => i.theme === theme));
    }
    assert.equal(itemsForTheme(items, undefined).length, items.length);
    assert.equal(itemsForTheme(items, "no-such-theme").length, items.length);
  });

  test("the first edition has six developments and two on spoofing and jamming", () => {
    if (currentEdition.number !== 1) return;
    assert.equal(currentEdition.items.length, 6);
    assert.equal(itemsForTheme(currentEdition.items, "spoofing-and-jamming").length, 2);
  });
});
