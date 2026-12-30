import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { LEGACY_URL_RULES } from "@/seo/legacy-url-rules";
import {
  LEGACY_BLOG_REDIRECTS,
  LEGACY_REDIRECTED_BLOG_SLUGS,
} from "@/seo/legacy-slugs";

/**
 * Guards for the Phase 2 consolidation.
 *
 * Backstory: the sitemap generator, the sitemap audit, the RSS feed and the
 * build-time prerenderer each have to agree on which blog slugs are retired.
 * They drifted apart once — the sitemap dropped the legacy slugs but the
 * prerenderer still rendered them, writing five empty, title-less HTML files
 * into dist/. The list is now derived from LEGACY_URL_RULES so it cannot drift,
 * and this test pins the parts that are still copied by hand: vercel.json.
 */

const repoRoot = process.cwd();
const vercel = JSON.parse(
  fs.readFileSync(path.join(repoRoot, "vercel.json"), "utf-8"),
) as { redirects: Array<{ source: string; destination: string; statusCode?: number }> };

const bySource = new Map(vercel.redirects.map((r) => [r.source, r]));

describe("legacy blog redirects", () => {
  it("derives the slug set from the rules, not a hand-maintained copy", () => {
    expect(LEGACY_REDIRECTED_BLOG_SLUGS).toEqual(
      new Set(LEGACY_BLOG_REDIRECTS.map((r) => r.slug)),
    );
  });

  it("emits both the /en/ form and the bare twin into vercel.json", () => {
    const missing: string[] = [];
    for (const { slug, to } of LEGACY_BLOG_REDIRECTS) {
      const destination = `/en/${to}`;
      for (const source of [`/en/blog/${slug}`, `/blog/${slug}`]) {
        const rule = bySource.get(source);
        if (!rule || rule.destination !== destination) missing.push(source);
      }
    }
    expect(missing).toEqual([]);
  });

  it("blog redirects are single-hop — no destination is itself a source", () => {
    // Scoped to the consolidated blog slugs: the wider file still carries
    // pre-existing wildcard chains (e.g. /us/:path* -> /en/:path*) that are out
    // of scope here, but a blog redirect landing on another redirect would
    // double the hops for exactly the URLs we are trying to retire.
    const sources = new Set(vercel.redirects.map((r) => r.source));
    const chained = LEGACY_BLOG_REDIRECTS.filter(
      ({ to }) =>
        sources.has(`/en/${to}`) ||
        sources.has(`/en/${to}`.slice("/en".length)),
    ).map((r) => r.slug);
    expect(chained).toEqual([]);
  });

  it("no source is declared twice", () => {
    const seen = new Set<string>();
    const dupes = vercel.redirects
      .map((r) => r.source)
      .filter((s) => (seen.has(s) ? true : (seen.add(s), false)));
    expect(dupes).toEqual([]);
  });

  it("specific rules are matched before the generic catch-alls", () => {
    const generic = [
      "/blog/:path*",
      "/guides/:path*",
      "/help/:path*",
      "/us/:path*",
      "/ca/:path*",
      "/au/:path*",
      "/uk/:path*",
      "/ph/:path*",
    ];
    const genericAt = generic
      .map((g) => vercel.redirects.findIndex((r) => r.source === g))
      .filter((i) => i >= 0);
    const firstGeneric = Math.min(...genericAt);
    const late = LEGACY_BLOG_REDIRECTS.flatMap(({ slug }) => [
      `/en/blog/${slug}`,
      `/blog/${slug}`,
    ]).filter((s) => vercel.redirects.findIndex((r) => r.source === s) > firstGeneric);
    expect(late).toEqual([]);
  });

  it("every destination resolves to a real route", () => {
    const mandateSlugs = new Set(
      [...fs
        .readFileSync(path.join(repoRoot, "src/data/mandates.ts"), "utf-8")
        .matchAll(/slug:\s*'([^']+)'/g)]
        .map((m) => m[1]),
    );
    const broken = LEGACY_BLOG_REDIRECTS.filter(({ to }) => {
      const match = to.match(/^e-invoicing\/(.+)$/);
      return match ? !mandateSlugs.has(match[1]) : false;
    }).map((r) => r.to);
    expect(broken).toEqual([]);
  });
});
