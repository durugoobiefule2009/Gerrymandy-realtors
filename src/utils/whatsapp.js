const WHATSAPP_NUMBER = '2348101234567';

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function buildPropertyWhatsAppMessage(property) {
  return `Hello Gerrymandy Realtors, I am interested in ${property.title} (Ref: ${property.referenceNumber}) located at ${property.location}. Please share more details and schedule an inspection.`;
}

export function buildInspectionMessage({ name, phone, propertyTitle, preferredDate, notes }) {
  const propertyLine = propertyTitle ? `Property: ${propertyTitle}\n` : '';
  return `Hello Gerrymandy Realtors, I would like to schedule a property inspection.\n\nName: ${name}\nPhone: ${phone}\n${propertyLine}Preferred Date: ${preferredDate}\nNotes: ${notes || 'None'}`;
}

export function buildContactMessage({ name, email, phone, subject, message }) {
  return `Hello Gerrymandy Realtors,\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject}\n\n${message}`;
}
