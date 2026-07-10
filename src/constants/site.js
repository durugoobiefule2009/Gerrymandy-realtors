// Canonical, production-facing site metadata used by SEO tags, JSON-LD,
// sitemap and social cards. The app deploys under a HashRouter on GitHub
// Pages, but search engines should always be pointed at the real brand
// domain, so canonical/OG URLs are built from SITE_URL below.

export const SITE_URL = 'https://gerrymandyrealtors.com';

export const SITE = {
  name: 'Gerrymandy Realtors',
  legalName: 'Gerrymandy Realtors Ltd',
  url: SITE_URL,
  // Default social/preview image (see public/og-image.svg).
  ogImage: `${SITE_URL}/og-image.svg`,
  logo: `${SITE_URL}/favicon.svg`,
  themeColor: '#081018',
  locale: 'en_NG',
  twitter: '@gerrymandy',
  author: 'Gerrymandy Realtors Ltd',
  description:
    'Gerrymandy Realtors connects discerning buyers with verified luxury properties across Port Harcourt and Lagos.',
  keywords: [
    'luxury real estate Nigeria',
    'properties Port Harcourt',
    'properties Lagos',
    'buy house Nigeria',
    'Gerrymandy Realtors',
    'real estate agent Port Harcourt',
    'verified properties Nigeria',
  ],
};

/**
 * Build an absolute canonical URL for a given route path.
 * Uses the hash form so the link resolves on the deployed HashRouter site
 * while remaining an absolute, crawlable URL on the brand domain.
 */
export function canonicalUrl(path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}/#${clean}`;
}
