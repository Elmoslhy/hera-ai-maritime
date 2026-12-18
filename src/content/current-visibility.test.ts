import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { readFileSync, existsSync } from "node:fs";
import { redirect } from "@tanstack/react-router";

const source = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

describe("temporarily withdrawn product", () => {
  test("the old address redirects home without mounting the preserved page", () => {
    const route = source("../routes/current.tsx");
    const callback = route.match(/beforeLoad: \(\) => \{([\s\S]*?)\n  \}/)?.[1];
    assert.ok(callback, "redirect guard must exist");
    try {
      new Function("redirect", callback)(redirect);
      assert.fail("the guard must throw a redirect");
    } catch (error) {
      assert.ok(error instanceof Response);
      assert.equal(error.status, 301);
      assert.equal((error as Response & { options: { to: string; replace: boolean } }).options.to, "/");
      assert.equal((error as Response & { options: { replace: boolean } }).options.replace, true);
    }
    assert.doesNotMatch(route, /component:|from.*-current/);
    assert.match(route, /sitemap: false/);
  });

  test("the original page and official brand file remain available for reactivation", () => {
    assert.match(source("../routes/-current.tsx"), /function CurrentPage\(\)/);
    assert.ok(existsSync(new URL("../../public/brand/seker-logo-white.png", import.meta.url)));
  });

  test("public navigation and homepage expose no withdrawn product names or links", () => {
    for (const path of ["../components/seker/Chrome.tsx", "../components/seker/Sections.tsx"]) {
      assert.doesNotMatch(source(path), /HERA CURRENT|HERA Current|to="\/current"/);
    }
  });
});
