import { defaultCompanySettings } from '../data/company.js';

let settingsStore = { ...defaultCompanySettings };

function delay(ms = 500) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getCompanySettings() {
  await delay(300);
  return { ...settingsStore };
}

export async function updateCompanySettings(data) {
  await delay(600);
  settingsStore = { ...settingsStore, ...data };
  return { ...settingsStore };
}
