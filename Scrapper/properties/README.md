# GerryMandy Realtors — Scraped Property Data

Source: https://gerrymandyrealtors.com
Scraped: 2026-07-10 22:45:51 UTC

## Summary

- **Properties scraped:** 6
- **Images downloaded:** 77

## Missing data

**Properties with missing fields:**
- `4 Bedroom Detached Duplex with BQ for Sale – Chevron Drive, Lekki`: missing amenities
- `4 Bedroom Semi-Detached Duplex with BQ – Ikota, Lekki`: missing amenities
- `Exclusive 4 Bedroom Fully Detached Duplex on Airport Road, Port Harcourt`: missing amenities
- `FULLY SERVICED 2 & 4 BEDROOM TERRACE DUPLEX – ORCHID ROAD, LEKKI`: missing amenities

See each property's `data.json` (`missing_fields` and `failed_image_downloads` keys) for details, or re-run the scraper — some gaps may be transient network failures.

## Folder structure

```
properties/
├── README.md          <- this file
├── all_properties.json <- combined data for every property
└── <property-slug>/
    ├── data.json      <- structured data for this property
    ├── image1.jpg
    ├── image2.jpg
    └── ...
```

## JSON schema (per property, in `data.json` and `all_properties.json`)

```json
{
  "url": "string \u2014 property page URL",
  "title": "string",
  "price": "string, e.g. '\u20a6220,000,000'",
  "location": "string",
  "bedrooms": "string (numeric)",
  "bathrooms": "string (numeric)",
  "description": "string",
  "amenities": [
    "string",
    "..."
  ],
  "images": [
    "local filename, e.g. image1.jpg",
    "..."
  ],
  "image_source_urls": [
    "original URL the image was downloaded from",
    "..."
  ],
  "missing_fields": [
    "names of fields that came back empty for this property"
  ],
  "failed_image_downloads": [
    "source URLs of images that failed to download"
  ]
}
```
