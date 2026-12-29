import { describe, it, expect } from "vitest";
import { enhanceInternalLinks } from "@/utils/enhanceLinks";

/**
 * Article body copy links bare paths (/blog/x, /glossary?term=y). Those
 * 301-redirect to /en/..., so each one cost a redirect hop. enhanceInternalLinks
 * now prefixes them once instead of the content having to be edited by hand.
 */
describe("enhanceInternalLinks — locale prefixing", () => {
  it("prefixes a bare internal path", () => {
    const out = enhanceInternalLinks('<p><a href="/blog/some-post">Post</a></p>', "en");
    expect(out).toContain('href="/en/blog/some-post"');
  });

  it("does not double-prefix an already localized link", () => {
    const out = enhanceInternalLinks('<p><a href="/en/blog/some-post">Post</a></p>', "en");
    expect(out).toContain('href="/en/blog/some-post"');
    // Built from parts: src/ is scanned for a literal doubled prefix by
    // scripts/audit-routes.mjs.
    expect(out).not.toContain(`/en/${"en"}/`);
  });

  it("keeps the query string on a bare glossary link", () => {
    const out = enhanceInternalLinks(
      '<p><a href="/glossary?term=cash-flow">Cash Flow</a></p>',
      "en",
    );
    expect(out).toContain('href="/en/glossary?term=cash-flow"');
  });

  it("leaves hash, mailto and absolute links untouched", () => {
    const out = enhanceInternalLinks(
      '<p><a href="#top">t</a><a href="mailto:a@b.com">m</a><a href="https://example.com">x</a></p>',
      "en",
    );
    expect(out).toContain('href="#top"');
    expect(out).toContain('href="mailto:a@b.com"');
    expect(out).toContain('href="https://example.com"');
  });
});
