// Reusable, framework-agnostic validators shared across auth, contact and
// property forms. Each validator returns an error string, or '' when valid,
// so callers can build an { field: message } errors object with no branching.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts Nigerian and international formats: digits, spaces, +, -, ( ).
const PHONE_RE = /^[+]?[\d\s()-]{7,20}$/;

export function isEmail(value) {
  return EMAIL_RE.test(String(value || '').trim());
}

export function isPhone(value) {
  const cleaned = String(value || '').trim();
  if (!PHONE_RE.test(cleaned)) return false;
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function required(value, label = 'This field') {
  return String(value ?? '').trim() ? '' : `${label} is required.`;
}

export function validateEmail(value, label = 'Email') {
  if (!String(value ?? '').trim()) return `${label} is required.`;
  return isEmail(value) ? '' : 'Please enter a valid email address.';
}

export function validatePhone(value, label = 'Phone number') {
  if (!String(value ?? '').trim()) return `${label} is required.`;
  return isPhone(value) ? '' : 'Please enter a valid phone number.';
}

export function validatePassword(value, { min = 6, label = 'Password' } = {}) {
  if (!String(value ?? '')) return `${label} is required.`;
  return String(value).length >= min ? '' : `${label} must be at least ${min} characters.`;
}

export function validateConfirmPassword(value, original) {
  if (!String(value ?? '')) return 'Please confirm your password.';
  return value === original ? '' : 'Passwords do not match.';
}

/**
 * Run a map of { field: () => errorString } validators and return only the
 * fields that produced an error. An empty object means the form is valid.
 */
export function runValidators(validatorMap) {
  return Object.entries(validatorMap).reduce((errors, [field, validate]) => {
    const message = validate();
    if (message) errors[field] = message;
    return errors;
  }, {});
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
