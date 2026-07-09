function cloneValue(value) {
  if (value == null) return value;
  return JSON.parse(JSON.stringify(value));
}

export function readStorage(key, fallbackValue) {
  try {
    if (typeof localStorage === 'undefined') return cloneValue(fallbackValue);
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : cloneValue(fallbackValue);
  } catch {
    return cloneValue(fallbackValue);
  }
}

export function writeStorage(key, value) {
  if (typeof localStorage === 'undefined') return value;
  localStorage.setItem(key, JSON.stringify(value));
  return value;
}
