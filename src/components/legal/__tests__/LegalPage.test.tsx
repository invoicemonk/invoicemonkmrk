import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "@/i18n";
import { LegalPage } from "@/components/legal/LegalPage";
import { privacyEN } from "@/data/legal/privacy.en";

/**
 * LegalPage used to run `html.replace(/en/g, '/en')` over every section's HTML
 * to "add the locale prefix". That replaced every "en" substring in the prose,
 * shipping "and /ensuring the security", "wh/en", "paym/ent", "G/eneral" and
 * hrefs like //en/privacy-policy and //en/-US on all four legal pages.
 */
describe("LegalPage", () => {
  const renderPage = () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/en/privacy-policy"]}>
          <LegalPage content={privacyEN} />
        </MemoryRouter>
      </HelmetProvider>,
    );
    return container;
  };

  it("renders prose intact — no stray locale prefixes inside words", () => {
    const text = renderPage().textContent ?? "";

    expect(text).toContain("protecting your privacy and ensuring the security");
    expect(text).not.toContain("/ensuring");
    expect(text).not.toContain("wh/en");
    expect(text).not.toContain("paym/ent");
    expect(text).not.toContain("G/eneral");
  });

  it("keeps internal and external hrefs well formed", () => {
    const html = renderPage().innerHTML;

    expect(html).toContain('href="/en/privacy-policy"');
    expect(html).not.toContain('href="//en/');
  });
});
