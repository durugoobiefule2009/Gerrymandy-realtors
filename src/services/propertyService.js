import { properties as initialProperties } from '../data/properties.js';
import { normalizeProperties } from '../models/property.js';
import { readStorage, writeStorage } from '../utils/storage.js';

const PROPERTIES_KEY = 'gr_properties';

// All data — mock today, scraped JSON tomorrow — flows through the canonical
// property model. To import real listings, replace `initialProperties` above
// with the scraped array; no other change is required.
const seedProperties = normalizeProperties(initialProperties);

function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getStore() {
  return readStorage(PROPERTIES_KEY, seedProperties);
}

function setStore(value) {
  return writeStorage(PROPERTIES_KEY, value);
}

function normalizeAmenities(amenities) {
  if (Array.isArray(amenities)) return amenities.map((item) => String(item).trim()).filter(Boolean);
  if (typeof amenities === 'string') {
    return amenities
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeImages(data, existingProperty) {
  const uploadedImages = Array.isArray(data.images) ? data.images.filter(Boolean) : null;
  const urlImages =
    typeof data.imageUrls === 'string'
      ? data.imageUrls
          .split('\n')
          .map((item) => item.trim())
          .filter(Boolean)
      : [];
  const mainImage = data.image ? [data.image] : [];
  const images =
    uploadedImages !== null
      ? [...new Set([...mainImage, ...uploadedImages, ...urlImages])]
      : [...new Set([...mainImage, ...(existingProperty.images || []), ...urlImages])];

  return images.filter(Boolean);
}

function normalizeSpecifications(specifications = {}) {
  return Object.entries(specifications).reduce((acc, [key, value]) => {
    if (value === '' || value == null) return acc;
    acc[key] = ['yearBuilt', 'floors', 'parking'].includes(key) ? Number(value) || value : value;
    return acc;
  }, {});
}

function buildPropertyPayload(data, existingProperty = {}) {
  const bedrooms = Number(data.bedrooms ?? existingProperty.bedrooms) || 0;
  const bathrooms = Number(data.bathrooms ?? existingProperty.bathrooms) || 0;
  const garage = Number(data.garage ?? existingProperty.garage) || 0;
  const priceValue = Number(data.priceValue ?? existingProperty.priceValue) || 0;
  const sold =
    data.sold !== undefined ? Boolean(data.sold) : data.status === 'Sold' || Boolean(existingProperty.sold);
  const featured = data.featured !== undefined ? Boolean(data.featured) : Boolean(existingProperty.featured);
  const images = normalizeImages(data, existingProperty);
  const previousStatus = existingProperty.sold || existingProperty.status === 'Sold' ? 'For Sale' : existingProperty.status;
  const status = sold ? 'Sold' : data.status && data.status !== 'Sold' ? data.status : previousStatus || 'For Sale';

  return {
    ...existingProperty,
    ...data,
    bedrooms,
    bathrooms,
    garage,
    priceValue,
    featured,
    sold,
    status,
    availability: sold ? 'sold' : 'available',
    image: data.image || images[0] || existingProperty.image || '',
    images,
    amenities: normalizeAmenities(data.amenities ?? existingProperty.amenities),
    specifications: {
      ...normalizeSpecifications(existingProperty.specifications || {}),
      ...normalizeSpecifications(data.specifications || {}),
    },
  };
}

export async function getProperties(filters = {}) {
  await delay();

  let results = [...getStore()];

  if (filters.keyword) {
    const kw = filters.keyword.toLowerCase();
    results = results.filter(
      (p) =>
        String(p.title || '').toLowerCase().includes(kw) ||
        String(p.location || '').toLowerCase().includes(kw) ||
        String(p.referenceNumber || '').toLowerCase().includes(kw),
    );
  }

  if (filters.location) {
    results = results.filter(
      (p) => p.city === filters.location || p.location.includes(filters.location),
    );
  }

  if (filters.type) {
    results = results.filter((p) => p.type === filters.type);
  }

  if (filters.bedrooms) {
    const min = Number(filters.bedrooms);
    results = results.filter((p) => p.bedrooms >= min);
  }

  if (filters.bathrooms) {
    const min = Number(filters.bathrooms);
    results = results.filter((p) => p.bathrooms >= min);
  }

  if (filters.areaMin != null || filters.areaMax != null) {
    results = results.filter((p) => {
      const size = Number(String(p.area || '').replace(/[^0-9.]/g, '')) || 0;
      if (filters.areaMin != null && size < filters.areaMin) return false;
      if (filters.areaMax != null && size > filters.areaMax) return false;
      return true;
    });
  }

  if (filters.availability) {
    results = results.filter((p) => p.availability === filters.availability);
  }

  if (filters.priceMin != null || filters.priceMax != null) {
    results = results.filter((p) => {
      if (filters.priceMin != null && p.priceValue < filters.priceMin) return false;
      if (filters.priceMax != null && p.priceValue > filters.priceMax) return false;
      return true;
    });
  }

  if (filters.featured) {
    results = results.filter((p) => p.featured);
  }

  // Sorting — Task 7: Newest / Lowest price / Highest price / Featured.
  switch (filters.sort) {
    case 'price-asc':
      results.sort((a, b) => a.priceValue - b.priceValue);
      break;
    case 'price-desc':
      results.sort((a, b) => b.priceValue - a.priceValue);
      break;
    case 'featured':
      results.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
    case 'newest':
    default:
      results.sort((a, b) => {
        const aDate = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const bDate = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        if (bDate !== aDate) return bDate - aDate;
        return b.id - a.id;
      });
      break;
  }

  const page = filters.page || 1;
  const limit = filters.limit || 9;
  const start = (page - 1) * limit;
  const paginated = results.slice(start, start + limit);

  return {
    data: paginated,
    total: results.length,
    page,
    totalPages: Math.ceil(results.length / limit) || 1,
  };
}

export async function getPropertyById(id) {
  await delay(400);
  const property = getStore().find((p) => p.id === Number(id));
  if (!property) throw new Error('Property not found');
  return property;
}

export async function getAllPropertiesAdmin() {
  await delay(400);
  return [...getStore()];
}

export async function createProperty(data) {
  await delay(600);
  const propertiesStore = getStore();
  const newId = Math.max(...propertiesStore.map((p) => p.id), 0) + 1;
  const property = buildPropertyPayload(
    {
      ...data,
      id: newId,
      referenceNumber: data.referenceNumber || `GR-NEW-${String(newId).padStart(3, '0')}`,
      createdAt: new Date().toISOString(),
    },
    {},
  );
  setStore([property, ...propertiesStore]);
  return property;
}

export async function updateProperty(id, data) {
  await delay(600);
  const propertiesStore = getStore();
  const index = propertiesStore.findIndex((p) => p.id === Number(id));
  if (index === -1) throw new Error('Property not found');
  propertiesStore[index] = buildPropertyPayload({ ...data, updatedAt: new Date().toISOString() }, propertiesStore[index]);
  setStore(propertiesStore);
  return propertiesStore[index];
}

export async function deleteProperty(id) {
  await delay(500);
  const propertiesStore = getStore();
  const index = propertiesStore.findIndex((p) => p.id === Number(id));
  if (index === -1) throw new Error('Property not found');
  const [removed] = propertiesStore.splice(index, 1);
  setStore(propertiesStore);
  return removed;
}

export async function toggleFeatured(id) {
  const property = await getPropertyById(id);
  return updateProperty(id, { featured: !property.featured });
}

export async function toggleSold(id) {
  const property = await getPropertyById(id);
  return updateProperty(id, { sold: !property.sold });
}

export async function getDashboardStats() {
  await delay(400);
  const all = getStore();
  return {
    total: all.length,
    forSale: all.filter((p) => !p.sold).length,
    sold: all.filter((p) => p.sold).length,
    featured: all.filter((p) => p.featured).length,
  };
}
