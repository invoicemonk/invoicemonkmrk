/**
 * Sitemap Generator (English-only)
 *
 * Generates sitemap.xml with all /en/-prefixed URLs.
 *
 * Run: npx tsx scripts/generate-sitemap.ts
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { LEGACY_REDIRECTED_BLOG_SLUGS } from '../src/seo/legacy-slugs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://invoicemonk.com';

// Only English is active
const languages = [
  { prefix: 'en', hreflang: 'en' },
];

// ── English-only paths ──
// Country-specific pages that have NO translations and should only appear under /en/
const ENGLISH_ONLY_PATHS: string[] = [
  // Country-specific invoice generators
  // Country-specific comparison pages
  '/compare/best-invoicing-software-nigeria',
  '/compare/best-invoicing-software-india',
  '/compare/best-invoicing-software-kenya',
  '/compare/best-invoicing-software-uk',
  '/compare/best-invoicing-software-saudi-arabia',
  '/compare/best-invoicing-software-malaysia',
  '/compare/best-invoicing-software-australia',
  '/compare/best-invoicing-software-canada',
  '/compare/best-invoicing-software-ghana',
  '/compare/best-invoicing-software-south-africa',
  '/compare/best-invoicing-software-italy',
  '/compare/best-invoicing-software-france',
  '/compare/best-invoicing-software-usa',
  '/compare/wave-alternative-nigeria',
  '/compare/wave-alternative-uk',
  '/compare/wave-alternative-australia',
  '/compare/wave-alternative-south-africa',
  // Payment tools (English-only)
  '/international-payment-fee-calculator',
  '/paypal-vs-wise-fees',
  '/cheapest-way-to-receive-international-payments',
  '/freelancer-rate-calculator',
  // API docs
  '/docs/api',
  '/legal/sla',
];

// Country identifiers used to detect country-specific blog posts
const COUNTRY_KEYWORDS = [
  'nigeria', 'india', 'kenya', 'uk', 'saudi', 'malaysia',
  'germany', 'italy', 'ghana', 'south-africa', 'australia', 'canada',
  'france', 'belgium', 'brazil', 'spain', 'poland', 'mexico',
  'colombia', 'romania', 'hungary', 'serbia', 'bulgaria', 'chile', 'albania',
];
const countryBlogPattern = new RegExp(
  `^/blog/.*(?:${COUNTRY_KEYWORDS.join('|')}).*$`
);

/** Check if a path is English-only (exact match, corridor, or country-specific blog) */
function isEnglishOnly(pagePath: string): boolean {
  if (ENGLISH_ONLY_PATHS.includes(pagePath)) return true;
  // All corridor pages (receive-XXX-in-YYY-cost) are English-only
  if (/^\/receive-.+-cost$/.test(pagePath)) return true;
  // Country-specific blog posts are English-only
  if (countryBlogPattern.test(pagePath)) return true;
  return false;
}

interface PageEntry {
  path: string; // relative path without language prefix, e.g. "/pricing"
  changefreq?: string;
  priority?: number;
  /** Per-entry ISO date override; omitted from output when absent. */
  lastmod?: string;
}


// ── Static pages ──
const staticPages: PageEntry[] = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/invoicing', priority: 0.8, changefreq: 'weekly' },
  { path: '/e-invoicing', priority: 0.95, changefreq: 'weekly' },
  { path: '/expenses', priority: 0.9, changefreq: 'weekly' },
  { path: '/payments', priority: 0.9, changefreq: 'weekly' },
  { path: '/accounting', priority: 0.9, changefreq: 'weekly' },
  { path: '/estimates', priority: 0.9, changefreq: 'weekly' },
  { path: '/receipts', priority: 0.9, changefreq: 'weekly' },
  { path: '/receipts/waitlist-ios', priority: 0.6, changefreq: 'monthly' },
  { path: '/pricing', priority: 0.8, changefreq: 'weekly' },
  { path: '/why-invoicemonk', priority: 0.8, changefreq: 'monthly' },
  { path: '/compliance', priority: 0.8, changefreq: 'monthly' },
  { path: '/about', priority: 0.7, changefreq: 'monthly' },
  { path: '/contact', priority: 0.6, changefreq: 'monthly' },
  { path: '/mobile', priority: 0.7, changefreq: 'monthly' },
  { path: '/freelancers', priority: 0.8, changefreq: 'monthly' },
  { path: '/consultants', priority: 0.8, changefreq: 'monthly' },
  { path: '/contractors', priority: 0.8, changefreq: 'monthly' },
  { path: '/small-businesses', priority: 0.8, changefreq: 'monthly' },
  { path: '/agencies', priority: 0.8, changefreq: 'monthly' },
  { path: '/agency-billing-software', priority: 0.8, changefreq: 'monthly' },
  { path: '/photographers', priority: 0.8, changefreq: 'monthly' },
  { path: '/lawyers', priority: 0.8, changefreq: 'monthly' },
  { path: '/accountants', priority: 0.8, changefreq: 'monthly' },
  { path: '/ecommerce', priority: 0.8, changefreq: 'monthly' },
  { path: '/creatives', priority: 0.8, changefreq: 'monthly' },
  { path: '/client-management', priority: 0.7, changefreq: 'monthly' },
  { path: '/best-invoicing-software', priority: 0.8, changefreq: 'monthly' },
  { path: '/compare/best-free-invoicing-software', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-freelancers', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/wave-alternatives', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/quickbooks-alternatives', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/freshbooks-alternatives', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/zoho-invoice-alternatives', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-for-consultants', priority: 0.75, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-for-contractors', priority: 0.75, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-for-small-business', priority: 0.8, changefreq: 'monthly' },
  { path: '/compare/free-invoice-generator-vs-paid', priority: 0.75, changefreq: 'monthly' },
  { path: '/ai', priority: 0.8, changefreq: 'monthly' },
  { path: '/reviews', priority: 0.7, changefreq: 'weekly' },
  { path: '/compare/best-invoicing-software-nigeria', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-india', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-kenya', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/wave-alternative-nigeria', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-uk', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/wave-alternative-uk', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-saudi-arabia', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-malaysia', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-australia', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-canada', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-ghana', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-south-africa', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-italy', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-france', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/best-invoicing-software-usa', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/wave-alternative-australia', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/wave-alternative-south-africa', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-vs-freshbooks', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-vs-wave', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare', priority: 0.9, changefreq: 'weekly' },
  { path: '/compare/best-receipt-scanner-app', priority: 0.85, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-vs-expensify', priority: 0.75, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-vs-shoeboxed', priority: 0.75, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-vs-wave-receipts', priority: 0.75, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-vs-zoho-invoice', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-vs-quickbooks', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-vs-dext', priority: 0.7, changefreq: 'monthly' },
  // NOTE: /compare/invoicemonk-vs-atoinvoice is noindexed (position 3 for the
  // navigational query "atoinvoice com" with 0.03% CTR — 5% of all site
  // impressions returning nothing). Excluded from the sitemap deliberately.

  { path: '/compare/invoicemonk-vs-stripe', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-vs-stripe-invoicing', priority: 0.7, changefreq: 'monthly' },
  { path: '/compare/invoicemonk-estimates-vs-quickbooks', priority: 0.7, changefreq: 'monthly' },
  { path: '/use-cases/recurring-billing', priority: 0.7, changefreq: 'monthly' },
  { path: '/use-cases/multi-currency-invoicing', priority: 0.7, changefreq: 'monthly' },
  { path: '/use-cases/milestone-billing', priority: 0.7, changefreq: 'monthly' },
  { path: '/use-cases/retainer-billing', priority: 0.7, changefreq: 'monthly' },
  { path: '/international-payment-fee-calculator', priority: 0.8, changefreq: 'weekly' },
  { path: '/paypal-vs-wise-fees', priority: 0.8, changefreq: 'weekly' },
  { path: '/cheapest-way-to-receive-international-payments', priority: 0.8, changefreq: 'weekly' },
  { path: '/invoice-templates', priority: 0.8, changefreq: 'monthly' },
  { path: '/freelancer-rate-calculator', priority: 0.7, changefreq: 'monthly' },
  { path: '/blog', priority: 0.8, changefreq: 'daily' },
  { path: '/guides', priority: 0.8, changefreq: 'weekly' },
  { path: '/glossary', priority: 0.6, changefreq: 'monthly' },
  { path: '/explore', priority: 0.6, changefreq: 'monthly' },
  { path: '/help', priority: 0.6, changefreq: 'monthly' },
  { path: '/developer', priority: 0.5, changefreq: 'monthly' },
  { path: '/docs/api', priority: 0.6, changefreq: 'monthly' },
  { path: '/legal/sla', priority: 0.3, changefreq: 'monthly' },
  { path: '/privacy-policy', priority: 0.3, changefreq: 'yearly' },
  { path: '/terms-of-service', priority: 0.3, changefreq: 'yearly' },
  { path: '/cookie-policy', priority: 0.3, changefreq: 'yearly' },
];

const guideSlugs = ['invoicing', 'getting-paid', 'business-finances', 'tax-compliance', 'freelancing', 'estimates', 'expenses', 'client-management', 'e-invoicing', 'e-invoicing-mandates'];

function extractSlugs(filePath: string, pattern: RegExp): string[] {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const matches = content.match(pattern);
    if (!matches) return [];
    return matches.map(m => { const s = m.match(/['"]([^'"]+)['"]/); return s ? s[1] : ''; }).filter(Boolean);
  } catch { return []; }
}

function getCorridors(): Array<{ currency: string; country: string }> {
  try {
    const content = fs.readFileSync(path.join(__dirname, '../src/config/paymentFeeModels.ts'), 'utf-8');
    const re = /currency:\s*['"]([^'"]+)['"],\s*country:\s*['"]([^'"]+)['"]/g;
    const results: Array<{ currency: string; country: string }> = [];
    let m; while ((m = re.exec(content)) !== null) results.push({ currency: m[1], country: m[2] });
    return results;
  } catch { return []; }
}

function generateXML(pages: PageEntry[]): string {
  const urlEntries: string[] = [];

  for (const page of pages) {
    // <lastmod> is emitted ONLY from a real page-specific date (lastAudited /
    // dateModified / date / lastReviewed). Never fall back to the build date —
    // a generation-time timestamp is not a content-change signal.
    urlEntries.push(`  <url>
    <loc>${SITE_URL}/en${page.path}</loc>${page.lastmod ? `
    <lastmod>${page.lastmod}</lastmod>` : ''}
    <changefreq>${page.changefreq || 'monthly'}</changefreq>
    <priority>${(page.priority ?? 0.5).toFixed(1)}</priority>
  </url>`);
  }



  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join('\n')}
</urlset>`;
}

function main() {
  console.log('🗺️  Generating multi-language sitemap...');
  const allPages: PageEntry[] = [...staticPages];

  guideSlugs.forEach(s => allPages.push({ path: `/guides/${s}`, priority: 0.8, changefreq: 'weekly' }));

  // ── Build a slug → lastmod map by scanning every blog data file for per-post
  //    dates. Precedence: lastAudited > dateModified > date. Drives <lastmod>
  //    so the freshness signal mirrors per-post review state.
  const blogDates: Record<string, string> = {};
  function scanDates(file: string) {
    if (!fs.existsSync(file)) return;
    const src = fs.readFileSync(file, 'utf-8');
    // Split on `{ slug:` post boundaries so slug/date pairs stay aligned.
    const postBlocks = src.split(/(?=\n\s*\{\s*\n\s*slug:\s*['"])/);
    for (const block of postBlocks) {
      const slugMatch = block.match(/slug:\s*['"]([^'"]+)['"]/);
      if (!slugMatch) continue;
      const slug = slugMatch[1];
      const lastAudited = block.match(/lastAudited:\s*['"]([^'"]+)['"]/)?.[1];
      const dateModified = block.match(/dateModified:\s*['"]([^'"]+)['"]/)?.[1];
      const date = block.match(/\bdate:\s*['"]([^'"]+)['"]/)?.[1];
      const best = lastAudited || dateModified || date;
      if (best && !blogDates[slug]) blogDates[slug] = best;
    }
  }

  // Mandate page lastmod from per-mandate lastReviewed (falls back to global).
  const mandateLastReviewed: Record<string, string> = {};
  try {
    const mSrc = fs.readFileSync(path.join(__dirname, '../src/data/mandates.ts'), 'utf-8');
    const fallback = mSrc.match(/MANDATES_LAST_REVIEWED\s*=\s*['"]([^'"]+)['"]/)?.[1];
    const perSlug = mSrc.matchAll(/MANDATE_LAST_REVIEWED_BY_SLUG[^{]*\{([^}]+)\}/g);
    for (const block of perSlug) {
      const entryRe = /['"]([^'"]+)['"]\s*:\s*['"]([^'"]+)['"]/g;
      let m: RegExpExecArray | null;
      while ((m = entryRe.exec(block[1])) !== null) mandateLastReviewed[m[1]] = m[2];
    }
    // Stash the global fallback under a sentinel key.
    if (fallback) mandateLastReviewed.__fallback__ = fallback;
  } catch { /* noop */ }

  // E-invoicing mandate pages — driven by src/data/mandates.ts
  const mandateSlugs = extractSlugs(
    path.join(__dirname, '../src/data/mandates.ts'),
    /slug:\s*['"][^'"]+['"]/g,
  );
  console.log(`📜 ${mandateSlugs.length} e-invoicing mandate pages`);
  mandateSlugs.forEach((s) =>
    allPages.push({
      path: `/e-invoicing/${s}`,
      priority: 0.85,
      changefreq: 'monthly',
      lastmod: mandateLastReviewed[s] || mandateLastReviewed.__fallback__,
    }),
  );

  const blogSlugs = extractSlugs(path.join(__dirname, '../src/data/blogPosts.ts'), /slug:\s*['"][^'"]+['"]/g);
  scanDates(path.join(__dirname, '../src/data/blogPosts.ts'));
  // Also scan numbered cluster files for additional blog posts
  for (let i = 9; i <= 22; i++) {
    const clusterPath = path.join(__dirname, `../src/data/blogPostsCluster${i}.ts`);
    const clusterSlugs = extractSlugs(clusterPath, /slug:\s*['"][^'"]+['"]/g);
    clusterSlugs.forEach(s => { if (!blogSlugs.includes(s)) blogSlugs.push(s); });
    scanDates(clusterPath);
  }
  // E-invoicing cluster files (blogPostsClusterEInvoicing{,2..6} + ItalyBulgaria) — 44 posts
  const eInvoicingClusterFiles = [
    'blogPostsClusterEInvoicing.ts',
    'blogPostsClusterEInvoicing2.ts',
    'blogPostsClusterEInvoicing3.ts',
    'blogPostsClusterEInvoicing4.ts',
    'blogPostsClusterEInvoicing5.ts',
    'blogPostsClusterEInvoicing6.ts',
    'blogPostsClusterEInvoicingItalyBulgaria.ts',
  ];

  let eInvAdded = 0;
  for (const file of eInvoicingClusterFiles) {
    const clusterPath = path.join(__dirname, `../src/data/${file}`);
    const clusterSlugs = extractSlugs(clusterPath, /slug:\s*['"][^'"]+['"]/g);
    clusterSlugs.forEach(s => {
      if (!blogSlugs.includes(s)) { blogSlugs.push(s); eInvAdded++; }
    });
    scanDates(clusterPath);
  }
  console.log(`🧾 ${eInvAdded} e-invoicing cluster blog posts`);

  // Legacy slugs 301-redirected to a newer archetype — shared with the
  // prerenderer and the RSS generator via src/seo/legacy-slugs.ts.
  // Deliberately noindexed posts (see `noindex: true` in the data files) — they
  // must not be advertised in the sitemap.
  const NOINDEX_BLOG_SLUGS = new Set([
    'ato-invoice-requirements-australian-compliance',
  ]);
  const filteredBlogSlugs = blogSlugs.filter(
    s => !LEGACY_REDIRECTED_BLOG_SLUGS.has(s) && !NOINDEX_BLOG_SLUGS.has(s),
  );
  const dropped = blogSlugs.length - filteredBlogSlugs.length;
  console.log(`📝 ${filteredBlogSlugs.length} blog posts (${dropped} legacy redirected or noindexed, excluded)`);
  filteredBlogSlugs.forEach(s => allPages.push({
    path: `/blog/${s}`,
    priority: 0.7,
    changefreq: 'monthly',
    lastmod: blogDates[s],
  }));

  const authorSlugs = extractSlugs(path.join(__dirname, '../src/data/authors.ts'), /slug:\s*['"][^'"]+['"]/g);
  console.log(`👤 ${authorSlugs.length} authors`);
  // Author pages are noindex navigational listings — excluded from the sitemap.
  // (They were reported as "Crawled — currently not indexed".)

  const topicIds = extractSlugs(path.join(__dirname, '../src/data/topicalMap.ts'), /^\s*id:\s*['"][^'"]+['"]/gm);
  console.log(`📚 ${topicIds.length} topics`);
  topicIds.forEach(s => allPages.push({ path: `/blog/topic/${s}`, priority: 0.7, changefreq: 'weekly' }));

  const helpSlugs = extractSlugs(path.join(__dirname, '../src/data/helpGuides.ts'), /slug:\s*['"][^'"]+['"]/g);
  console.log(`❓ ${helpSlugs.length} help articles`);
  helpSlugs.forEach(s => allPages.push({ path: `/help/${s}`, priority: 0.5, changefreq: 'monthly' }));

  const complianceSlugs = extractSlugs(path.join(__dirname, '../src/data/countryCompliancePosts.ts'), /slug:\s*['"][^'"]+['"]/g);
  // The per-country compliance pages use template-literal slugs
  // (`tax-compliant-invoice-${c.code}`), so the literal-slug regex above cannot
  // see them — they were live and prerendered but absent from the sitemap.
  // Since Phase 2 kept exactly one canonical page per country, enumerate it.
  try {
    const ccSrc = fs.readFileSync(path.join(__dirname, '../src/data/countryCompliancePosts.ts'), 'utf-8');
    const codes = [...ccSrc.matchAll(/^\s{4}code:\s*'([a-z]{2})',$/gm)].map((m) => m[1]);
    for (const code of [...new Set(codes)]) {
      const slug = `tax-compliant-invoice-${code}`;
      if (!complianceSlugs.includes(slug)) complianceSlugs.push(slug);
    }
  } catch { /* noop */ }
  scanDates(path.join(__dirname, '../src/data/countryCompliancePosts.ts'));
  console.log(`🏛️ ${complianceSlugs.length} compliance posts`);
  complianceSlugs
    .filter(s => !LEGACY_REDIRECTED_BLOG_SLUGS.has(s))
    .forEach(s => allPages.push({
      path: `/blog/${s}`,
      priority: 0.7,
      changefreq: 'monthly',
      lastmod: blogDates[s],
    }));


  // Glossary detail pages — one indexable URL per term (Phase 4b SEO recovery:
  // targets glossary-intent queries like "irn", "xrechnung", "factur-x format").
  const glossarySlugs = extractSlugs(path.join(__dirname, '../src/data/glossaryTerms.ts'), /slug:\s*['"][^'"]+['"]/g);
  console.log(`📖 ${glossarySlugs.length} glossary terms`);
  glossarySlugs.forEach(s => allPages.push({ path: `/glossary/${s}`, priority: 0.6, changefreq: 'monthly' }));

  const corridors = getCorridors();
  console.log(`💱 ${corridors.length} corridors`);
  corridors.forEach(({ currency, country }) => allPages.push({ path: `/receive-${currency}-in-${country}-cost`, priority: 0.7, changefreq: 'monthly' }));

  const xml = generateXML(allPages);
  const outputPath = path.join(__dirname, '../public/sitemap.xml');
  fs.writeFileSync(outputPath, xml, 'utf-8');

  const enOnlyCount = allPages.filter(p => isEnglishOnly(p.path)).length;
  const multiLangCount = allPages.length - enOnlyCount;
  const totalUrls = enOnlyCount + (multiLangCount * languages.length);
  console.log(`✅ Sitemap: ${allPages.length} pages (${enOnlyCount} EN-only, ${multiLangCount} multi-lang) = ${totalUrls} URLs`);
}

main();
