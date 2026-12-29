/**
 * Blog slugs that 301-redirect to a newer archetype.
 *
 * Four consumers have to agree on this list: the sitemap generator, the sitemap
 * audit, the RSS feed and the build-time prerenderer. They drifted apart once
 * already — the legacy slugs were dropped from the sitemap but the prerenderer
 * still rendered them (each one is a `<Navigate>`, which is a no-op in
 * StaticRouter) and so wrote five empty, title-less HTML files into `dist/`.
 *
 * Keep this list in sync with the `<Navigate>` routes in src/App.tsx and the
 * 301 entries that scripts/sync-legacy-redirects.mjs writes into vercel.json.
 */
export const LEGACY_REDIRECTED_BLOG_SLUGS: ReadonlySet<string> = new Set([
  'e-invoicing-india-gst-guide', // -> gst-irn-india-explained
  'e-invoicing-malaysia-myinvois-guide', // -> myinvois-malaysia-explained
  'e-invoicing-saudi-zatca-guide', // -> zatca-phase-2-explained
  'e-invoicing-nigeria-firs-guide', // -> firs-mbs-nigeria-explained
  'e-invoicing-kenya-etims', // -> kra-etims-kenya-explained
  // Consolidated into how-to-write-invoice-payment-terms (301, Phase 4).
  'payment-terms-comparison-net-30-vs-net-15',
]);
