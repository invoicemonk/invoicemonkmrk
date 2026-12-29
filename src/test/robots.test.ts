import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

/**
 * Guards for the crawl surface.
 *
 * Backstory: robots.txt used to carry `Disallow: /blog/`, `/guides/`, `/help/`
 * and the retired country prefixes. Those URLs all 308-redirect to their /en/
 * equivalents, so blocking them stopped Googlebot from ever seeing the
 * redirect and left the duplicate URLs in the index competing with the
 * canonical pages (GSC still listed 264 of them as "Blocked by robots.txt"
 * months after the rules were removed).
 *
 * Re-adding a Disallow here would undo that consolidation, so it is asserted
 * rather than trusted.
 */

const repoRoot = process.cwd();
const robotsTxt = fs.readFileSync(path.join(repoRoot, "public/robots.txt"), "utf-8");
const indexHtml = fs.readFileSync(path.join(repoRoot, "index.html"), "utf-8");

/** Paths that must stay crawlable so their 301/308 redirects can be followed. */
const MUST_STAY_CRAWLABLE = [
  "/blog/",
  "/guides/",
  "/help/",
  "/us/",
  "/ca/",
  "/uk/",
  "/au/",
  "/ph/",
  "/de/",
];

const disallowedPaths = robotsTxt
  .split("\n")
  .map((line) => line.trim())
  .filter((line) => /^disallow:/i.test(line))
  .map((line) => line.replace(/^disallow:/i, "").trim());

describe("robots.txt", () => {
  it("disallows only the app and admin areas", () => {
    expect([...disallowedPaths].sort()).toEqual(["/_next/", "/admin/", "/api/"].sort());
  });

  it("keeps every legacy redirecting path crawlable", () => {
    for (const legacyPath of MUST_STAY_CRAWLABLE) {
      expect(disallowedPaths).not.toContain(legacyPath);
    }
    expect(robotsTxt).toMatch(/^Allow:\s*\/\s*$/m);
  });

  it("advertises the sitemap", () => {
    expect(robotsTxt).toMatch(
      /^Sitemap:\s*https:\/\/invoicemonk\.com\/sitemap\.xml\s*$/m,
    );
  });
});

describe("index.html", () => {
  it("links no bare (non-/en/) internal path that would only redirect", () => {
    const hrefs = [...indexHtml.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
    const allowed = new Set(["/favicon.ico", "/rss.xml"]);
    const bare = hrefs.filter((href) => !allowed.has(href) && !href.startsWith("/en/"));

    expect(bare).toEqual([]);
  });

  it("ships no noscript navigation fallback", () => {
    // Prerendering puts real markup in #root for every public route, so the
    // link farm is gone (it was +15KB per document and re-seeded bare URLs).
    expect(indexHtml).not.toContain("SEO Fallback: Navigation links");
  });
});
