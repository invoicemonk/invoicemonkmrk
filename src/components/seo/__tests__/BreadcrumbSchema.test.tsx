import { describe, it, expect } from "vitest";
import { localizedUrl } from "@/seo/localize-url";

/**
 * BreadcrumbSchema prefixed every relative url with /:lang, but guide pages
 * already pass pre-prefixed urls (/${lang}/guides). That produced
 * https://invoicemonk.com/en/en/guides in the JSON-LD of all 10 guide pages,
 * pointing breadcrumb rich results at a URL that does not exist.
 */
describe("localizedUrl (structured data URLs)", () => {
  it("does not double-prefix an already localized url", () => {
    expect(localizedUrl("/en/guides", "en")).toBe(
      "https://invoicemonk.com/en/guides",
    );
  });

  it("still prefixes bare paths", () => {
    expect(localizedUrl("/pricing", "en")).toBe(
      "https://invoicemonk.com/en/pricing",
    );
  });

  it("prefixes a missing leading slash", () => {
    expect(localizedUrl("pricing", "en")).toBe(
      "https://invoicemonk.com/en/pricing",
    );
  });

  it("leaves absolute urls alone", () => {
    expect(localizedUrl("https://example.com/x", "en")).toBe(
      "https://example.com/x",
    );
  });
});
