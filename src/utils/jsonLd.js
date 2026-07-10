// schema.org structured-data builders. Each returns a plain object ready to be
// JSON-stringified into a <script type="application/ld+json"> by <SEO />.

import { SITE, SITE_URL, canonicalUrl } from '../constants/site.js';
import { absoluteAssetUrl } from './images.js';
import { companyInfo } from '../data/company.js';

const SAME_AS = Object.values(companyInfo.social || {}).filter(Boolean);

const POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: companyInfo.address,
  addressLocality: 'Port Harcourt',
  addressRegion: 'Rivers',
  addressCountry: 'NG',
};

const CONTACT_POINT = {
  '@type': 'ContactPoint',
  telephone: companyInfo.phone,
  contactType: 'sales',
  email: companyInfo.email,
  areaServed: ['Port Harcourt', 'Lagos', 'NG'],
  availableLanguage: ['en'],
};

/** Organization — the base identity of the company. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: `${SITE_URL}/`,
    logo: SITE.logo,
    image: SITE.ogImage,
    description: companyInfo.description,
    email: companyInfo.email,
    telephone: companyInfo.phone,
    address: POSTAL_ADDRESS,
    contactPoint: CONTACT_POINT,
    sameAs: SAME_AS,
  };
}

/** RealEstateAgent + LocalBusiness — richer entity for local/maps SEO. */
export function realEstateAgentSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['RealEstateAgent', 'LocalBusiness'],
    '@id': `${SITE_URL}/#business`,
    name: SITE.legalName,
    url: `${SITE_URL}/`,
    logo: SITE.logo,
    image: SITE.ogImage,
    description: companyInfo.description,
    priceRange: '₦₦₦',
    telephone: companyInfo.phone,
    email: companyInfo.email,
    address: POSTAL_ADDRESS,
    contactPoint: CONTACT_POINT,
    areaServed: ['Port Harcourt', 'Lagos'],
    openingHours: 'Mo-Sa 09:00-18:00',
    sameAs: SAME_AS,
  };
}

/** WebSite — enables sitelinks search box and site identity. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE.name,
    description: SITE.description,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-NG',
  };
}

/**
 * BreadcrumbList. `crumbs` is an array of { name, path }.
 */
export function breadcrumbSchema(crumbs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  };
}

/** A single property as a schema.org listing (Residence + Offer). */
export function propertySchema(property) {
  if (!property) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Residence',
    name: property.title,
    description: property.description,
    url: canonicalUrl(`/properties/${property.id}`),
    image: property.images?.length
      ? property.images.map((src) => absoluteAssetUrl(src))
      : property.image
        ? absoluteAssetUrl(property.image)
        : undefined,
    numberOfRooms: property.bedrooms || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.location,
      addressLocality: property.city,
      addressCountry: 'NG',
    },
    ...(property.priceValue
      ? {
          offers: {
            '@type': 'Offer',
            price: property.priceValue,
            priceCurrency: 'NGN',
            availability: property.sold
              ? 'https://schema.org/SoldOut'
              : 'https://schema.org/InStock',
          },
        }
      : {}),
  };
}

/** ItemList of property listings for the Properties index page. */
export function propertyListSchema(properties = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: properties.map((property, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: canonicalUrl(`/properties/${property.id}`),
      name: property.title,
    })),
  };
}
