# Search Recovery: Algorithm Demotion, Not a Technical Fault

Source: GSC Performance export `invoicemonk.com` (16 months, web, 2026-12-29) cross-referenced
with the Google Search Status Dashboard ranking history.

## What the data says

Clicks peaked at **451/week on Sep 20–26, 2026** (76,645 impr, 0.59% CTR, avg position 8.8).
Last full week **Dec 20–26: 81 clicks** (49,292 impr, 0.16% CTR, position 13.4).
That is **−82% clicks, −4.6 positions, −73% CTR in 13 weeks.**

The decline is not one event. It is a stack of algorithm updates, each taking another bite:

| Google update | Starts | Clicks across the window |
|---|---|---|
| Sep 2026 spam update | 24 Sep (13d 16h) | 451 → 364 → 372 → 305 |
| Nov 2026 core update | 10 Nov (13d 20h) | 316 → 264 → 195 → 167 |
| Dec 2026 core update | 24 Nov (23d 19h) | 167 → 164 → 167 → 112 |
| Dec 2026 spam update | 8 Dec | 112 → 81 |
| "January 2027" core update | 16 Dec | ongoing |

Through the Mar / May / Jun / Aug 2026 updates the site **grew**. From September onward it
loses at every one. That is the signature of a sitewide quality classification, not a bug.

## Ruled out (verified against the live site)

- Prerendering works: `scripts/prerender.mjs` writes 701/701 pages; every URL ships its own
  `<title data-rh="true">`, self-referencing `<link rel="canonical">` and JSON-LD.
- Legacy prefixes return 308 permanent; unknown URLs return a real 404 (not soft 404).
- `middleware.ts` returns 410 + `noindex` for malformed crawler artifacts.
- Sitemap is `/en/` only (544 URLs).

So do **not** re-litigate titles, canonicals or SSR.

## Contributing signals to remove

1. **Scaled content.** 323 blog articles, the bulk added in the 2026-08-28 burst.
   `contentTemplates.ts` plus `bake-tldr.ts` / `bake-block-answers.ts` / `bake-faqs.ts`
   inject near-identical structures into every post.
2. **Ads inside articles.** Commit `c6b8597` / `a8015b6` (2026-11-06) replaced a 5-slug
   allowlist with `splitAfterArticleParagraphs()`, putting an AdSense unit after the 2nd
   paragraph of all ~427 articles — four days before the 10 Nov core update. **Reverted in
   this change.**
3. **Topical scatter.** E-invoicing in 17 jurisdictions, tax in ~20 countries, freelancing,
   personal-finance blog rankings, Nigerian fintech, payment-fee calculators. Content-farm
   footprint, not topical authority.
4. **Ranking where it cannot win.** `atoinvoice com`: 105,302 impr / 37 clicks / 0.04% CTR
   at position 4.47. `freshbooks alternatives`: 32,387 impr / 0 clicks at position 8.36.
   The whole `/en/compare/` cluster is 36 pages, 236,987 impr, 264 clicks (0.11% CTR).

## Still broken

- **Legacy duplicates are still in the index.** 424 of the 1,000 URLs in the export are not
  `/en/`: `/us/` 64 pages / 111,007 impr, `/ca/` 25 / 54,881, `/blog/` 42 / 35,377,
  `/au/` 30 / 20,406, `/ph/` 19 / 20,100, `/uk/` 23 / 16,285, plus `/de/` 33 pages and
  `/es/` 36 pages that now redirect. 13.3% of impressions on non-canonical URLs.
  Worst case: `/ca/blog/international-wire-transfer-fees-guide` 28,583 impr at position
  **22.5** vs the `/en/` copy 29,100 impr at **13.9**.
- **326 pages have CTR < 0.1% and carry 31.1% of all impressions.** The impression series is
  not a health metric.

## Phases

- **Phase 1 (done, this change).** Ads out of article bodies: `BlogPost.tsx` renders plain
  prose again, `InArticleAd.tsx` deleted, and the `index.html` loader is gated so Auto Ads do
  not load on `/en/blog/<slug>` (index/topic/author and commercial pages keep theirs).
- **Phase 2 (partly done).** The 81 "merge" verdicts from `docs/content-audit.md` are now
  resolved: **75 thin mandate spin-offs consolidated** via 301 into the per-mandate page
  (`firs-mbs-nigeria`, `kra-etims-kenya`, `zatca-phase-2`, `myinvois-malaysia`, `sef-brazil`,
  `sdi-italy`, `gst-irn-india`, `mtd-uk`) or the `/en/e-invoicing` pillar when the
  jurisdiction has no mandate page. Sitemap 544 → 469 URLs; prerender 701 → 622 pages.
  **6 deliberately excluded** and left for a rewrite-to-depth instead: `italy-fatturapa-xml-format-guide`
  (Phase 5 `fatturapa` 5.5), `india-hsn-sac-codes-invoice-guide`, `india-cgst-sgst-igst-explained`,
  `uk-vat-flat-rate-scheme-invoicing`, `uk-cis-reverse-charge-invoicing`,
  `best-automated-e-invoicing-software-eu-2026`.
  **Phase 2 bake retirement — done.** `addBlockAnswers()` was inserting a *second copy*
  of the lead paragraph under every question heading: 2,644 paragraphs across 22 files,
  1,967 of them verbatim duplicates of the paragraph that followed and 677 machine
  synthesized. All 2,644 were stripped from the data, the render call was removed from
  `BlogPost.tsx`, and `scripts/bake-block-answers.ts` was deleted. The utility survives
  only as the structural heuristic that `scripts/content-audit.ts` runs — it no longer
  reaches a rendered page. `countryCompliancePosts.ts` generated 5 near-identical posts
  per country from one `CountryConfig` (145 URLs, 37% of the published blog); Templates
  2–6 were retired and the 116 slugs 301 within-country to `tax-compliant-invoice-{cc}`,
  leaving one canonical page per country. The 29 survivors were also added to the
  sitemap — the sitemap's literal-slug regex could never see template-literal slugs, so
  those 145 had been live and prerendered but absent from the sitemap.
  Net: prerender 622 → 506 pages, blog dirs 394 → 278, sitemap 469 → 498
  (29 country pages finally listed, 116 retired).
- **Phase 3 (in-repo part done).** The duplicate surface is now clean and guarded:
  - `audit-routes.mjs` gained a **dead-end check** — any redirect whose destination has no
    prerendered page fails the build. It immediately caught 3: `/free-invoice-generator`,
    `-australia` and `-india` 301'd to `/en/free-invoice-generator`, which renders
    `ExternalRedirect` (returns `null`) and is never prerendered, so no `dist/` page existed
    — a redirect to a 404.
  - All 11 retired generator URLs now 301 straight to the signup app (managed in
    `legacy-url-rules.ts`, bare twins auto-emitted). 694 redirects, 0 dead ends.
  - Removed the 3 internal links that pointed at that 404 (`blogPosts.ts` ×2 CTA anchors,
    `blogPostsCluster9.ts` ×1) and repointed the 4 `getToolEntityMentions` schema entities
    from the dead generator URL to `/en/invoicing`.
  - Verified still correct: trailing slashes are 308'd at the edge
    (`/:path((?!.*\.).*)/` → `/:path`), canonicals are non-slash and self-referencing, and
    the 3 author pages plus the 2 deliberately retired pages are `noindex`.
  - **Cannot be done from the repo — needs GSC.** See the runbook below.
- **Phase 4 (titles/snippets done).** Rewrote title + meta description on **13 of 40**
  `/en/compare/` pages, targeting the three with confirmed impressions
  (`freshbooks-alternatives` 32,745 / 1 click, `invoicemonk-vs-wave` 17,567 / 9,
  `zoho-invoice-alternatives` 14,554 / 1) plus the pages sharing their defects:
  - The four `*-alternatives` pages carried one near-identical title template
    ("Best X Alternatives in 2026 (Ranked and Compared)") — de-templated and given a
    concrete hook in the title (client caps, free-vs-paid, `$15/mo`).
  - Five `invoicemonk-vs-*` titles all ended "for International Freelancers" at 70–79
    chars; all now differentiated and 52–59 chars.
  - Descriptions were **169–246 chars, mean 175** — the payoff clause sat past Google's
    ~155-char cut on every one. All 13 are now **122–149 chars**.
  - The `atoinvoice` decision was already executed: that page is `noindex` (0.04% CTR at
    position 4.47 on a navigational query).
  - **Not done, and cannot be from the repo:** "drop the ones with none". Which of the
    other 27 compare pages have zero impressions needs the Pages export — deleting blind
    would risk removing pages that carry the last remaining clicks.
  - Also noted but **not** touched: `COMPARE_REVIEWED` still says 2026-08-29 for every
    compare page (≈4 months stale against the 60-day threshold in
    `scripts/check-compare-freshness.ts`). Updating those dates without re-verifying the
    facts would be a false freshness signal, so it is a content task, not a code task.
- **Phase 5.** Concentrate on the two clusters with defensible positions: **e-invoicing
  compliance** (fatturapa 5.5, bir-freelancers 5.6, zügerfd 7.3, factur-x 7.6) and
  **invoice/payment terms** (`payment-reminder-email-templates` 576 clicks,
  `invoice-numbering-best-practices` 214).
- **Measure.** Weekly clicks + position per cluster; expect a 2–3 month lag. Do not
  re-title anything sitewide.

## Open questions / data still needed

- Page Indexing (Coverage) export — reason breakdown. Discriminates "Crawled – currently not
  indexed" (quality) from "Duplicate without user-selected canonical" (legacy prefixes).
- Pages + Queries export with a **date comparison** (last 28d vs Sep 20–Oct 17). The 16-month
  aggregate shows what sums to the loss, not which pages lost it.
- Crawl stats and the sitemap report (indexed count over time).

## Phase 3 GSC runbook

Everything in the repo is verified; these four checks are the ones that need the property
open. Run them ~2 weeks after the Phase 2/3 deploy and again at 6 weeks.

1. **Settings → Crawl stats → by response.** `3xx` should rise, `4xx` must not. A growing
   "Other 4xx" means redirects are still landing on pages that do not exist — that is what
   the new `audit-routes.mjs` dead-end check now blocks at build time.
2. **Indexing → Pages.** Read the reason breakdown, not the total:
   - *"Page with redirect"* rising and the legacy prefixes leaving the *"Duplicate without
     user-selected canonical"* bucket = the 308s are being crawled, consolidation working.
   - *"Duplicate without user-selected canonical"* flat for `/us/`, `/ca/`, `/blog/`,
     `/au/`, `/ph/`, `/uk/`, `/de/`, `/es/` = the prefix rules are not being crawled yet.
     Re-submit `sitemap.xml`; do not add more rules.
   - *"Crawled – currently not indexed"* is the **quality** bucket. It will not move until
     the Phase 2 pruning is re-crawled; judge it at the 6-week mark, not 2.
3. **URL Inspection** on one URL per prefix —
   `/us/blog/international-wire-transfer-fees-guide`, `/ca/blog/international-wire-transfer-fees-guide`,
   `/blog/e-invoicing-india-gst-guide`, `/free-invoice-generator`. "Test live URL" must show
   **301 → 200** in one hop. If it shows two hops or a 404, that is a regression of the
   single-hop and dead-end guards.
4. **Performance → Pages + Queries, date-compared.** Compare the last 28 days against the
   Sep 20 – Oct 17 baseline (the 451-click/week peak), per cluster rather than sitewide.
   The 16-month aggregate hides which pages lost the traffic; only the comparison shows it.
