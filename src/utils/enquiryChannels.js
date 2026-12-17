import { SITE_CONFIG } from '@/config/site.config';

export const OFFICIAL_ENQUIRY_EMAIL =
  SITE_CONFIG.emails?.enquiry?.email || 'sales.nirmexmetalind@gmail.com';

export const OFFICIAL_WHATSAPP_URL =
  SITE_CONFIG.contactPerson?.whatsappUrl || 'https://wa.me/919930395528';

export const OFFICIAL_ENQUIRY_SUBJECT =
  'New Enquiry – NIRMEX METAL INDUSTRIES';

const cleanText = (val) => (val === null || val === undefined ? '' : String(val).trim());

/**
 * Formats submitted enquiry details into a structured message body containing
 * only fields that actually exist and have non-empty values.
 */
export function buildEnquiryMessage(enquiry = {}) {
  const lines = [
    'Hello NIRMEX METAL INDUSTRIES Team,',
    '',
    'Please find my product/quotation enquiry details below:',
    '',
  ];

  const appendField = (label, value) => {
    const cleaned = cleanText(value);
    if (cleaned) {
      lines.push(`${label}: ${cleaned}`);
    }
  };

  appendField('Customer Name', enquiry.name || enquiry.fullName);
  appendField('Email Address', enquiry.email);
  appendField('Phone Number', enquiry.phone);
  appendField('Company Name', enquiry.company);

  const categoryVal = cleanText(enquiry.productCategory || enquiry.category);
  const productVal = cleanText(enquiry.product);
  if (categoryVal && categoryVal.toLowerCase() !== productVal.toLowerCase()) {
    appendField('Product Category', categoryVal);
  }
  appendField('Selected Product', productVal);
  appendField('Material', enquiry.material);
  appendField('Grade / Specification', enquiry.grade);
  appendField('Applicable Standards', enquiry.standards);
  appendField('Customer Message', enquiry.message || enquiry.notes);

  const sourcePage = cleanText(enquiry.sourcePage);
  const sourceUrl = cleanText(enquiry.sourceUrl);
  if (sourcePage && sourceUrl) {
    appendField('Enquiry Source Page', `${sourcePage} (${sourceUrl})`);
  } else {
    appendField('Enquiry Source Page', sourcePage || sourceUrl);
  }

  lines.push('');
  lines.push(
    'Please share availability, technical details, and commercial quotation.'
  );

  return lines.join('\n');
}

/**
 * Builds the encoded Gmail web compose URL targeting sales.nirmexmetalind@gmail.com.
 */
export function buildGmailComposeUrl(enquiry = {}) {
  const body = buildEnquiryMessage(enquiry);
  return (
    'https://mail.google.com/mail/?view=cm&fs=1' +
    `&to=${encodeURIComponent(OFFICIAL_ENQUIRY_EMAIL)}` +
    `&su=${encodeURIComponent(OFFICIAL_ENQUIRY_SUBJECT)}` +
    `&body=${encodeURIComponent(body)}`
  );
}

/**
 * Builds the encoded WhatsApp click-to-chat URL targeting NIRMEX's configured
 * official WhatsApp business number (SITE_CONFIG.contactPerson.whatsappUrl).
 */
export function buildWhatsAppEnquiryUrl(enquiry = {}) {
  const text = buildEnquiryMessage(enquiry);
  const base = OFFICIAL_WHATSAPP_URL.replace(/\?.*$/, '');
  return `${base}?text=${encodeURIComponent(text)}`;
}
