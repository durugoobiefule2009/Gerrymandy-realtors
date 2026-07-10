// Property listings — generated from scraped Gerrymandy Realtors data.
// Source: Scrapper/properties/all_properties.json
// Regenerate: npm run integrate:properties
//
// Do not edit properties.seed.json by hand. Update filter metadata is derived
// automatically from the imported records below.

import seed from './properties.seed.json';

export const properties = seed.properties;

export const featuredProperties = properties.filter((p) => p.featured);

export const propertyTypes = seed.filters.propertyTypes;
export const locations = seed.filters.locations;
export const priceRanges = seed.filters.priceRanges;

export const landSizeRanges = [
  { label: 'Under 200 sqm', min: 0, max: 200 },
  { label: '200 - 400 sqm', min: 200, max: 400 },
  { label: '400 - 600 sqm', min: 400, max: 600 },
  { label: '600 sqm+', min: 600, max: Infinity },
];
