import { defaultCompanySettings } from '../data/company.js';
import { readStorage, writeStorage } from '../utils/storage.js';

const COMPANY_SETTINGS_KEY = 'gr_company_settings';

function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getStore() {
  return readStorage(COMPANY_SETTINGS_KEY, defaultCompanySettings);
}

function setStore(value) {
  return writeStorage(COMPANY_SETTINGS_KEY, value);
}

export async function getCompanySettings() {
  await delay(300);
  return { ...getStore() };
}

export async function updateCompanySettings(data) {
  await delay(600);
  const settingsStore = { ...getStore(), ...data };
  setStore(settingsStore);
  return { ...settingsStore };
}
