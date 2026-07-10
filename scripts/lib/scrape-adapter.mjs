/**
 * Transforms raw scraper output into the app's canonical property shape.
 * Used by scripts/integrate-properties.mjs at build time.
 */

const BEDROOM_RE = /(\d+)\s*(?:&\s*(\d+)\s*)?-?\s*bedroom/i;
const PRICE_RE = /(?:₦|N)\s*([\d,]+(?:\.\d+)?)/i;
const AREA_RE = /(\d[\d,]*)\s*sqm/i;
const TITLE_DOC_RE = /(C of O|Governor'?s Consent|Building Approval|Deed of Assignment)/gi;

export function slugFromUrl(url = '') {
  const match = String(url).match(/\/property\/([^/]+)\/?/);
  return match ? match[1] : '';
}

export function parsePrice(raw = '') {
  const text = String(raw);
  const matches = [...text.matchAll(/(?:₦|N)\s*([\d,]+(?:\.\d+)?)/gi)];
  if (!matches.length) return { price: 'Price on request', priceValue: 0 };

  const values = matches
    .map((m) => Number.parseInt(m[1].replace(/,/g, ''), 10))
    .filter((n) => Number.isFinite(n) && n > 0);

  const priceValue = values.length ? Math.max(...values) : 0;
  const price = priceValue
    ? new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(priceValue)
    : 'Price on request';

  return { price, priceValue };
}

export function parseBedrooms(title = '', raw = '', description = '') {
  const sources = [title, description, raw];
  for (const source of sources) {
    const fromTitle = String(source).match(BEDROOM_RE);
    if (fromTitle) {
      const nums = [fromTitle[1], fromTitle[2]].filter(Boolean).map(Number);
      return Math.max(...nums);
    }
  }
  const numeric = Number.parseInt(String(raw).replace(/\D/g, ''), 10);
  return Number.isFinite(numeric) && numeric > 0 && numeric < 20 ? numeric : 0;
}

export function parseBathrooms(bedrooms, description = '') {
  const match = String(description).match(/(\d+)\s*bath/i);
  if (match) return Number.parseInt(match[1], 10);
  if (bedrooms > 0) return Math.max(bedrooms, Math.ceil(bedrooms * 0.75));
  return 0;
}

export function parseLocation(raw = '') {
  const text = String(raw).replace(/\s+/g, ' ').trim();
  const addressMatch = text.match(/Address Address\s+(.+?)(?:\s+City|\s+State|\s+State\/county|$)/i);
  if (addressMatch) return addressMatch[1].trim();

  const areaMatch = text.match(/Area\s+([^/]+?)(?:\s+Country|$)/i);
  if (areaMatch) return areaMatch[1].trim();

  return text.replace(/^Address Address\s*/i, '').slice(0, 80) || 'Nigeria';
}

export function parseCity(location = '', description = '') {
  const combined = `${location} ${description}`.toLowerCase();
  if (combined.includes('port harcourt') || combined.includes('rivers')) return 'Port Harcourt';
  if (combined.includes('lagos') || combined.includes('lekki') || combined.includes('ikeja')) return 'Lagos';
  return 'Lagos';
}

export function parsePropertyType(title = '', description = '') {
  const text = `${title} ${description}`.toLowerCase();
  if (text.includes('terrace')) return 'Terrace';
  if (text.includes('semi-detached')) return 'Duplex';
  if (text.includes('detached duplex') || text.includes('duplex')) return 'Duplex';
  if (text.includes('mansion')) return 'Mansion';
  if (text.includes('penthouse')) return 'Penthouse';
  if (text.includes('apartment') || text.includes('flat')) return 'Apartment';
  if (text.includes('villa')) return 'Villa';
  if (text.includes('land')) return 'Land';
  return 'Duplex';
}

export function parseArea(description = '') {
  const match = String(description).match(AREA_RE);
  return match ? `${match[1].replace(/,/g, '')} sqm` : '';
}

export function parseAmenities(rawAmenities = [], description = '') {
  if (Array.isArray(rawAmenities) && rawAmenities.length) {
    return rawAmenities.map((item) => String(item).trim()).filter(Boolean);
  }

  const bullets = [];
  const lines = String(description).split(/[•\n]/);
  for (const line of lines) {
    const cleaned = line.replace(/^\s*[-*]\s*/, '').trim();
    if (cleaned.length > 3 && cleaned.length < 80 && !/^(OVERVIEW|LOCATION|BOOK|SEO|WHO|PAYMENT)/i.test(cleaned)) {
      if (/security|pool|gym|kitchen|parking|road|power|water|fence|cctv|bq|lounge|estate/i.test(cleaned)) {
        bullets.push(cleaned.replace(/\s{2,}/g, ' '));
      }
    }
  }
  return [...new Set(bullets)].slice(0, 12);
}

export function cleanDescription(raw = '') {
  let text = String(raw)
    .replace(/^Description\s*/i, '')
    .replace(/\*{2,}/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  const cutPatterns = [
    /SEO BOOST:.*/i,
    /BOOK AN INSPECTION.*/i,
    /Call or WhatsApp.*/i,
    /Gerrymandy Realtors Ltd.*/i,
    /\+\d{10,}.*/i,
  ];
  for (const pattern of cutPatterns) {
    text = text.replace(pattern, '').trim();
  }

  return text.slice(0, 2000);
}

export function parseSpecifications(description = '') {
  const docs = [...String(description).matchAll(TITLE_DOC_RE)].map((m) => m[1]);
  const unique = [...new Set(docs)];
  return {
    titleDocument: unique.join(' + ') || '',
    furnishing: /fully furnished/i.test(description)
      ? 'Fully Furnished'
      : /semi[- ]furnished/i.test(description)
        ? 'Semi-Furnished'
        : /move-in ready/i.test(description)
          ? 'Move-in Ready'
          : '',
  };
}

export function adaptScrapedProperty(raw, index, imagePaths = []) {
  const slug = slugFromUrl(raw.url);
  const title = String(raw.title || 'Property Listing').trim();
  const location = parseLocation(raw.location);
  const city = parseCity(location, raw.description);
  const bedrooms = parseBedrooms(title, raw.bedrooms, raw.description);
  const bathrooms = parseBathrooms(bedrooms, raw.description);
  const { price, priceValue } = parsePrice(raw.price || raw.description);
  const type = parsePropertyType(title, raw.description);
  const description = cleanDescription(raw.description);
  const amenities = parseAmenities(raw.amenities, raw.description);
  const area = parseArea(raw.description);
  const specifications = parseSpecifications(raw.description);
  const id = index + 1;
  const prefix = city === 'Port Harcourt' ? 'PH' : 'LG';

  const images = imagePaths.length ? imagePaths : [];
  const image = images[0] || '';

  return {
    id,
    slug,
    sourceUrl: raw.url || '',
    referenceNumber: `GR-${prefix}-${String(id).padStart(3, '0')}`,
    title,
    price,
    priceValue,
    location,
    city,
    type,
    bedrooms,
    bathrooms,
    garage: bedrooms >= 4 ? 2 : 1,
    area,
    status: 'For Sale',
    availability: 'available',
    featured: index < 4,
    sold: false,
    image,
    images,
    description,
    amenities,
    specifications,
    coordinates: null,
    scrapeMeta: {
      missingFields: raw.missing_fields || [],
      failedImages: raw.failed_image_downloads || [],
    },
  };
}

export function deriveFilterMetadata(properties = []) {
  const types = [...new Set(properties.map((p) => p.type).filter(Boolean))].sort();
  const cities = [...new Set(properties.map((p) => p.city).filter(Boolean))].sort();
  const areas = [...new Set(properties.map((p) => p.location).filter(Boolean))].sort();

  const prices = properties.map((p) => p.priceValue).filter((v) => v > 0);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;

  const priceRanges = [];
  if (maxPrice > 0) {
    const step = 100_000_000;
    let lower = Math.floor(minPrice / step) * step;
    while (lower < maxPrice) {
      const upper = lower + step;
      priceRanges.push({
        label:
          upper >= maxPrice
            ? `₦${formatShort(lower)}+`
            : `₦${formatShort(lower)} - ₦${formatShort(upper)}`,
        min: lower,
        max: upper >= maxPrice ? Infinity : upper,
      });
      lower = upper;
    }
  }

  return {
    propertyTypes: types.length ? types : ['Duplex', 'Terrace', 'Mansion', 'Villa'],
    locations: [...new Set([...cities, ...areas])],
    priceRanges: priceRanges.length
      ? priceRanges
      : [
          { label: 'Under ₦100M', min: 0, max: 100_000_000 },
          { label: '₦100M - ₦250M', min: 100_000_000, max: 250_000_000 },
          { label: '₦250M - ₦500M', min: 250_000_000, max: 500_000_000 },
          { label: '₦500M+', min: 500_000_000, max: Infinity },
        ],
  };
}

function formatShort(value) {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`;
  if (value >= 1_000_000) return `${Math.round(value / 1_000_000)}M`;
  return String(value);
}
