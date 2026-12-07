import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { localizePath, splitLocale } from "./config";
import { loadDict, translate } from "./dict";
import { translateTitle } from "./head";

describe("language addresses", () => {
  test("English has no prefix; French, German, Luxembourgish and Arabic live under /fr, /de, /lb and /ar", () => {
    assert.equal(localizePath("/company", "en"), "/company");
    assert.equal(localizePath("/company", "fr"), "/fr/company");
    assert.equal(localizePath("/", "de"), "/de");
    assert.equal(localizePath("/company", "lb"), "/lb/company");
    assert.deepEqual(splitLocale("/lb/careers"), { locale: "lb", path: "/careers" });
    assert.equal(localizePath("/#contact", "ar"), "/ar/#contact");
    assert.deepEqual(splitLocale("/fr/industries/defense"), { locale: "fr", path: "/industries/defense" });
    assert.deepEqual(splitLocale("/ar"), { locale: "ar", path: "/" });
    assert.deepEqual(splitLocale("/company"), { locale: "en", path: "/company" });
  });

  test("the deck stays in English", () => {
    assert.equal(localizePath("/deck", "fr"), "/deck");
    assert.equal(splitLocale("/de/deck").locale, "en");
  });

  test("files are shared by every language", () => {
    assert.equal(localizePath("/media/earth-globe.jpg", "fr"), "/media/earth-globe.jpg");
    assert.equal(localizePath("/newsroom/rss.xml", "ar"), "/newsroom/rss.xml");
  });
});

describe("wording", () => {
  test("each language translates the main call to action and keeps the platform name", async () => {
    for (const locale of ["fr", "de", "lb", "ar"] as const) {
      await loadDict(locale);
      const cta = translate(locale, "Book a demo");
      assert.notEqual(cta, "Book a demo");
      assert.equal(translate(locale, "HERA AI"), "HERA AI");
      const meet = translate(locale, "Meet HERA AI.");
      assert.ok(meet.includes("HERA AI"));
    }
  });

  test("text without a translation falls back to English", async () => {
    await loadDict("fr");
    assert.equal(translate("fr", "A sentence nobody has translated yet"), "A sentence nobody has translated yet");
    assert.equal(translate("en", "Book a demo"), "Book a demo");
  });

  test("upper-cased labels are translated and stay upper-cased", async () => {
    await loadDict("de");
    assert.equal(translate("de", "COMPANY"), translate("de", "Company").toLocaleUpperCase("de"));
  });

  test("Arabic turns arrows to follow the reading direction and keeps figures left to right", async () => {
    await loadDict("ar");
    assert.equal(translate("ar", " →"), " ←");
    assert.equal(translate("ar", "138 → <10"), "\u2066138 → <10\u2069");
  });

  test("page titles are translated part by part", async () => {
    await loadDict("fr");
    assert.equal(translateTitle("fr", "Company | SEKER"), `${translate("fr", "Company")} | SEKER`);
  });
});
