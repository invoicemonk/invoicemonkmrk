import { describe, it, expect } from "vitest";
import { linkGlossaryTermsInText } from "@/components/blog/GlossaryTermLink";

/**
 * In-content glossary links are injected as raw HTML, so they bypass
 * LocalizedLink. Without the language prefix they pointed at /glossary?term=…,
 * which 301-redirects to /en/glossary?term=… — 421 such links across 235
 * prerendered pages were spending a redirect hop instead of linking directly.
 */
describe("linkGlossaryTermsInText", () => {
  const content = "<p>Track your cash flow every month.</p>";

  it("prefixes the language so the link is not a redirect", () => {
    const html = linkGlossaryTermsInText(content, ["cash-flow"], "en");

    expect(html).toContain('href="/en/glossary?term=cash-flow"');
    expect(html).not.toContain('href="/glossary?term=');
  });

  it("defaults to /en/ when no language is supplied", () => {
    const html = linkGlossaryTermsInText(content, ["cash-flow"]);

    expect(html).toContain('href="/en/glossary?term=cash-flow"');
  });

  it("leaves content untouched when no term matches", () => {
    expect(linkGlossaryTermsInText(content, ["peppol-access-point"], "en")).toBe(
      content,
    );
  });
});
