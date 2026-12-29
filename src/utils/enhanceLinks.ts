/**
 * Link enhancement utility for blog content
 * Post-processes HTML to add proper attributes to links
 */

// Internal domain patterns
const INTERNAL_DOMAINS = [
  'invoicemonk.com',
  'www.invoicemonk.com',
  'localhost',
];

// Note: /free-invoice-generator is intentionally excluded — blog conversion CTAs
// must point to signup, not the free generator. Product pages can still receive
// in-content tracking when they're cited as educational anchor text.
const TRACKED_PRODUCT_PATHS = new Set(['/en/payments', '/en/invoicing']);

// Language prefixes already present in a path (mirrors LocalizedLink).
const LANG_SEGMENTS = new Set(['en', 'de', 'fr', 'pt', 'es']);

/**
 * In-content links are authored as bare paths (/blog/x, /glossary?term=y).
 * Those 301-redirect to their /en/ equivalent, so every internal link in
 * article body copy was paying a redirect hop instead of passing link equity
 * straight to the canonical URL. Prefix them once here rather than editing
 * hundreds of content strings by hand.
 *
 * Leaves alone: hashes, mailto:/tel:, absolute and protocol-relative URLs, and
 * paths that already carry a language segment.
 */
function localizeInternalHref(href: string, lang: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const firstSegment = href.split(/[/?#]/)[1] ?? '';
  if (!firstSegment || LANG_SEGMENTS.has(firstSegment)) return href;
  return `/${lang}${href}`;
}

function addOrganicBlogUtm(href: string): string {
  if (!href) return href;

  const isAbsolute = /^https?:\/\//i.test(href);
  const path = isAbsolute ? new URL(href).pathname : href.split('?')[0];
  const normalizedPath = path.startsWith('/en/') ? path : `/en${path.startsWith('/') ? path : `/${path}`}`;

  if (!TRACKED_PRODUCT_PATHS.has(normalizedPath)) return href;
  if (/utm_source=/.test(href)) return href;

  const separator = href.includes('?') ? '&' : '?';
  return `${href}${separator}utm_source=organic_blog&utm_medium=in_content&utm_campaign=blog_to_product`;
}

// Check if a URL is internal
function isInternalLink(href: string): boolean {
  if (!href) return false;

  // Never reinterpret non-navigation schemes or malformed HTML as local URLs.
  if (/^(?:mailto:|tel:|javascript:|data:)/i.test(href) || /<|>|\s/.test(href)) {
    return false;
  }
  
  // Relative links are internal
  if (href.startsWith('/') || href.startsWith('#')) {
    return true;
  }
  
  try {
    const url = new URL(href);
    return INTERNAL_DOMAINS.some(domain => url.hostname.includes(domain));
  } catch {
    // If URL parsing fails, treat as internal (likely relative)
    return true;
  }
}

// Determine link type based on URL path
function getLinkType(href: string): 'product' | 'article' | 'guide' | 'external' {
  if (!href || isExternalLink(href)) return 'external';
  
  const path = href.startsWith('http') ? new URL(href).pathname : href;
  
  // Product pages
  if (['/invoicing', '/payments', '/expenses', '/accounting', '/estimates', '/receipts'].some(p => path.startsWith(p))) {
    return 'product';
  }
  
  // Guide pages
  if (path.includes('/guides/') || path.includes('complete-guide') || path.includes('ultimate-guide')) {
    return 'guide';
  }
  
  // Blog articles
  if (path.startsWith('/blog/')) {
    return 'article';
  }
  
  return 'article';
}

function isExternalLink(href: string): boolean {
  return !isInternalLink(href);
}

/**
 * Enhance internal and external links in HTML content
 * - Adds rel="noopener noreferrer" and target="_blank" to external links
 * - Adds semantic classes to internal links based on link type
 * - Preserves existing attributes
 */
export function enhanceInternalLinks(html: string, langPrefix: string = 'en'): string {
  if (!html) return html;

  const normalizedLang = langPrefix.replace(/^\/+|\/+$/g, '') || 'en';

  // Historical content used both /__LANG__/x and __LANG__/x. Normalize either
  // shape without creating double slashes or accidentally touching protocols.
  html = html
    .replace(/\/__LANG__\//g, `/${normalizedLang}/`)
    .replace(/(?<![\w/])__LANG__\//g, `/${normalizedLang}/`);
  
  // Regular expression to match anchor tags
  const anchorRegex = /<a\s+([^>]*?)href=["']([^"']+)["']([^>]*)>(.*?)<\/a>/gi;

  // Phase 5: per-article first-occurrence cap. The same href + identical
  // visible anchor text after the first occurrence is unlinked so internal
  // link weight is concentrated on the first mention. Distinct anchor text
  // pointing at the same URL still ships (treated as a different term).
  const seenTerms = new Set<string>();

  return html.replace(anchorRegex, (match, beforeHref, href, afterHref, content) => {
    // A truncated/nested anchor must never be serialized back into an href.
    if (!href || /<|>|\s/.test(href) || /^\/?[a-z]{2}https?:/i.test(href)) {
      return content;
    }
    const visibleText = String(content).replace(/<[^>]*>/g, '').trim().toLowerCase();
    const isInternal = isInternalLink(href);
    if (isInternal && visibleText) {
      // Normalise href: strip query + fragment + leading lang prefix so the
      // cap matches the same destination across UTM variants.
      const hrefPath = href.split('?')[0].split('#')[0].replace(/^\/[a-z]{2}(-[a-z]{2})?\//, '/');
      const key = `${hrefPath}|${visibleText}`;
      if (seenTerms.has(key)) {
        // Strip the anchor; keep the original visible text in place.
        return content;
      }
      seenTerms.add(key);
    }

    const trackedHref = addOrganicBlogUtm(localizeInternalHref(href, normalizedLang));
    const isExternal = isExternalLink(href);
    const linkType = getLinkType(href);
    
    // Parse existing attributes
    const existingAttrs = `${beforeHref} ${afterHref}`.trim();
    
    // Check if rel and target already exist
    const hasRel = /rel\s*=/i.test(existingAttrs);
    const hasTarget = /target\s*=/i.test(existingAttrs);
    const hasClass = /class\s*=/i.test(existingAttrs);
    
    let newAttrs = existingAttrs;
    
    if (isExternal) {
      // Add rel="noopener noreferrer" for external links
      if (!hasRel) {
        newAttrs += ' rel="noopener noreferrer"';
      }
      // Add target="_blank" for external links
      if (!hasTarget) {
        newAttrs += ' target="_blank"';
      }
      // Add external link class
      if (!hasClass) {
        newAttrs += ' class="external-link"';
      }
    } else {
      // Add semantic classes for internal links based on type
      const typeClass = `internal-link internal-link--${linkType}`;
      if (!hasClass) {
        newAttrs += ` class="${typeClass}"`;
      }
    }
    
    return `<a href="${trackedHref}" ${newAttrs.trim()}>${content}</a>`;
  });
}

/**
 * Extract all links from HTML content for analysis
 */
export function extractLinks(html: string): Array<{
  href: string;
  text: string;
  isExternal: boolean;
  type: 'product' | 'article' | 'guide' | 'external';
}> {
  if (!html) return [];
  
  const links: Array<{
    href: string;
    text: string;
    isExternal: boolean;
    type: 'product' | 'article' | 'guide' | 'external';
  }> = [];
  
  const anchorRegex = /<a\s+[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gi;
  
  let match;
  while ((match = anchorRegex.exec(html)) !== null) {
    const href = match[1];
    const text = match[2].replace(/<[^>]*>/g, '').trim(); // Strip nested HTML
    
    links.push({
      href,
      text,
      isExternal: isExternalLink(href),
      type: getLinkType(href),
    });
  }
  
  return links;
}

/**
 * Add link classes to CSS (to be included in index.css or a component)
 * This provides the styling for enhanced links
 */
export const linkStyles = `
  .internal-link {
    color: hsl(var(--primary));
    text-decoration: underline;
    text-decoration-color: hsl(var(--primary) / 0.3);
    transition: text-decoration-color 0.2s;
  }
  
  .internal-link:hover {
    text-decoration-color: hsl(var(--primary));
  }
  
  .internal-link--product {
    font-weight: 500;
  }
  
  .internal-link--guide {
    text-underline-offset: 2px;
  }
  
  .internal-link--article {
    /* Default article styling */
  }
  
  .external-link {
    color: hsl(var(--muted-foreground));
    text-decoration: none;
  }
  
  .external-link:hover {
    color: hsl(var(--foreground));
    text-decoration: underline;
  }
  
  .external-link::after {
    content: " ↗";
    font-size: 0.75em;
    opacity: 0.7;
  }
`;

export default enhanceInternalLinks;
