import { properties as initialProperties } from '../data/properties.js';

let propertiesStore = [...initialProperties];

function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProperties(filters = {}) {
  await delay();

  let results = [...propertiesStore];

  if (filters.keyword) {
    const kw = filters.keyword.toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(kw) ||
        p.location.toLowerCase().includes(kw) ||
        p.referenceNumber.toLowerCase().includes(kw),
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
  const property = propertiesStore.find((p) => p.id === Number(id));
  if (!property) throw new Error('Property not found');
  return property;
}

export async function getAllPropertiesAdmin() {
  await delay(400);
  return [...propertiesStore];
}

export async function createProperty(data) {
  await delay(600);
  const newId = Math.max(...propertiesStore.map((p) => p.id), 0) + 1;
  const property = {
    ...data,
    id: newId,
    referenceNumber: data.referenceNumber || `GR-NEW-${String(newId).padStart(3, '0')}`,
    images: data.images?.length ? data.images : [data.image],
  };
  propertiesStore = [property, ...propertiesStore];
  return property;
}

export async function updateProperty(id, data) {
  await delay(600);
  const index = propertiesStore.findIndex((p) => p.id === Number(id));
  if (index === -1) throw new Error('Property not found');
  propertiesStore[index] = { ...propertiesStore[index], ...data };
  return propertiesStore[index];
}

export async function deleteProperty(id) {
  await delay(500);
  const index = propertiesStore.findIndex((p) => p.id === Number(id));
  if (index === -1) throw new Error('Property not found');
  const [removed] = propertiesStore.splice(index, 1);
  return removed;
}

export async function getDashboardStats() {
  await delay(400);
  const all = propertiesStore;
  return {
    total: all.length,
    forSale: all.filter((p) => !p.sold).length,
    sold: all.filter((p) => p.sold).length,
    featured: all.filter((p) => p.featured).length,
    inquiries: 24,
    views: 1847,
  };
}
