// Canonical Property model.
//
// This is the single source of truth for the shape of a property in the app.
// The mock data in src/data/properties.js and any future scraped JSON from the
// client's old website both flow through `normalizeProperty`, so swapping the
// data source requires changing only the import in propertyService — not the UI.
//
// When the Python scraper output arrives, map each raw record through
// `normalizeProperties(rawArray)` (or point the service's initial data at it).
// The normalizer is intentionally forgiving: it accepts alternate field names,
// string-or-number values, and comma/newline separated lists.

import { formatPrice, slugify } from '../utils/formatters.js';

const DEFAULT_STATUS = 'For Sale';

function firstDefined(source, keys, fallback = undefined) {
  for (const key of keys) {
    if (source[key] !== undefined && source[key] !== null && source[key] !== '') {
      return source[key];
    }
  }
  return fallback;
}

function toNumber(value, fallback = 0) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : fallback;
  if (typeof value === 'string') {
    // Strip currency symbols, commas, units — keep digits and a decimal point.
    const cleaned = value.replace(/[^0-9.]/g, '');
    const parsed = Number.parseFloat(cleaned);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
}

function toList(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === 'string') {
    return value
      .split(/[\n,]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function deriveCity(location = '') {
  const lower = location.toLowerCase();
  if (lower.includes('lagos')) return 'Lagos';
  if (lower.includes('port harcourt') || lower.includes('phc')) return 'Port Harcourt';
  const parts = location.split(',');
  return parts[parts.length - 1]?.trim() || '';
}

/**
 * Normalize a single raw/scraped record into the canonical property shape.
 * `index` is used only to synthesize an id/reference when the source omits one.
 */
export function normalizeProperty(raw = {}, index = 0) {
  const id = toNumber(firstDefined(raw, ['id', 'propertyId', 'ref_id']), index + 1);

  const title = String(firstDefined(raw, ['title', 'name', 'propertyName'], 'Untitled Property')).trim();
  const location = String(firstDefined(raw, ['location', 'address', 'area'], '')).trim();
  const city = String(firstDefined(raw, ['city'], deriveCity(location)));

  const priceValue = toNumber(firstDefined(raw, ['priceValue', 'price', 'amount']));
  const rawPrice = firstDefined(raw, ['price', 'priceLabel']);
  const price =
    typeof rawPrice === 'string' && /[^\d.,\s]/.test(rawPrice)
      ? rawPrice.trim()
      : priceValue
        ? formatPrice(priceValue)
        : 'Price on request';

  const bedrooms = toNumber(firstDefined(raw, ['bedrooms', 'beds', 'bedroom']));
  const bathrooms = toNumber(firstDefined(raw, ['bathrooms', 'baths', 'bathroom', 'toilets']));
  const garage = toNumber(firstDefined(raw, ['garage', 'parking', 'garages']));

  const area = String(
    firstDefined(raw, ['area', 'landSize', 'land_size', 'size', 'squareMeters'], ''),
  ).trim();

  const imageWidth = toNumber(firstDefined(raw, ['imageWidth', 'width']), null);
  const imageHeight = toNumber(firstDefined(raw, ['imageHeight', 'height']), null);

  const images = (() => {
    const list = toList(firstDefined(raw, ['images', 'gallery', 'photos'], []));
    const main = firstDefined(raw, ['image', 'thumbnail', 'coverImage']);
    const combined = [...(main ? [String(main).trim()] : []), ...list];
    return [...new Set(combined.filter(Boolean))];
  })();

  const sold = Boolean(
    firstDefined(raw, ['sold'], false) ||
      String(firstDefined(raw, ['status'], '')).toLowerCase() === 'sold' ||
      String(firstDefined(raw, ['availability'], '')).toLowerCase() === 'sold',
  );

  const status = sold ? 'Sold' : String(firstDefined(raw, ['status'], DEFAULT_STATUS));

  const coordinates = (() => {
    const coords = firstDefined(raw, ['coordinates', 'coords', 'geo']);
    if (coords && typeof coords === 'object') {
      const lat = toNumber(firstDefined(coords, ['lat', 'latitude']), null);
      const lng = toNumber(firstDefined(coords, ['lng', 'lon', 'longitude']), null);
      if (lat != null && lng != null) return { lat, lng };
    }
    return raw.coordinates ?? null;
  })();

  return {
    id,
    referenceNumber: String(
      firstDefined(raw, ['referenceNumber', 'reference', 'ref'], `GR-${String(id).padStart(3, '0')}`),
    ),
    slug: slugify(`${title}-${id}`),
    title,
    price,
    priceValue,
    location,
    city,
    type: String(firstDefined(raw, ['type', 'propertyType', 'category'], 'Property')),
    bedrooms,
    bathrooms,
    garage,
    area,
    landSize: area,
    status,
    availability: sold ? 'sold' : 'available',
    featured: Boolean(firstDefined(raw, ['featured'], false)),
    sold,
    image: firstDefined(raw, ['image', 'thumbnail'], images[0] || ''),
    images,
    imageWidth: imageWidth ?? undefined,
    imageHeight: imageHeight ?? undefined,
    description: String(firstDefined(raw, ['description', 'details', 'summary'], '')).trim(),
    amenities: toList(firstDefined(raw, ['amenities', 'features', 'facilities'], [])),
    specifications:
      raw.specifications && typeof raw.specifications === 'object' ? raw.specifications : {},
    coordinates,
    sourceUrl: String(firstDefined(raw, ['sourceUrl', 'url'], '')).trim(),
    scrapeMeta: raw.scrapeMeta && typeof raw.scrapeMeta === 'object' ? raw.scrapeMeta : null,
    createdAt: firstDefined(raw, ['createdAt', 'created_at', 'datePosted']) || null,
  };
}

/** Normalize an array of raw/scraped records. */
export function normalizeProperties(rawList = []) {
  return rawList.map((raw, index) => normalizeProperty(raw, index));
}

/** Empty property template for create/edit forms. */
export function emptyPropertyForm() {
  return {
    referenceNumber: '',
    title: '',
    price: '',
    priceValue: '',
    location: '',
    city: 'Port Harcourt',
    type: 'Duplex',
    bedrooms: 3,
    bathrooms: 3,
    garage: 1,
    area: '',
    status: 'For Sale',
    availability: 'available',
    featured: false,
    sold: false,
    image: '',
    imageUrls: '',
    images: [],
    description: '',
    amenities: '',
    specifications: {
      yearBuilt: '',
      floors: '',
      parking: '',
      furnishing: '',
      titleDocument: '',
    },
  };
}

/** @deprecated Use emptyPropertyForm() for forms. */
export function emptyProperty() {
  return normalizeProperty({}, 0);
}

export default normalizeProperty;
