#!/usr/bin/env python3
"""
GerryMandy Realtors property scraper.

What it does:
1. Crawls the site's listing/archive pages to collect every property URL.
2. Visits each property page and extracts:
   - title
   - price
   - description
   - amenities / features
   - bedrooms / bathrooms
   - location
   - image URLs
3. Downloads all images for each property.
4. Saves everything into:

     properties/
         <slug>/
             image1.jpg
             image2.jpg
             ...
             data.json

Usage:
    python scrape_properties.py
    python scrape_properties.py --base-url https://gerrymandyrealtors.com --out properties --delay 1.0

Notes:
- This is a WordPress site using what looks like a real-estate theme (RealHomes-like
  markup: .property_title, .price, .list-inline for meta, .imagegallery / .flexslider
  for photos). The selectors below try several fallbacks because WP real-estate themes
  vary a lot in markup between versions/customizations. If a field comes back empty,
  re-inspect that property page's HTML and adjust the SELECTORS section.
"""

import argparse
import json
import re
import sys
import time
from pathlib import Path
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    )
}


def slugify(text: str) -> str:
    text = text.strip().lower()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-") or "property"


def get_soup(session: requests.Session, url: str) -> BeautifulSoup | None:
    try:
        resp = session.get(url, headers=HEADERS, timeout=20)
        resp.raise_for_status()
        return BeautifulSoup(resp.text, "html.parser")
    except requests.RequestException as e:
        print(f"  [!] Failed to fetch {url}: {e}")
        return None


def discover_property_urls(session: requests.Session, base_url: str, delay: float) -> list[str]:
    """
    Crawl paginated property archive pages and collect unique property URLs.
    Falls back to scanning the homepage if no dedicated archive is found.
    """
    candidate_archives = [
        urljoin(base_url, "/property/"),
        urljoin(base_url, "/properties/"),
        urljoin(base_url, "/property-type/all/"),
        base_url,
    ]

    property_urls: set[str] = set()
    visited_archive_pages: set[str] = set()

    def scan_page_for_links(soup: BeautifulSoup, page_url: str):
        for a in soup.select("a[href]"):
            href = a.get("href", "")
            full = urljoin(page_url, href)
            # Property single pages consistently live under /property/<slug>/
            if re.search(r"/property/[^/]+/?$", urlparse(full).path):
                property_urls.add(full.split("?")[0].rstrip("/") + "/")

    for archive_url in candidate_archives:
        page_url = archive_url
        page_num = 1
        while page_url and page_url not in visited_archive_pages:
            visited_archive_pages.add(page_url)
            print(f"[archive] Scanning {page_url}")
            soup = get_soup(session, page_url)
            time.sleep(delay)
            if soup is None:
                break

            scan_page_for_links(soup, page_url)

            # Try to find a "next page" link for pagination
            next_link = soup.select_one("a.next, a.next.page-numbers, .pagination a[rel='next']")
            if next_link and next_link.get("href"):
                page_num += 1
                page_url = urljoin(page_url, next_link["href"])
            else:
                page_url = None

        if property_urls:
            # If we already found property links from this archive root, that's
            # likely the right pattern; still try the others in case some
            # properties are only linked from the homepage/featured list.
            continue

    return sorted(property_urls)


def clean_text(el) -> str:
    if el is None:
        return ""
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True)).strip()


def extract_price(soup: BeautifulSoup) -> str:
    selectors = [
        ".entry-price", ".property_title .price", ".price", ".single-property-price",
        "[class*='price']",
    ]
    for sel in selectors:
        el = soup.select_one(sel)
        if el:
            text = clean_text(el)
            if re.search(r"[₦N$]\s?[\d,]+", text) or re.search(r"\d{2,}", text):
                return text
    # Fallback: regex search whole page text for a naira amount
    match = re.search(r"₦\s?[\d,]{5,}", soup.get_text(" "))
    return match.group(0) if match else ""


def extract_title(soup: BeautifulSoup) -> str:
    for sel in ["h1.entry-title", "h1.property_title", "h1", "title"]:
        el = soup.select_one(sel)
        if el:
            t = clean_text(el)
            if t:
                return t
    return ""


def extract_location(soup: BeautifulSoup) -> str:
    for sel in [
        ".property_address", ".single-property-address", ".address",
        "[class*='address']", "[class*='location']",
    ]:
        el = soup.select_one(sel)
        if el:
            t = clean_text(el)
            if t:
                return t
    # Fallback: look for "Location:" label in body text
    match = re.search(r"Location:\s*([^\n|]+?)(?:\s*Price:|\s*Title:|$)", soup.get_text(" "))
    return match.group(1).strip() if match else ""


def extract_bed_bath(soup: BeautifulSoup) -> tuple[str, str]:
    text = soup.get_text(" ")
    beds = ""
    baths = ""

    bed_el = soup.select_one("[class*='bedroom'] .value, .property-meta .bedrooms, [class*='beds']")
    bath_el = soup.select_one("[class*='bathroom'] .value, .property-meta .bathrooms, [class*='baths']")
    if bed_el:
        beds = clean_text(bed_el)
    if bath_el:
        baths = clean_text(bath_el)

    if not beds:
        m = re.search(r"(\d+)\s*(?:Bed(?:room)?s?)\b", text, re.IGNORECASE)
        if m:
            beds = m.group(1)
    if not baths:
        m = re.search(r"(\d+)\s*(?:Bath(?:room)?s?)\b", text, re.IGNORECASE)
        if m:
            baths = m.group(1)

    return beds, baths


def extract_description(soup: BeautifulSoup) -> str:
    for sel in [
        ".property_content", ".single-property-description", ".entry-content",
        "[class*='description']",
    ]:
        el = soup.select_one(sel)
        if el:
            t = clean_text(el)
            if len(t) > 40:
                return t
    return ""


def extract_amenities(soup: BeautifulSoup) -> list[str]:
    amenities = []
    for sel in [
        ".property_features li", ".features li", ".amenities li",
        "[class*='feature'] li", "[class*='amenit'] li",
    ]:
        for li in soup.select(sel):
            t = clean_text(li)
            if t and t not in amenities:
                amenities.append(t)
    return amenities


def extract_images(soup: BeautifulSoup, page_url: str) -> list[str]:
    urls = set()

    for sel in [
        ".imagegallery img", ".flexslider img", ".property-gallery img",
        ".gallery img", "[class*='gallery'] img", ".slider img",
    ]:
        for img in soup.select(sel):
            src = img.get("data-src") or img.get("data-lazy-src") or img.get("src")
            if src:
                urls.add(urljoin(page_url, src))

    # Fallback: any wp-content/uploads image on the page (excludes obvious icons/logos)
    if not urls:
        for img in soup.select("img"):
            src = img.get("data-src") or img.get("data-lazy-src") or img.get("src")
            if src and "wp-content/uploads" in src and "logo" not in src.lower():
                urls.add(urljoin(page_url, src))

    # Try to upgrade thumbnail-sized URLs (e.g. -592x444) to full-size originals
    upgraded = set()
    for u in urls:
        upgraded.add(re.sub(r"-\d+x\d+(?=\.\w+$)", "", u))
    return sorted(upgraded)


def download_images(session: requests.Session, image_urls: list[str], out_dir: Path, delay: float) -> tuple[list[str], list[str]]:
    """Returns (saved_filenames, failed_source_urls)."""
    saved_files = []
    failed_urls = []
    for i, url in enumerate(image_urls, start=1):
        ext = Path(urlparse(url).path).suffix or ".jpg"
        filename = f"image{i}{ext}"
        dest = out_dir / filename
        try:
            resp = session.get(url, headers=HEADERS, timeout=20)
            resp.raise_for_status()
            dest.write_bytes(resp.content)
            saved_files.append(filename)
            print(f"    [img] saved {filename}")
        except requests.RequestException as e:
            print(f"    [!] failed to download {url}: {e}")
            failed_urls.append(url)
        time.sleep(delay)
    return saved_files, failed_urls


def scrape_property(session: requests.Session, url: str, out_root: Path, delay: float) -> dict:
    print(f"[property] {url}")
    soup = get_soup(session, url)
    if soup is None:
        return {}

    title = extract_title(soup)
    price = extract_price(soup)
    location = extract_location(soup)
    beds, baths = extract_bed_bath(soup)
    description = extract_description(soup)
    amenities = extract_amenities(soup)
    image_urls = extract_images(soup, url)

    slug = slugify(Path(urlparse(url).path.rstrip("/")).name) or slugify(title)
    prop_dir = out_root / slug
    prop_dir.mkdir(parents=True, exist_ok=True)

    saved_images, failed_images = download_images(session, image_urls, prop_dir, delay)

    # Track which core fields came back empty, for the summary README
    field_values = {
        "title": title, "price": price, "location": location,
        "bedrooms": beds, "bathrooms": baths, "description": description,
        "amenities": amenities, "images": saved_images,
    }
    missing_fields = [name for name, val in field_values.items() if not val]

    data = {
        "url": url,
        "title": title,
        "price": price,
        "location": location,
        "bedrooms": beds,
        "bathrooms": baths,
        "description": description,
        "amenities": amenities,
        "images": saved_images,
        "image_source_urls": image_urls,
        "missing_fields": missing_fields,
        "failed_image_downloads": failed_images,
    }

    (prop_dir / "data.json").write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"  -> saved {len(saved_images)} images and data.json to {prop_dir}")
    if missing_fields:
        print(f"  [!] missing fields: {', '.join(missing_fields)}")
    return data


def generate_summary_readme(out_root: Path, all_data: list[dict], base_url: str) -> None:
    """
    Writes a README.md into the output folder summarizing the scrape run:
    counts, missing data, and the JSON schema, so anyone opening the folder
    later understands what's there without reading the script.
    """
    total_properties = len(all_data)
    total_images = sum(len(p.get("images", [])) for p in all_data)
    total_failed_images = sum(len(p.get("failed_image_downloads", [])) for p in all_data)

    properties_missing_fields = [p for p in all_data if p.get("missing_fields")]
    properties_with_no_images = [p for p in all_data if not p.get("images")]

    lines = []
    lines.append("# GerryMandy Realtors — Scraped Property Data")
    lines.append("")
    lines.append(f"Source: {base_url}")
    lines.append(f"Scraped: {time.strftime('%Y-%m-%d %H:%M:%S UTC', time.gmtime())}")
    lines.append("")
    lines.append("## Summary")
    lines.append("")
    lines.append(f"- **Properties scraped:** {total_properties}")
    lines.append(f"- **Images downloaded:** {total_images}")
    if total_failed_images:
        lines.append(f"- **Images that failed to download:** {total_failed_images}")
    lines.append("")

    lines.append("## Missing data")
    lines.append("")
    if not properties_missing_fields and not properties_with_no_images:
        lines.append("None — every property has all core fields and at least one image.")
    else:
        if properties_with_no_images:
            lines.append(f"**{len(properties_with_no_images)} propert{'y' if len(properties_with_no_images) == 1 else 'ies'} with zero images:**")
            for p in properties_with_no_images:
                lines.append(f"- `{p.get('title') or p.get('url')}` — {p.get('url')}")
            lines.append("")
        if properties_missing_fields:
            lines.append("**Properties with missing fields:**")
            for p in properties_missing_fields:
                missing = ", ".join(p.get("missing_fields", []))
                lines.append(f"- `{p.get('title') or p.get('url')}`: missing {missing}")
            lines.append("")
        lines.append(
            "See each property's `data.json` (`missing_fields` and "
            "`failed_image_downloads` keys) for details, or re-run the "
            "scraper — some gaps may be transient network failures."
        )
    lines.append("")

    lines.append("## Folder structure")
    lines.append("")
    lines.append("```")
    lines.append(f"{out_root.name}/")
    lines.append("├── README.md          <- this file")
    lines.append("├── all_properties.json <- combined data for every property")
    lines.append("└── <property-slug>/")
    lines.append("    ├── data.json      <- structured data for this property")
    lines.append("    ├── image1.jpg")
    lines.append("    ├── image2.jpg")
    lines.append("    └── ...")
    lines.append("```")
    lines.append("")

    lines.append("## JSON schema (per property, in `data.json` and `all_properties.json`)")
    lines.append("")
    lines.append("```json")
    lines.append(json.dumps({
        "url": "string — property page URL",
        "title": "string",
        "price": "string, e.g. '₦220,000,000'",
        "location": "string",
        "bedrooms": "string (numeric)",
        "bathrooms": "string (numeric)",
        "description": "string",
        "amenities": ["string", "..."],
        "images": ["local filename, e.g. image1.jpg", "..."],
        "image_source_urls": ["original URL the image was downloaded from", "..."],
        "missing_fields": ["names of fields that came back empty for this property"],
        "failed_image_downloads": ["source URLs of images that failed to download"],
    }, indent=2))
    lines.append("```")
    lines.append("")

    (out_root / "README.md").write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote summary README to {out_root / 'README.md'}")


def main():
    parser = argparse.ArgumentParser(description="Scrape GerryMandy Realtors property listings.")
    parser.add_argument("--base-url", default="https://gerrymandyrealtors.com")
    parser.add_argument("--out", default="properties")
    parser.add_argument("--delay", type=float, default=1.0, help="Seconds to wait between requests (be polite).")
    args = parser.parse_args()

    out_root = Path(args.out)
    out_root.mkdir(parents=True, exist_ok=True)

    session = requests.Session()

    print("== Discovering property URLs ==")
    property_urls = discover_property_urls(session, args.base_url, args.delay)

    if not property_urls:
        print("No property URLs found automatically. You may need to add explicit")
        print("URLs, e.g. by editing PROPERTY_URLS below, or check the archive selectors.")
        sys.exit(1)

    print(f"Found {len(property_urls)} property URLs.\n")

    all_data = []
    for url in property_urls:
        data = scrape_property(session, url, out_root, args.delay)
        if data:
            all_data.append(data)
        time.sleep(args.delay)

    # Also save a combined JSON of all properties for convenience
    (out_root / "all_properties.json").write_text(
        json.dumps(all_data, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    generate_summary_readme(out_root, all_data, args.base_url)

    print(f"\nDone. Scraped {len(all_data)} properties into '{out_root}/'.")


if __name__ == "__main__":
    main()
