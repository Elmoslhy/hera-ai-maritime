import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import * as current from "./current";

describe("HERA Current", () => {
  const text = JSON.stringify(current);

  test("the page uses no em dash and shows no price", () => {
    assert.equal(text.includes("\u2014"), false);
    assert.equal(/[€$£]|\bEUR\b|\bUSD\b/.test(text), false);
  });

  test("the pilot button writes to info@seker-space.com with the pilot subject", () => {
    assert.equal(current.PILOT_MAILTO, "mailto:info@seker-space.com?subject=HERA%20Current%20pilot");
  });

  test("five signals, three client groups and four delivery points", () => {
    assert.equal(current.currentSignals.length, 5);
    assert.equal(current.currentClients.length, 3);
    assert.equal(current.currentDelivery.length, 4);
  });
});
