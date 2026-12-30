import { LEGACY_URL_RULES } from './legacy-url-rules';

/**
 * Blog slugs that 301-redirect, derived from LEGACY_URL_RULES.
 *
 * Four consumers have to agree on this list: the sitemap generator, the sitemap
 * audit, the RSS feed and the build-time prerenderer. They drifted apart once
 * already — the legacy slugs were dropped from the sitemap but the prerenderer
 * still rendered them (each one is a `<Navigate>`, which is a no-op in
 * StaticRouter) and so wrote five empty, title-less HTML files into `dist/`.
 *
 * That drift is why this is now *derived* rather than a hand-maintained copy:
 * src/seo/legacy-url-rules.ts is the single source of truth for both the
 * redirect destination and the `/en/` -> bare-twin emission that
 * scripts/sync-legacy-redirects.mjs writes into vercel.json. The client-side
 * `<Navigate>` routes in src/App.tsx are generated from the same array.
 */
export const LEGACY_REDIRECTED_BLOG_SLUGS: ReadonlySet<string> = new Set(
  LEGACY_URL_RULES.filter((rule) => rule.status === 301 && Boolean(rule.destination))
    // Both forms are in the rules: `/en/blog/<slug>` (the canonical path) and the
    // bare `/blog/<slug>` twin. Only flat, non-parameterised sources name a slug.
    .flatMap((rule) => {
      const match = rule.source.match(/^(?:\/en)?\/blog\/([^/:*]+)$/);
      return match ? [match[1]] : [];
    }),
);

/** A retired blog slug and where the client router should send it. */
export type LegacyBlogRedirect = { slug: string; to: string };

/**
 * The same redirects shaped for `<Navigate>`: `to` is relative to the `/:lang`
 * scope, so `blog/x` and `e-invoicing/y` both resolve correctly from
 * `/:lang/blog/:slug`. Deduplicated because a slug can appear twice in
 * LEGACY_URL_RULES (canonical `/en/` source plus its bare twin).
 */
export const LEGACY_BLOG_REDIRECTS: ReadonlyArray<LegacyBlogRedirect> = (() => {
  const seen = new Set<string>();
  const out: LegacyBlogRedirect[] = [];
  for (const rule of LEGACY_URL_RULES) {
    if (rule.status !== 301 || !rule.destination) continue;
    const match = rule.source.match(/^(?:\/en)?\/blog\/([^/:*]+)$/);
    if (!match || seen.has(match[1])) continue;
    seen.add(match[1]);
    out.push({ slug: match[1], to: rule.destination.replace(/^\/en\//, '') });
  }
  return out;
})();
