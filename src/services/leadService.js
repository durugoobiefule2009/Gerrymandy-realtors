import { readStorage, writeStorage } from '../utils/storage.js';

const LEADS_KEY = 'gr_leads';

function delay(ms = 800) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getStore() {
  return readStorage(LEADS_KEY, []);
}

function setStore(value) {
  return writeStorage(LEADS_KEY, value);
}

function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `lead-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createLead(data, type) {
  return {
    id: createId(),
    type,
    customerName: data.name || 'Website Visitor',
    phone: data.phone || '',
    email: data.email || '',
    subject: data.subject || '',
    propertyInterestedIn: data.propertyTitle || data.subject || '',
    message: data.message || data.notes || '',
    inspectionRequest: type === 'inspection',
    preferredDate: data.preferredDate || '',
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
}

function filterLeads(leads, filters = {}) {
  let results = [...leads];

  if (filters.search) {
    const keyword = filters.search.toLowerCase();
    results = results.filter((lead) =>
      [
        lead.customerName,
        lead.phone,
        lead.email,
        lead.subject,
        lead.propertyInterestedIn,
        lead.message,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(keyword)),
    );
  }

  if (filters.type) {
    results = results.filter((lead) => lead.type === filters.type);
  }

  if (filters.status) {
    results = results.filter((lead) => lead.status === filters.status);
  }

  if (filters.inspectionOnly) {
    results = results.filter((lead) => lead.inspectionRequest);
  }

  return results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function submitContactForm(data) {
  await delay();
  const leads = getStore();
  const lead = createLead(data, 'contact');
  setStore([lead, ...leads]);
  return { success: true, message: 'Thank you. Our team will contact you shortly.' };
}

export async function submitInspectionRequest(data) {
  await delay();
  const leads = getStore();
  const lead = createLead(data, 'inspection');
  setStore([lead, ...leads]);
  return { success: true, message: 'Inspection request received. We will confirm via WhatsApp.' };
}

export async function getAllLeads() {
  await delay(300);
  return filterLeads(getStore());
}

export async function getLeads(filters = {}) {
  await delay(300);
  return filterLeads(getStore(), filters);
}

export async function getLeadById(id) {
  await delay(250);
  const lead = getStore().find((item) => item.id === id);
  if (!lead) throw new Error('Lead not found');
  return lead;
}

export async function updateLead(id, data) {
  await delay(350);
  const leads = getStore();
  const index = leads.findIndex((item) => item.id === id);
  if (index === -1) throw new Error('Lead not found');
  leads[index] = { ...leads[index], ...data, updatedAt: new Date().toISOString() };
  setStore(leads);
  return leads[index];
}

export async function deleteLead(id) {
  await delay(300);
  const leads = getStore();
  const removed = leads.find((item) => item.id === id);
  if (!removed) throw new Error('Lead not found');
  const nextLeads = leads.filter((item) => item.id !== id);
  setStore(nextLeads);
  return removed;
}

export async function markLeadAsContacted(id) {
  return updateLead(id, { status: 'contacted', contactedAt: new Date().toISOString() });
}

export async function getLeadStats() {
  await delay(250);
  const leads = getStore();
  return {
    total: leads.length,
    contacted: leads.filter((lead) => lead.status === 'contacted').length,
    pending: leads.filter((lead) => lead.status === 'pending').length,
    inspections: leads.filter((lead) => lead.inspectionRequest).length,
    pendingInspections: leads.filter((lead) => lead.inspectionRequest && lead.status === 'pending').length,
  };
}
