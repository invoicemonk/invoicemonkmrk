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

/**
 * The mirror case. A rule declared only in its bare `blog/<slug>` form leaves
 * `/en/blog/<slug>` answering 200 with a client-side <Navigate>, which is a
 * soft redirect — Googlebot has to render the SPA to discover it. Emit the
 * `/en/` twin so the canonical path gets a real 301. Same exclusions as above.
 */
const enTwins = [];
for (const { source: from, destination, statusCode } of explicit) {
  if (!/^\/blog\/[^/:*]+$/.test(from)) continue;
  const canonical = `/en${from}`;
  if (canonical === destination) continue;
  if (explicitSources.has(canonical)) continue;
  enTwins.push({ source: canonical, destination, statusCode });
}

// One source can only appear once; the explicit rule always wins over a twin.
const seen = new Set();
const redirects = [...explicit, ...twins, ...enTwins].filter((rule) => {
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
  `[redirects] synchronized ${explicit.length} canonical legacy redirects + ${twins.length} bare twins + ${enTwins.length} /en/ twins`,
);