function delay(ms = 800) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function submitContactForm(data) {
  await delay();
  console.info('[Mock] Contact form submitted:', data);
  return { success: true, message: 'Thank you. Our team will contact you shortly.' };
}

export async function submitInspectionRequest(data) {
  await delay();
  console.info('[Mock] Inspection request submitted:', data);
  return { success: true, message: 'Inspection request received. We will confirm via WhatsApp.' };
}
