import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync, readdirSync } from "node:fs";

const SHARE = "https://seker-space.com/brand/seker-share-1200x630.png";

describe("default share image", () => {
  const root = readFileSync("src/routes/__root.tsx", "utf8");

  test("is set sitewide at 1200x630 with a large card", () => {
    for (const line of [
      `DEFAULT_SHARE_IMAGE = "${SHARE}"`,
      '{ property: "og:image", content: DEFAULT_SHARE_IMAGE }',
      '{ property: "og:image:width", content: "1200" }',
      '{ property: "og:image:height", content: "630" }',
      '{ name: "twitter:image", content: DEFAULT_SHARE_IMAGE }',
      '{ name: "twitter:card", content: "summary_large_image" }',
    ]) {
      assert.ok(root.includes(line), line);
    }
  });

  test("is a 1200x630 PNG in public/brand", () => {
    const png = readFileSync("public/brand/seker-share-1200x630.png");
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
  });

  test("no public page falls back to a small card", () => {
    for (const f of readdirSync("src/routes")) {
      if (f.startsWith("-") || !f.endsWith(".tsx")) continue;
      assert.ok(!readFileSync(`src/routes/${f}`, "utf8").includes('content: "summary" }'), f);
    }
  });
});
