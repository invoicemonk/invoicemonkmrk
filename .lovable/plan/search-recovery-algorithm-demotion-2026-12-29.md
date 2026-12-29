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
- **Phase 2.** Content pruning and consolidation. From the Pages export, act on the click
  tail: merge into the pillar page, rewrite to depth, or `noindex` and remove. Target a
  defensible core instead of 427 URLs. Retire the templated bakes.
- **Phase 3.** Finish the duplicate cleanup — `/us/` and `/ca/` first. Confirm in Coverage
  that the 308s are being crawled and the legacy URLs are leaving the index.
- **Phase 4.** `/en/compare/`: rewrite titles/snippets on pages with real impressions
  (`freshbooks-alternatives` 32,745 impr / 1 click, `zoho-invoice-alternatives` 14,554 / 1,
  `invoicemonk-vs-wave` 17,567 / 9) or drop the ones with none. Decide the `atoinvoice` page.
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
