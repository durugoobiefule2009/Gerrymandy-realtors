import { SITE_URL } from '../constants/site.js';

export const IMAGE_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'%3E%3Crect fill='%230e1620' width='800' height='450'/%3E%3Ctext fill='%23c89b3c' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18'%3EImage unavailable%3C/text%3E%3C/svg%3E";

const DEFAULT_WIDTHS = [400, 640, 960, 1200];
const LOCAL_WIDTHS = [400, 640, 960, 1200];

/** Absolute URL for SEO / Open Graph (brand domain + Vite base). */
export function absoluteAssetUrl(path = '') {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith('data:')) return path;
  const base = import.meta.env.BASE_URL || '/';
  const clean = path.startsWith('/') ? path.slice(1) : path;
  const site = SITE_URL.replace(/\/$/, '');
  const appBase = base.startsWith('/') ? base : `/${base}`;
  return `${site}${appBase}${clean}`;
}

/** Resolve a public asset path against the Vite base URL (GitHub Pages aware). */
export function assetUrl(path = '') {
  if (!path) return IMAGE_PLACEHOLDER;
  if (path.startsWith('http') || path.startsWith('data:') || path.startsWith('blob:')) return path;
  const base = import.meta.env.BASE_URL || '/';
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${clean}`;
}

export function isOptimizableUrl(url) {
  return Boolean(url && !url.startsWith('data:') && url.includes('images.unsplash.com'));
}

export function isLocalPropertyImage(url) {
  return Boolean(url && (url.includes('property-images/') || url.includes('/property-images/')));
}

function localImageVariant(url, width = 800) {
  const resolved = assetUrl(url);
  const match = resolved.match(/^(.*\/image\d+)-(\d+)\.webp$/);
  if (!match) return resolved;

  const [, base] = match;
  const candidateWidths = [400, 640, 960, 1200];
  const targetWidth = Math.max(1, Number(width) || 800);
  const selectedWidth = candidateWidths.find((candidate) => candidate >= targetWidth) || candidateWidths.at(-1);

  return `${base}-${selectedWidth}.webp`;
}

export function imageUrl(url, { width = 800, quality = 72 } = {}) {
  if (!url) return IMAGE_PLACEHOLDER;
  if (isLocalPropertyImage(url)) return localImageVariant(url, width);
  if (!isOptimizableUrl(url)) return assetUrl(url);

  const base = url.split('?')[0];
  return `${base}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function localImageSrcSet(url, widths = LOCAL_WIDTHS) {
  const resolved = assetUrl(url);
  const sized = resolved.match(/^(.*\/image\d+)-(\d+)\.webp$/);
  if (sized) {
    const [, base] = sized;
    return widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ');
  }
  return undefined;
}

export function imageSrcSet(url, widths = DEFAULT_WIDTHS, quality = 72) {
  if (isLocalPropertyImage(url)) return localImageSrcSet(url, widths);
  if (!isOptimizableUrl(url)) return undefined;
  return widths.map((width) => `${imageUrl(url, { width, quality })} ${width}w`).join(', ');
}

function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Unable to read image file'));
    };
    image.src = objectUrl;
  });
}

function canvasToDataUrl(image, maxWidth, quality) {
  const scale = Math.min(1, maxWidth / image.width);
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  context.drawImage(image, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', quality);
}

export async function compressImage(file, { maxWidth = 1200, quality = 0.72, maxBytes = 350000 } = {}) {
  const image = await loadImageElement(file);
  let currentQuality = quality;
  let dataUrl = canvasToDataUrl(image, maxWidth, currentQuality);

  while (estimateDataUrlBytes(dataUrl) > maxBytes && currentQuality > 0.42) {
    currentQuality -= 0.08;
    dataUrl = canvasToDataUrl(image, maxWidth, currentQuality);
  }

  return dataUrl;
}

function estimateDataUrlBytes(dataUrl) {
  const base64 = dataUrl.split(',')[1] || '';
  return Math.ceil((base64.length * 3) / 4);
}
