import { BUSINESS_INFO } from '../data/business';

/**
 * Generates a properly URL-encoded WhatsApp click-to-chat URL.
 * @param {string} message - Custom message to pre-fill in WhatsApp.
 * @returns {string} Full https://wa.me/... URL
 */
export function buildWhatsAppUrl(message = BUSINESS_INFO.whatsappMessages.default) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.contact.whatsappNumber}?text=${encoded}`;
}

/**
 * Generates a WhatsApp enquiry URL for a specific product name.
 * Matches requested format:
 * "Hello Veeranjaneya Medical & Fancy, I would like to enquire about the availability of [Product Name]. Please let me know. Thank you."
 */
export function buildProductWhatsAppUrl(productName) {
  const msg = `Hello ${BUSINESS_INFO.name}, I would like to enquire about the availability of ${productName}. Please let me know. Thank you.`;
  return buildWhatsAppUrl(msg);
}

/**
 * Generates a WhatsApp enquiry URL from the Customer Enquiry form fields.
 */
export function buildEnquiryFormWhatsAppUrl({
  customerName,
  mobileNumber,
  productName,
  category,
  additionalMessage,
}) {
  const lines = [
    `Hello ${BUSINESS_INFO.name},`,
    '',
    'I would like to submit a store enquiry:',
    `• Name: ${customerName.trim()}`,
    `• Mobile: ${mobileNumber.trim()}`,
    `• Category: ${category.trim()}`,
    `• Product: ${productName.trim()}`,
  ];

  if (additionalMessage && additionalMessage.trim()) {
    lines.push(`• Message: ${additionalMessage.trim()}`);
  }

  lines.push('', 'Please confirm availability when convenient. Thank you.');
  return buildWhatsAppUrl(lines.join('\n'));
}
