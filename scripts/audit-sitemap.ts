/**
 * Sitemap Audit Script
 * 
 * Compares blog posts, help articles, and corridor pages against sitemap.xml
 * to find missing entries.
 * 
 * Run: npx tsx scripts/audit-sitemap.ts
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { LEGACY_REDIRECTED_BLOG_SLUGS } from '../src/seo/legacy-slugs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://invoicemonk.com';

// Legacy slugs that 301-redirect to newer archetypes — intentionally absent
// from the sitemap. The list lives in src/seo/legacy-slugs.ts.


function readSitemap(): string {
  return fs.readFileSync(path.join(__dirname, '../public/sitemap.xml'), 'utf-8');
}

function extractSlugsFromFile(filePath: string): string[] {
  const content = fs.readFileSync(path.join(__dirname, filePath), 'utf-8');
  const slugMatches = content.match(/slug:\s*['"]([^'"]+)['"]/g);
  if (!slugMatches) return [];
  return slugMatches.map(match => {
    const slug = match.match(/['"]([^'"]+)['"]/);
    return slug ? slug[1] : '';
  }).filter(Boolean);
}

function unique(items: string[]): string[] {
  return Array.from(new Set(items.filter(Boolean)));
}

function extractSitemapUrls(sitemap: string, pattern: RegExp): string[] {
  const matches = sitemap.match(pattern);
  if (!matches) return [];
  return matches.map(match => {
    const m = match.match(/<loc>[^<]*\/([^<\/]+)<\/loc>/);
    return m ? m[1] : '';
  }).filter(Boolean);
}

function auditCategory(
  label: string,
  sourceItems: string[],
  sitemapItems: string[],
) {
  const missing = sourceItems.filter(s => !sitemapItems.includes(s));
  const orphaned = sitemapItems.filter(s => !sourceItems.includes(s));

  console.log(`\n── ${label} ──`);
  console.log(`  Source: ${sourceItems.length} | Sitemap: ${sitemapItems.length}`);

  if (missing.length > 0) {
    console.log(`  ❌ Missing from sitemap (${missing.length}):`);
    missing.forEach(s => console.log(`     - ${s}`));
  } else {
    console.log('  ✅ All present in sitemap');
  }

  if (orphaned.length > 0) {
    console.log(`  ⚠️  Orphaned in sitemap (${orphaned.length}):`);
    orphaned.forEach(s => console.log(`     - ${s}`));
  }

  return { missing: missing.length, orphaned: orphaned.length };
}

function main() {
  console.log('🔍 Auditing sitemap...');
  const sitemap = readSitemap();

  // 1. Blog posts — scan every blog data file, plus country compliance posts
  const dataDir = path.join(__dirname, '../src/data');
  const blogFiles = fs
    .readdirSync(dataDir)
    .filter(f => /^blogPosts.*\.ts$/.test(f) || f === 'countryCompliancePosts.ts');
  const blogSlugs = unique(blogFiles.flatMap(f => extractSlugsFromFile(`../src/data/${f}`)))
    .filter(s => !LEGACY_REDIRECTED_BLOG_SLUGS.has(s));

  // countryCompliancePosts.ts builds its per-country slugs from template
  // literals (`tax-compliant-invoice-${c.code}`), which the literal-slug
  // extractor cannot see. Mirror scripts/generate-sitemap.ts and enumerate the
  // one surviving template, otherwise the audit reports them as orphans now
  // that they are finally listed in the sitemap.
  const complianceSrc = fs.readFileSync(path.join(dataDir, 'countryCompliancePosts.ts'), 'utf-8');
  for (const code of new Set(
    [...complianceSrc.matchAll(/^\s{4}code:\s*'([a-z]{2})',$/gm)].map(m => m[1]),
  )) {
    const slug = `tax-compliant-invoice-${code}`;
    if (!blogSlugs.includes(slug)) blogSlugs.push(slug);
  }

  const sitemapBlogSlugs = unique((sitemap.match(/<loc>https:\/\/invoicemonk\.com\/en\/blog\/([^<]+)<\/loc>/g) || [])
    .map(m => { const s = m.match(/\/en\/blog\/([^<]+)/); return s ? s[1] : ''; })
    .filter(s => s && !s.startsWith('author/') && !s.startsWith('topic/')));
  const blogResult = auditCategory('Blog Posts', blogSlugs, sitemapBlogSlugs);

  // 2. Help articles
  const helpSlugs = extractSlugsFromFile('../src/data/helpGuides.ts');
  const sitemapHelpSlugs = unique((sitemap.match(/<loc>https:\/\/invoicemonk\.com\/en\/help\/([^<]+)<\/loc>/g) || [])
    .map(m => { const s = m.match(/\/en\/help\/([^<]+)/); return s ? s[1] : ''; })
    .filter(Boolean));
  const helpResult = auditCategory('Help Articles', helpSlugs, sitemapHelpSlugs);

  // 3. Corridor pages
  const feeContent = fs.readFileSync(path.join(__dirname, '../src/config/paymentFeeModels.ts'), 'utf-8');
  const corridorRegex = /currency:\s*['"]([^'"]+)['"],\s*country:\s*['"]([^'"]+)['"]/g;
  const corridorSlugs: string[] = [];
  let match;
  while ((match = corridorRegex.exec(feeContent)) !== null) {
    corridorSlugs.push(`receive-${match[1]}-in-${match[2]}-cost`);
  }
  const sitemapCorridorSlugs = unique((sitemap.match(/<loc>https:\/\/invoicemonk\.com\/en\/receive-[^<]+-cost<\/loc>/g) || [])
    .map(m => { const s = m.match(/\.com\/en\/([^<]+)/); return s ? s[1] : ''; })
    .filter(Boolean));
  const corridorResult = auditCategory('Currency Corridors', corridorSlugs, sitemapCorridorSlugs);

  // Summary
  const totalMissing = blogResult.missing + helpResult.missing + corridorResult.missing;
  const totalOrphaned = blogResult.orphaned + helpResult.orphaned + corridorResult.orphaned;
  console.log('\n📊 Summary:');
  console.log(`   Total missing: ${totalMissing}`);
  console.log(`   Total orphaned: ${totalOrphaned}`);

  if (totalMissing > 0) {
    console.log('\n💡 Run "npx tsx scripts/generate-sitemap.ts" to regenerate the sitemap');
  }
}

main();
