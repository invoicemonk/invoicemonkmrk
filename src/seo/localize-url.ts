export const SITE_URL = 'https://invoicemonk.com';

// Language segments that mean a path is already prefixed.
const LANG_SEGMENTS = new Set(['en', 'de', 'fr', 'pt', 'es']);

/**
 * Build an absolute url with the language prefix, without ever double-prefixing
 * a path that already carries one.
 *
 * Structured-data callers pass both shapes — bare paths (/pricing) and
 * pre-prefixed ones (/en/guides). Unconditionally prefixing put a doubled
 * language segment in the JSON-LD on every guide page and in the `about`
 * entities of comparison posts, so breadcrumb and entity rich results pointed
 * at URLs that do not exist.
 */
export function localizedUrl(
  path: string,
  prefix: string,
  base: string = SITE_URL,
): string {
  if (/^https?:\/\//i.test(path)) return path;
  const withSlash = path.startsWith('/') ? path : `/${path}`;
  const firstSegment = withSlash.split('/')[1] ?? '';
  return LANG_SEGMENTS.has(firstSegment)
    ? `${base}${withSlash}`
    : `${base}/${prefix}${withSlash}`;
}
