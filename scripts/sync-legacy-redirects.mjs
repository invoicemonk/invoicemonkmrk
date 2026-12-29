import fs from 'node:fs';

const source = fs.readFileSync(new URL('../src/seo/legacy-url-rules.ts', import.meta.url), 'utf8');
const rules = [...source.matchAll(/\{ source: '([^']+)'(?:, destination: '([^']+)')?, status: (301|410) \}/g)]
  .map(([, source, destination, status]) => ({ source, destination, status: Number(status) }));
const explicit = rules
  .filter((rule) => rule.status === 301 && rule.destination)
  .map(({ source, destination }) => ({ source, destination, statusCode: 301 }));

/**
 * GSC still holds hundreds of bare /blog/... URLs as "Blocked by robots.txt".
 * Googlebot now follows them, but the generic `/blog/:path* -> /en/blog/:path*`
 * rule meant a retired slug was redirected twice: bare -> /en/<same slug> ->
 * final. Emit a bare twin for every /en/ rule so a bare URL lands on the final
 * destination in one hop.
 *
 * Not mirrored: wildcard sources (they would match everything), sources whose
 * bare form would equal its own destination (a loop), and paths that already
 * have an explicit rule (that rule wins).
 */
const explicitSources = new Set(explicit.map((rule) => rule.source));
const twins = [];
for (const { source: from, destination, statusCode } of explicit) {
  if (!from.startsWith('/en/')) continue;
  if (from.includes(':') || from.includes('*')) continue;
  const bare = from.slice('/en'.length);
  if (bare === destination) continue;
  if (explicitSources.has(bare)) continue;
  twins.push({ source: bare, destination, statusCode });
}

// One source can only appear once; the explicit rule always wins over a twin.
const seen = new Set();
const redirects = [...explicit, ...twins].filter((rule) => {
  if (seen.has(rule.source)) return false;
  seen.add(rule.source);
  return true;
});

const configPath = new URL('../vercel.json', import.meta.url);
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const managedSources = new Set(redirects.map((rule) => rule.source));
config.redirects = [...redirects, ...config.redirects.filter((rule) => !managedSources.has(rule.source))];
fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
console.log(
  `[redirects] synchronized ${explicit.length} canonical legacy redirects + ${redirects.length - explicit.length} bare twins`,
);