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

function delay(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function login(credentials) {
  await delay();

  if (
    credentials.email === MOCK_CREDENTIALS.email &&
    credentials.password === MOCK_CREDENTIALS.password
  ) {
    const token = `mock-token-${Date.now()}`;
    localStorage.setItem(AUTH_KEY, token);
    return { user: MOCK_USER, token };
  }

  throw new Error('Invalid email or password');
}

export async function logout() {
  await delay(200);
  localStorage.removeItem(AUTH_KEY);
}

export async function getCurrentUser() {
  await delay(300);
  const token = localStorage.getItem(AUTH_KEY);
  if (!token) return null;
  return MOCK_USER;
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem(AUTH_KEY));
}
