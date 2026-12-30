export type LegacyUrlRule = {
  source: string;
  destination?: string;
  status: 301 | 410;
};

/**
 * Canonical dispositions for legacy URLs confirmed in the GSC soft-404 export.
 * Keep specific rules above generic rules so every redirect is single-hop.
 */
export const LEGACY_URL_RULES: LegacyUrlRule[] = [
  // GSC's "Blocked by robots.txt" drilldown (2026-12-29) still lists these.
  // Both forms used to land on an /en/blog/ slug that 404s, so Google followed
  // the redirect into a dead end. Destinations verified live 200.
  { source: '/en/blog/cash-vs-accrual-accounting-which-is-right', destination: '/en/blog/cash-vs-accrual-accounting-explained', status: 301 },
  { source: '/en/blog/payment-terms-net-30-60-90-guide', destination: '/en/blog/how-to-write-invoice-payment-terms', status: 301 },
  { source: '/en/blog/record-keeping-for-tax-purposes', destination: '/en/blog/business-record-keeping-requirements', status: 301 },

  // Vercel evaluates redirects top-down and `/blog/:path*` used to sit above
  // these, so the generic prefix rule won and each of them took two hops. They
  // are declared here because managed rules are prepended and therefore match
  // first. Destinations verified live 200.
  { source: '/blog/top-10-freelance-websites', destination: '/en/blog/finding-your-first-freelance-clients', status: 301 },
  { source: '/blog/how-to-become-a-good-graphic-designer', destination: '/en/blog/pricing-your-freelance-services', status: 301 },
  { source: '/blog/small-business-marketing-101-a-guide-to-growth', destination: '/en/blog/client-retention-strategies', status: 301 },
  { source: '/blog/top-10-lucrative-business-ideas-with-small-capital', destination: '/en/blog/freelancer-business-guide', status: 301 },
  { source: '/blog/impact-of-fintech-on-business-growth', destination: '/en/blog/mobile-payment-options-for-small-business', status: 301 },
  { source: '/blog/savings-and-investment-on-alat-how-it-works', destination: '/en/blog/cash-flow-forecasting-for-freelancers', status: 301 },
  { source: '/blog/diy-small-business-accounting', destination: '/en/blog/small-business-accounting-guide', status: 301 },
  { source: '/blog/understanding-financial-reports-small-business', destination: '/en/blog/financial-reports-every-business-needs', status: 301 },
  { source: '/blog/what-is-an-invoice-definition-guide', destination: '/en/blog/what-is-an-invoice-definition', status: 301 },
  { source: '/blog/the-10-best-personal-finance-blogs-in-the-us-uk-and-canada-that-will-transform-your-money-management', destination: '/en/blog/the-10-best-personal-finance-blogs', status: 301 },
  { source: '/blog/small-business-accounting-basics', destination: '/en/blog/small-business-accounting-guide', status: 301 },
  { source: '/blog/small-business-accounting-for-owners', destination: '/en/blog/small-business-accounting-guide', status: 301 },
  { source: '/blog/the-basics-of-small-business-accounting', destination: '/en/blog/small-business-accounting-guide', status: 301 },
  { source: '/blog/simple-accounting-for-small-business-beginners', destination: '/en/blog/small-business-accounting-guide', status: 301 },
  { source: '/blog/payment-terms-comparison-net-30-vs-net-15', destination: '/en/blog/how-to-write-invoice-payment-terms', status: 301 },
  { source: '/blog/e-invoicing-india-gst-guide', destination: '/en/blog/gst-irn-india-explained', status: 301 },
  { source: '/blog/e-invoicing-malaysia-myinvois-guide', destination: '/en/blog/myinvois-malaysia-explained', status: 301 },
  { source: '/blog/e-invoicing-saudi-zatca-guide', destination: '/en/blog/zatca-phase-2-explained', status: 301 },
  { source: '/blog/e-invoicing-nigeria-firs-guide', destination: '/en/blog/firs-mbs-nigeria-explained', status: 301 },
  { source: '/blog/e-invoicing-kenya-etims', destination: '/en/blog/kra-etims-kenya-explained', status: 301 },

  // These used to point at a slug that is itself a redirect, so every hit took
  // two hops (bare -> /en/... -> final). Repointed straight at the final URL.
  { source: '/how-to-become-a-good-graphic-designer', destination: '/en/blog/pricing-your-freelance-services', status: 301 },
  { source: '/how-to-become-a-good-graphic-designer/:path*', destination: '/en/blog/pricing-your-freelance-services', status: 301 },
  { source: '/savings-and-investment-on-alat-how-it-works/:path*', destination: '/en/blog/cash-flow-forecasting-for-freelancers', status: 301 },
  { source: '/lucrative-business-ideas-in-nigeria/:path*', destination: '/en/blog/freelancer-business-guide', status: 301 },
  { source: '/small-business-marketing-101-a-guide-to-growth/:path*', destination: '/en/blog/client-retention-strategies', status: 301 },
  { source: '/top-freelance-websites-in-nigeria/:path*', destination: '/en/blog/finding-your-first-freelance-clients', status: 301 },
  { source: '/compare/best-invoice-software-kenya', destination: '/en/compare/best-invoicing-software-kenya', status: 301 },
  // Bare form of the parameterised /:lang/compare/best-invoicing-software rule;
  // without it the bare URL chained through /compare/:path* first.
  { source: '/compare/best-invoicing-software', destination: '/en/best-invoicing-software', status: 301 },

  { source: '/en/receive-currency-in-country', destination: '/en/international-payment-fee-calculator', status: 301 },
  { source: '/en/blog/e-invoicing-mandates-by-country', destination: '/en/guides/e-invoicing-mandates', status: 301 },
  { source: '/en/recurring-billing', destination: '/en/use-cases/recurring-billing', status: 301 },
  { source: '/en/blog/best-invoice-software-kenya', destination: '/en/compare/best-invoicing-software-kenya', status: 301 },
  { source: '/en/blog/essential-elements-of-an-invoice', destination: '/en/blog/5-essential-elements-of-an-invoice-a-guide-for-small-business-owners', status: 301 },
  { source: '/en/blog/how-to-invoice-french-clients-freelancer', destination: '/en/blog/french-invoice-requirements-freelancers', status: 301 },
  { source: '/en/glossary/uuid', destination: '/en/glossary/myinvois-uuid', status: 301 },
  { source: '/en/tools/international-payment-fee-calculator', destination: '/en/international-payment-fee-calculator', status: 301 },
  // Phase 2 repointed this off nigeria-vat-invoice-requirements, which is now
  // itself merged into the mandate page — two hops would have been a chain.
  { source: '/en/blog/nigeria-invoice-tin-number', destination: '/en/e-invoicing/firs-mbs-nigeria', status: 301 },
  { source: '/en/blog/sequential-invoice-numbering-eu', destination: '/en/blog/sequential-invoice-numbering-guide', status: 301 },
  { source: '/en/blog/netherlands-vat-invoicing-freelancers', destination: '/en/blog/dutch-invoice-requirements-freelancers', status: 301 },
  { source: '/en/blog/freelance-finance-guide', destination: '/en/blog/freelancer-business-guide', status: 301 },
  { source: '/en/blog/common-invoicing-mistakes-avoid', destination: '/en/blog/freelance-payment-mistakes', status: 301 },
  { source: '/en/blog/branded-invoice-design-best-practices', destination: '/en/blog/5-essential-elements-of-an-invoice-a-guide-for-small-business-owners', status: 301 },
  { source: '/en/blog/invoice-payment-terms-net-30-60-90', destination: '/en/blog/how-to-write-invoice-payment-terms', status: 301 },
  { source: '/en/guides/e-invoicing-mandates-guide', destination: '/en/guides/e-invoicing-mandates', status: 301 },
  { source: '/en/blog/german-invoice-requirements-freelancers', destination: '/en/blog/how-to-invoice-german-clients-freelancer', status: 301 },
  { source: '/en/platform', destination: '/en/invoicing', status: 301 },
  { source: '/es/platform', destination: '/en/invoicing', status: 301 },
  { source: '/en/multi-currency-invoicing', destination: '/en/use-cases/multi-currency-invoicing', status: 301 },
  { source: '/en/blog/use-cases-multi-currency-invoicing', destination: '/en/use-cases/multi-currency-invoicing', status: 301 },
  { source: '/en/blog/multi-currency-accounting-guide', destination: '/en/blog/multi-currency-accounting-small-business', status: 301 },
  // ── Phase 2 search recovery: thin mandate spin-offs merged into their hub ──
  // The Sep/Nov/Dec 2026 updates demoted the whole property, not one URL. These
  // 81 posts came back from scripts/content-audit.ts as "merge": 400–900 word
  // country spin-offs that restate a mandate page already published. They are
  // consolidated into the per-mandate page (or the /en/e-invoicing pillar when
  // the jurisdiction has no mandate page) so the index stops holding 75 thin
  // near-duplicates. Destinations verified as live routes.
  //
  // Deliberately NOT listed, because the audit's country-prefix heuristic files
  // them as mandate spin-offs but they hold defensible positions or a distinct
  // query intent — rewrite to depth instead of redirecting:
  //   italy-fatturapa-xml-format-guide            (Phase 5: "fatturapa" pos 5.5)
  //   india-hsn-sac-codes-invoice-guide           (distinct HSN/SAC intent)
  //   india-cgst-sgst-igst-explained              (distinct GST explainer)
  //   uk-vat-flat-rate-scheme-invoicing           (distinct VAT scheme)
  //   uk-cis-reverse-charge-invoicing             (distinct CIS scheme)
  //   best-automated-e-invoicing-software-eu-2026 (commercial listicle)
  //
  // Bare /blog/<slug> twins are emitted by scripts/sync-legacy-redirects.mjs.
  { source: '/en/blog/nigeria-e-invoicing-timeline', destination: '/en/e-invoicing/firs-mbs-nigeria', status: 301 },
  { source: '/en/blog/kenya-vat-invoice-requirements', destination: '/en/e-invoicing/kra-etims-kenya', status: 301 },
  { source: '/en/blog/nigeria-tax-reform-acts-invoicing', destination: '/en/e-invoicing/firs-mbs-nigeria', status: 301 },
  { source: '/en/blog/nigeria-e-invoicing-penalties', destination: '/en/e-invoicing/firs-mbs-nigeria', status: 301 },
  { source: '/en/blog/romania-e-invoicing-foreign-companies', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/romania-cius-ro-xml-format-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/colombia-e-invoicing-penalties-compliance', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/nigeria-peppol-firs', destination: '/en/e-invoicing/firs-mbs-nigeria', status: 301 },
  { source: '/en/blog/romania-e-invoicing-penalties-compliance', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/nigeria-vat-invoice-requirements', destination: '/en/e-invoicing/firs-mbs-nigeria', status: 301 },
  { source: '/en/blog/mexico-e-invoicing-penalties-compliance', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/kenya-how-to-generate-etims-invoice', destination: '/en/e-invoicing/kra-etims-kenya', status: 301 },
  { source: '/en/blog/romania-e-transport-compliance-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/kenya-etims-small-business-guide', destination: '/en/e-invoicing/kra-etims-kenya', status: 301 },
  { source: '/en/blog/colombia-e-invoicing-foreign-companies', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/hungary-nav-rtir-registration-setup', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/nigeria-invoice-irn-qr-code', destination: '/en/e-invoicing/firs-mbs-nigeria', status: 301 },
  { source: '/en/blog/hungary-e-invoicing-penalties-compliance', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/hungary-e-invoicing-foreign-companies', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/colombia-e-invoicing-nota-credito-debito', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/mexico-e-invoicing-foreign-companies', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/spain-e-invoicing-penalties-compliance', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/nigeria-e-invoicing-small-business', destination: '/en/e-invoicing/firs-mbs-nigeria', status: 301 },
  { source: '/en/blog/belgium-e-invoicing-small-business', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/spain-verifactu-invoicing-software-requirements', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/hungary-nav-online-szamla-xml-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/mexico-pac-provider-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/poland-ksef-foreign-companies', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/italy-e-invoicing-penalties-compliance', destination: '/en/e-invoicing/sdi-italy', status: 301 },
  { source: '/en/blog/saudi-zatca-penalties-non-compliance', destination: '/en/e-invoicing/zatca-phase-2', status: 301 },
  { source: '/en/blog/poland-ksef-penalties-compliance', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/mexico-cfdi-40-xml-requirements', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/belgium-e-invoicing-b2g-mercurius', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/colombia-documento-soporte-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/brazil-tax-reform-e-invoicing-impact', destination: '/en/e-invoicing/sef-brazil', status: 301 },
  { source: '/en/blog/belgium-e-invoicing-tax-deduction', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/colombia-nomina-electronica-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/brazil-e-invoicing-penalties-compliance', destination: '/en/e-invoicing/sef-brazil', status: 301 },
  { source: '/en/blog/spain-sii-real-time-vat-reporting', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/mexico-cfdi-cancellation-rules', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/spain-e-invoicing-foreign-companies', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/spain-ticketbai-basque-country-invoicing', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/brazil-nfce-consumer-electronic-invoice', destination: '/en/e-invoicing/sef-brazil', status: 301 },
  { source: '/en/blog/belgium-peppol-access-point-guide', destination: '/en/e-invoicing/peppol-eu', status: 301 },
  { source: '/en/blog/brazil-e-invoicing-digital-certificate', destination: '/en/e-invoicing/sef-brazil', status: 301 },
  { source: '/en/blog/poland-ksef-registration-setup-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/poland-ksef-small-business-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/saudi-vat-invoice-requirements', destination: '/en/e-invoicing/zatca-phase-2', status: 301 },
  { source: '/en/blog/malaysia-myinvois-timeline-2024-2026', destination: '/en/e-invoicing/myinvois-malaysia', status: 301 },
  { source: '/en/blog/brazil-e-invoicing-foreign-companies', destination: '/en/e-invoicing/sef-brazil', status: 301 },
  { source: '/en/blog/spain-face-b2g-electronic-invoicing', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/romania-e-invoicing-anaf-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/saudi-e-invoice-xml-qr-requirements', destination: '/en/e-invoicing/zatca-phase-2', status: 301 },
  { source: '/en/blog/hungary-e-invoicing-nav-rtir-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/belgium-e-invoicing-penalties-vat-compliance', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/brazil-nfse-nacional-services-invoicing', destination: '/en/e-invoicing/sef-brazil', status: 301 },
  { source: '/en/blog/italy-e-invoicing-regime-forfettario', destination: '/en/e-invoicing/sdi-italy', status: 301 },
  { source: '/en/blog/belgium-peppol-technical-requirements', destination: '/en/e-invoicing/peppol-eu', status: 301 },
  { source: '/en/blog/brazil-nfe-xml-technical-requirements', destination: '/en/e-invoicing/sef-brazil', status: 301 },
  { source: '/en/blog/italy-sdi-cross-border-e-invoicing', destination: '/en/e-invoicing/sdi-italy', status: 301 },
  { source: '/en/blog/malaysia-e-invoice-technical-requirements', destination: '/en/e-invoicing/myinvois-malaysia', status: 301 },
  { source: '/en/blog/colombia-e-invoicing-dian-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/france-e-invoicing-registration-small-business', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/france-e-invoicing-penalties-compliance', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/malaysia-sst-invoice-requirements', destination: '/en/e-invoicing/myinvois-malaysia', status: 301 },
  { source: '/en/blog/mexico-cfdi-complemento-pago-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/nigeria-firs-merchant-buyer-solution', destination: '/en/e-invoicing/firs-mbs-nigeria', status: 301 },
  { source: '/en/blog/italy-e-invoicing-foreign-companies', destination: '/en/e-invoicing/sdi-italy', status: 301 },
  { source: '/en/blog/poland-ksef-fa2-xml-schema-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/saudi-zatca-phase-2-integration', destination: '/en/e-invoicing/zatca-phase-2', status: 301 },
  { source: '/en/blog/france-e-invoicing-foreign-companies', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/spain-e-invoicing-verifactu-sii-guide', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/france-e-invoicing-buyer-checklist', destination: '/en/e-invoicing', status: 301 },
  { source: '/en/blog/malaysia-small-business-myinvois-compliance', destination: '/en/e-invoicing/myinvois-malaysia', status: 301 },
  { source: '/en/blog/brazil-e-invoicing-nfe-nfse-guide', destination: '/en/e-invoicing/sef-brazil', status: 301 },

  // ── Phase 2: templated country-compliance family consolidated 5 -> 1 ──
  // countryCompliancePosts.ts generated five near-identical posts per country
  // from one CountryConfig (145 URLs, 37% of the published blog). Only the
  // tax-compliant-invoice-{cc} page survives; the other four templates 301 to
  // it within the same country, so every hop stays topical and single-hop.
  // Bare /blog/<slug> twins are emitted by scripts/sync-legacy-redirects.mjs.
  { source: '/en/blog/vat-invoice-format-ng', destination: '/en/blog/tax-compliant-invoice-ng', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-ng', destination: '/en/blog/tax-compliant-invoice-ng', status: 301 },
  { source: '/en/blog/invoice-clients-in-ng', destination: '/en/blog/tax-compliant-invoice-ng', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-ng', destination: '/en/blog/tax-compliant-invoice-ng', status: 301 },
  { source: '/en/blog/vat-invoice-format-us', destination: '/en/blog/tax-compliant-invoice-us', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-us', destination: '/en/blog/tax-compliant-invoice-us', status: 301 },
  { source: '/en/blog/invoice-clients-in-us', destination: '/en/blog/tax-compliant-invoice-us', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-us', destination: '/en/blog/tax-compliant-invoice-us', status: 301 },
  { source: '/en/blog/vat-invoice-format-uk', destination: '/en/blog/tax-compliant-invoice-uk', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-uk', destination: '/en/blog/tax-compliant-invoice-uk', status: 301 },
  { source: '/en/blog/invoice-clients-in-uk', destination: '/en/blog/tax-compliant-invoice-uk', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-uk', destination: '/en/blog/tax-compliant-invoice-uk', status: 301 },
  { source: '/en/blog/vat-invoice-format-ca', destination: '/en/blog/tax-compliant-invoice-ca', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-ca', destination: '/en/blog/tax-compliant-invoice-ca', status: 301 },
  { source: '/en/blog/invoice-clients-in-ca', destination: '/en/blog/tax-compliant-invoice-ca', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-ca', destination: '/en/blog/tax-compliant-invoice-ca', status: 301 },
  { source: '/en/blog/vat-invoice-format-au', destination: '/en/blog/tax-compliant-invoice-au', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-au', destination: '/en/blog/tax-compliant-invoice-au', status: 301 },
  { source: '/en/blog/invoice-clients-in-au', destination: '/en/blog/tax-compliant-invoice-au', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-au', destination: '/en/blog/tax-compliant-invoice-au', status: 301 },
  { source: '/en/blog/vat-invoice-format-gh', destination: '/en/blog/tax-compliant-invoice-gh', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-gh', destination: '/en/blog/tax-compliant-invoice-gh', status: 301 },
  { source: '/en/blog/invoice-clients-in-gh', destination: '/en/blog/tax-compliant-invoice-gh', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-gh', destination: '/en/blog/tax-compliant-invoice-gh', status: 301 },
  { source: '/en/blog/vat-invoice-format-ke', destination: '/en/blog/tax-compliant-invoice-ke', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-ke', destination: '/en/blog/tax-compliant-invoice-ke', status: 301 },
  { source: '/en/blog/invoice-clients-in-ke', destination: '/en/blog/tax-compliant-invoice-ke', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-ke', destination: '/en/blog/tax-compliant-invoice-ke', status: 301 },
  { source: '/en/blog/vat-invoice-format-za', destination: '/en/blog/tax-compliant-invoice-za', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-za', destination: '/en/blog/tax-compliant-invoice-za', status: 301 },
  { source: '/en/blog/invoice-clients-in-za', destination: '/en/blog/tax-compliant-invoice-za', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-za', destination: '/en/blog/tax-compliant-invoice-za', status: 301 },
  { source: '/en/blog/vat-invoice-format-ro', destination: '/en/blog/tax-compliant-invoice-ro', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-ro', destination: '/en/blog/tax-compliant-invoice-ro', status: 301 },
  { source: '/en/blog/invoice-clients-in-ro', destination: '/en/blog/tax-compliant-invoice-ro', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-ro', destination: '/en/blog/tax-compliant-invoice-ro', status: 301 },
  { source: '/en/blog/vat-invoice-format-hu', destination: '/en/blog/tax-compliant-invoice-hu', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-hu', destination: '/en/blog/tax-compliant-invoice-hu', status: 301 },
  { source: '/en/blog/invoice-clients-in-hu', destination: '/en/blog/tax-compliant-invoice-hu', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-hu', destination: '/en/blog/tax-compliant-invoice-hu', status: 301 },
  { source: '/en/blog/vat-invoice-format-rs', destination: '/en/blog/tax-compliant-invoice-rs', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-rs', destination: '/en/blog/tax-compliant-invoice-rs', status: 301 },
  { source: '/en/blog/invoice-clients-in-rs', destination: '/en/blog/tax-compliant-invoice-rs', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-rs', destination: '/en/blog/tax-compliant-invoice-rs', status: 301 },
  { source: '/en/blog/vat-invoice-format-pl', destination: '/en/blog/tax-compliant-invoice-pl', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-pl', destination: '/en/blog/tax-compliant-invoice-pl', status: 301 },
  { source: '/en/blog/invoice-clients-in-pl', destination: '/en/blog/tax-compliant-invoice-pl', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-pl', destination: '/en/blog/tax-compliant-invoice-pl', status: 301 },
  { source: '/en/blog/vat-invoice-format-it', destination: '/en/blog/tax-compliant-invoice-it', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-it', destination: '/en/blog/tax-compliant-invoice-it', status: 301 },
  { source: '/en/blog/invoice-clients-in-it', destination: '/en/blog/tax-compliant-invoice-it', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-it', destination: '/en/blog/tax-compliant-invoice-it', status: 301 },
  { source: '/en/blog/vat-invoice-format-bg', destination: '/en/blog/tax-compliant-invoice-bg', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-bg', destination: '/en/blog/tax-compliant-invoice-bg', status: 301 },
  { source: '/en/blog/invoice-clients-in-bg', destination: '/en/blog/tax-compliant-invoice-bg', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-bg', destination: '/en/blog/tax-compliant-invoice-bg', status: 301 },
  { source: '/en/blog/vat-invoice-format-sa', destination: '/en/blog/tax-compliant-invoice-sa', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-sa', destination: '/en/blog/tax-compliant-invoice-sa', status: 301 },
  { source: '/en/blog/invoice-clients-in-sa', destination: '/en/blog/tax-compliant-invoice-sa', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-sa', destination: '/en/blog/tax-compliant-invoice-sa', status: 301 },
  { source: '/en/blog/vat-invoice-format-my', destination: '/en/blog/tax-compliant-invoice-my', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-my', destination: '/en/blog/tax-compliant-invoice-my', status: 301 },
  { source: '/en/blog/invoice-clients-in-my', destination: '/en/blog/tax-compliant-invoice-my', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-my', destination: '/en/blog/tax-compliant-invoice-my', status: 301 },
  { source: '/en/blog/vat-invoice-format-fr', destination: '/en/blog/tax-compliant-invoice-fr', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-fr', destination: '/en/blog/tax-compliant-invoice-fr', status: 301 },
  { source: '/en/blog/invoice-clients-in-fr', destination: '/en/blog/tax-compliant-invoice-fr', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-fr', destination: '/en/blog/tax-compliant-invoice-fr', status: 301 },
  { source: '/en/blog/vat-invoice-format-be', destination: '/en/blog/tax-compliant-invoice-be', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-be', destination: '/en/blog/tax-compliant-invoice-be', status: 301 },
  { source: '/en/blog/invoice-clients-in-be', destination: '/en/blog/tax-compliant-invoice-be', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-be', destination: '/en/blog/tax-compliant-invoice-be', status: 301 },
  { source: '/en/blog/vat-invoice-format-br', destination: '/en/blog/tax-compliant-invoice-br', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-br', destination: '/en/blog/tax-compliant-invoice-br', status: 301 },
  { source: '/en/blog/invoice-clients-in-br', destination: '/en/blog/tax-compliant-invoice-br', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-br', destination: '/en/blog/tax-compliant-invoice-br', status: 301 },
  { source: '/en/blog/vat-invoice-format-es', destination: '/en/blog/tax-compliant-invoice-es', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-es', destination: '/en/blog/tax-compliant-invoice-es', status: 301 },
  { source: '/en/blog/invoice-clients-in-es', destination: '/en/blog/tax-compliant-invoice-es', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-es', destination: '/en/blog/tax-compliant-invoice-es', status: 301 },
  { source: '/en/blog/vat-invoice-format-mx', destination: '/en/blog/tax-compliant-invoice-mx', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-mx', destination: '/en/blog/tax-compliant-invoice-mx', status: 301 },
  { source: '/en/blog/invoice-clients-in-mx', destination: '/en/blog/tax-compliant-invoice-mx', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-mx', destination: '/en/blog/tax-compliant-invoice-mx', status: 301 },
  { source: '/en/blog/vat-invoice-format-co', destination: '/en/blog/tax-compliant-invoice-co', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-co', destination: '/en/blog/tax-compliant-invoice-co', status: 301 },
  { source: '/en/blog/invoice-clients-in-co', destination: '/en/blog/tax-compliant-invoice-co', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-co', destination: '/en/blog/tax-compliant-invoice-co', status: 301 },
  { source: '/en/blog/vat-invoice-format-cl', destination: '/en/blog/tax-compliant-invoice-cl', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-cl', destination: '/en/blog/tax-compliant-invoice-cl', status: 301 },
  { source: '/en/blog/invoice-clients-in-cl', destination: '/en/blog/tax-compliant-invoice-cl', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-cl', destination: '/en/blog/tax-compliant-invoice-cl', status: 301 },
  { source: '/en/blog/vat-invoice-format-al', destination: '/en/blog/tax-compliant-invoice-al', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-al', destination: '/en/blog/tax-compliant-invoice-al', status: 301 },
  { source: '/en/blog/invoice-clients-in-al', destination: '/en/blog/tax-compliant-invoice-al', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-al', destination: '/en/blog/tax-compliant-invoice-al', status: 301 },
  { source: '/en/blog/vat-invoice-format-tz', destination: '/en/blog/tax-compliant-invoice-tz', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-tz', destination: '/en/blog/tax-compliant-invoice-tz', status: 301 },
  { source: '/en/blog/invoice-clients-in-tz', destination: '/en/blog/tax-compliant-invoice-tz', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-tz', destination: '/en/blog/tax-compliant-invoice-tz', status: 301 },
  { source: '/en/blog/vat-invoice-format-ug', destination: '/en/blog/tax-compliant-invoice-ug', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-ug', destination: '/en/blog/tax-compliant-invoice-ug', status: 301 },
  { source: '/en/blog/invoice-clients-in-ug', destination: '/en/blog/tax-compliant-invoice-ug', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-ug', destination: '/en/blog/tax-compliant-invoice-ug', status: 301 },
  { source: '/en/blog/vat-invoice-format-rw', destination: '/en/blog/tax-compliant-invoice-rw', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-rw', destination: '/en/blog/tax-compliant-invoice-rw', status: 301 },
  { source: '/en/blog/invoice-clients-in-rw', destination: '/en/blog/tax-compliant-invoice-rw', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-rw', destination: '/en/blog/tax-compliant-invoice-rw', status: 301 },
  { source: '/en/blog/vat-invoice-format-sn', destination: '/en/blog/tax-compliant-invoice-sn', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-sn', destination: '/en/blog/tax-compliant-invoice-sn', status: 301 },
  { source: '/en/blog/invoice-clients-in-sn', destination: '/en/blog/tax-compliant-invoice-sn', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-sn', destination: '/en/blog/tax-compliant-invoice-sn', status: 301 },
  { source: '/en/blog/vat-invoice-format-ci', destination: '/en/blog/tax-compliant-invoice-ci', status: 301 },
  { source: '/en/blog/freelancer-vat-registration-ci', destination: '/en/blog/tax-compliant-invoice-ci', status: 301 },
  { source: '/en/blog/invoice-clients-in-ci', destination: '/en/blog/tax-compliant-invoice-ci', status: 301 },
  { source: '/en/blog/freelancer-tax-mistakes-ci', destination: '/en/blog/tax-compliant-invoice-ci', status: 301 },

  // ── Phase 3: retired free-invoice-generator URLs now go straight to signup ──
  // These 11 routes still exist in App.tsx, but they render ExternalRedirect
  // (which returns null) and are never prerendered — so there is no dist/ page
  // for them. Three of them already had a permanent redirect whose destination
  // was `/en/free-invoice-generator`, i.e. a redirect to a 404. 301 straight to
  // the signup app instead: one hop, real 200, and the bare twin is emitted by
  // scripts/sync-legacy-redirects.mjs.
  { source: '/en/free-invoice-generator', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-australia', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-india', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-nigeria', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-kenya', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-uk', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-saudi-arabia', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-malaysia', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-canada', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-ghana', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },
  { source: '/en/free-invoice-generator-south-africa', destination: 'https://app.invoicemonk.com/signup?utm_source=retired_generator&utm_medium=redirect&utm_campaign=fig_removed', status: 301 },

  { source: '/en/en', destination: '/en', status: 301 },
  { source: '/en/en/:path*', destination: '/en/:path*', status: 301 },
  { source: '/en/receive/:currency/:country', destination: '/en/receive-:currency-in-:country-cost', status: 301 },
  { source: '/enhttps:/app.invoicemonk.com/signup', status: 410 },
  { source: '/enhttps://app.invoicemonk.com/signup', status: 410 },
];

export const isMalformedCrawlerArtifact = (pathname: string): boolean =>
  /(?:<a(?:%20|\s)+href=|%3ca(?:%20|\s)+href=|\/enhttps?:)/i.test(pathname);