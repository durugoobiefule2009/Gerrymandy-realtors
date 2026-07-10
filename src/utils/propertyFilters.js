import { landSizeRanges, priceRanges } from '../data/properties.js';

export function buildApiFilters(filters, page, limit = 9) {
  const apiFilters = { ...filters, page, limit };
  delete apiFilters.priceRange;
  delete apiFilters.landSize;

  if (filters.priceRange) {
    const range = priceRanges.find((r) => r.label === filters.priceRange);
    if (range) {
      apiFilters.priceMin = range.min;
      apiFilters.priceMax = range.max === Infinity ? undefined : range.max;
    }
  }

  if (filters.landSize) {
    const range = landSizeRanges.find((r) => r.label === filters.landSize);
    if (range) {
      apiFilters.areaMin = range.min;
      apiFilters.areaMax = range.max === Infinity ? undefined : range.max;
    }
  }

  Object.keys(apiFilters).forEach((key) => {
    if (apiFilters[key] === '') delete apiFilters[key];
  });

  return apiFilters;
}
