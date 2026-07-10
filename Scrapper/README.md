# GerryMandy Realtors Scraper

Scrapes every property listing from https://gerrymandyrealtors.com, downloads
images, and saves structured data as JSON.

## Setup

```bash
pip install -r requirements.txt
```

## Run

```bash
python scrape_properties.py
```

Optional flags:

```bash
python scrape_properties.py --base-url https://gerrymandyrealtors.com --out properties --delay 1.0
```

- `--out` — output folder (default: `properties/`)
- `--delay` — seconds between requests, be polite to their server (default: `1.0`)

## Output

```
properties/
    README.md              <- auto-generated summary of this scrape run
    all_properties.json    <- combined data for every property
    4-bedroom-semi-detached-duplex-with-bq-ikota-lekki/
        image1.jpg
        image2.jpg
        data.json
    luxury-smart-duplexes-for-sale-in-bera-estate-lekki/
        image1.jpg
        ...
        data.json
```

### Auto-generated `README.md`

After each run, the script writes a `README.md` into the output folder
covering:

- Total number of properties scraped
- Total images downloaded (and how many failed, if any)
- Which properties are missing fields or have zero images
- The JSON schema used in `data.json` / `all_properties.json`

This makes the output folder self-explanatory for anyone opening it later
without needing to read the scraper source.

Each `data.json` looks like:

```json
{
  "url": "https://gerrymandyrealtors.com/property/.../",
  "title": "4 Bedroom Semi-Detached Duplex with BQ, Ikota, Lekki",
  "price": "₦220,000,000",
  "location": "Ikota, Lekki",
  "bedrooms": "4",
  "bathrooms": "5",
  "description": "...",
  "amenities": ["24/7 security", "Fitted kitchen", "..."],
  "images": ["image1.jpg", "image2.jpg"],
  "image_source_urls": ["https://.../image1.jpg", "..."],
  "missing_fields": [],
  "failed_image_downloads": []
}
```

`missing_fields` lists any of the core fields that came back empty for that
property (useful for spotting a page whose markup didn't match the
selectors). `failed_image_downloads` lists source URLs that errored out
during download, so you can retry them individually if needed.

## How it works

1. **Discovery** — crawls likely archive URLs (`/property/`, `/properties/`,
   homepage) and paginates through them, collecting every link matching the
   `/property/<slug>/` pattern.
2. **Per-property scrape** — for each URL, pulls title, price, location,
   bedrooms/bathrooms, description, amenities, and gallery image URLs, using
   several CSS selector fallbacks since WordPress real-estate themes vary.
3. **Image download** — saves each image into a folder named after the
   property's URL slug, and tries to upgrade thumbnail URLs (e.g.
   `-592x444.jpg`) to full-resolution originals by stripping the size suffix.
4. **JSON output** — writes `data.json` per property plus a combined
   `all_properties.json`.

## Troubleshooting / things to check on first run

I wrote this from a sandboxed environment without live network access to the
site, so I could not execute and verify it end-to-end. The selectors are
based on inspecting fetched page content and common WordPress real-estate
theme markup (RealHomes-style), with multiple fallbacks — but if a field
comes back empty for you:

- **No property URLs found**: open the site's `/property/` page in a browser,
  view source, and check what pagination links / property link pattern look
  like. Adjust `discover_property_urls()` accordingly.
- **Empty price/location/beds/baths**: right-click → Inspect on those
  elements on a real property page, find the actual class names, and add them
  to the relevant `extract_*()` function's selector list.
- **Images missing or only thumbnails**: check the gallery HTML — some themes
  lazy-load full images via `data-src` or store the full-res URL in a
  different `<a href>` wrapping the thumbnail `<img>`. You may need to grab
  `a.gallery-item[href]` instead of `img[src]` in `extract_images()`.
- **Getting blocked / 403s**: add delays (`--delay 2`), or the site may need
  a real browser (e.g. via `playwright`) if it's JS-rendered — though based
  on what I fetched, this site appears to be standard server-rendered HTML.

Run with:

```bash
python scrape_properties.py --delay 1.5
```

and inspect the printed `[archive]` and `[property]` log lines — they'll tell
you exactly which pages were visited and whether links were found.
