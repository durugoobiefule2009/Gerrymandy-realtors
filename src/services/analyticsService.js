import { readStorage, writeStorage } from '../utils/storage.js';

const ANALYTICS_KEY = 'gr_analytics';
const defaultAnalytics = {
  whatsappClicks: [],
  propertyViews: [],
};

function getStore() {
  return readStorage(ANALYTICS_KEY, defaultAnalytics);
}

function setStore(value) {
  return writeStorage(ANALYTICS_KEY, value);
}

function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `event-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function delay(ms = 200) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function recordWhatsAppClick(source = 'website') {
  const store = getStore();
  const event = {
    id: createId(),
    source,
    createdAt: new Date().toISOString(),
  };
  setStore({
    ...store,
    whatsappClicks: [event, ...(store.whatsappClicks || [])],
  });
  return event;
}

export function recordPropertyView(propertyId) {
  const store = getStore();
  const event = {
    id: createId(),
    propertyId: Number(propertyId),
    createdAt: new Date().toISOString(),
  };
  setStore({
    ...store,
    propertyViews: [event, ...(store.propertyViews || [])],
  });
  return event;
}

export async function getAnalyticsEvents() {
  await delay();
  return getStore();
}

export async function getWhatsAppClickCount() {
  await delay();
  return getStore().whatsappClicks?.length || 0;
}

export async function getPropertyViewCount() {
  await delay();
  return getStore().propertyViews?.length || 0;
}
