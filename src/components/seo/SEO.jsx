import { useLocation } from 'react-router-dom';
import { SITE, canonicalUrl } from '../../constants/site.js';

/**
 * Reusable SEO / document-metadata component.
 *
 * Implemented on React 19's native metadata hoisting: <title>, <meta> and
 * <link> elements rendered anywhere in the tree are automatically moved into
 * <head> and de-duplicated. This gives the same result as react-helmet-async
 * with zero dependencies. The prop API is intentionally Helmet-compatible, so
 * swapping to <Helmet> later is a mechanical change.
 *
 * Every page renders one <SEO /> with its own title/description/keywords.
 * The last-rendered value wins, so page-level tags override the site defaults
 * declared once in App.
 */
function SEO({
  title,
  description = SITE.description,
  keywords,
  image = SITE.ogImage,
  path,
  type = 'website',
  robots = 'index, follow',
  jsonLd,
  children,
}) {
  const location = useLocation();
  const resolvedPath = path ?? location.pathname;
  const canonical = canonicalUrl(resolvedPath);

  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | Luxury Real Estate`;
  const keywordList = Array.isArray(keywords)
    ? keywords
    : keywords
      ? [keywords]
      : SITE.keywords;

  const jsonLdBlocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywordList.join(', ')} />
      <meta name="author" content={SITE.author} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content={SITE.locale} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={SITE.twitter} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured data */}
      {jsonLdBlocks.map((block, index) => (
        <script
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}

      {children}
    </>
  );
}

export default SEO;
