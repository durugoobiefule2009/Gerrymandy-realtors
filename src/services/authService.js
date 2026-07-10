import { readStorage, writeStorage } from '../utils/storage.js';

const MOCK_USER = {
  id: 1,
  name: 'Admin User',
  email: 'admin@gerrymandyrealtors.com',
  role: 'admin',
};

const MOCK_CREDENTIALS = {
  email: 'admin@gerrymandyrealtors.com',
  password: 'admin123',
};

const AUTH_KEY = 'gr_auth_token';
const USERS_KEY = 'gr_users';

function delay(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getUsers() {
  return readStorage(USERS_KEY, []);
}

function setUsers(users) {
  return writeStorage(USERS_KEY, users);
}

/** Find a stored user by email (case-insensitive). */
function findUser(email) {
  const normalized = String(email || '').trim().toLowerCase();
  return getUsers().find((user) => user.email.toLowerCase() === normalized);
}

/** Strip the password before exposing a user object to the app. */
function publicUser(user) {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
}

export async function login(credentials) {
  await delay();

  const email = String(credentials.email || '').trim();

  // Seed admin account.
  if (email.toLowerCase() === MOCK_CREDENTIALS.email && credentials.password === MOCK_CREDENTIALS.password) {
    const token = `mock-token-${Date.now()}`;
    localStorage.setItem(AUTH_KEY, token);
    return { user: MOCK_USER, token };
  }

  // Registered mock users.
  const user = findUser(email);
  if (user && user.password === credentials.password) {
    const token = `mock-token-${Date.now()}`;
    localStorage.setItem(AUTH_KEY, token);
    localStorage.setItem('gr_active_user', String(user.id));
    return { user: publicUser(user), token };
  }

  throw new Error('Invalid email or password');
}

/**
 * Register a mock user. Persists to localStorage. No backend.
 * Returns the created (password-stripped) user on success.
 */
export async function register({ name, email, phone, password }) {
  await delay();

  const normalizedEmail = String(email || '').trim();

  if (
    normalizedEmail.toLowerCase() === MOCK_CREDENTIALS.email ||
    findUser(normalizedEmail)
  ) {
    throw new Error('An account with this email already exists.');
  }

  const users = getUsers();
  const newUser = {
    id: Date.now(),
    name: String(name).trim(),
    email: normalizedEmail,
    phone: String(phone).trim(),
    password,
    role: 'admin',
    createdAt: new Date().toISOString(),
  };

  setUsers([...users, newUser]);
  return publicUser(newUser);
}

export async function logout() {
  await delay(200);
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem('gr_active_user');
}

export async function getCurrentUser() {
  await delay(300);
  const token = localStorage.getItem(AUTH_KEY);
  if (!token) return null;

  const activeId = localStorage.getItem('gr_active_user');
  if (activeId) {
    const user = getUsers().find((item) => String(item.id) === activeId);
    if (user) return publicUser(user);
  }
  return MOCK_USER;
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem(AUTH_KEY));
}
