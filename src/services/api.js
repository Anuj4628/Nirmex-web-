export const OFFICIAL_ENQUIRY_EMAIL = 'sales.nirmexmetalind@gmail.com';
export const ENQUIRY_SUCCESS_MESSAGE =
  'Your enquiry has been submitted successfully. Our team will contact you shortly.';

const ENQUIRY_API_ENDPOINT =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_ENQUIRY_API_URL) ||
  '/api/send-enquiry';

/**
 * Normalizes enquiry data and dispatches it to the backend email API.
 * Never resolves success unless the server confirms delivery (HTTP 2xx + success: true).
 *
 * @param {Object} payload
 * @returns {Promise<{success: boolean, message: string, recipient?: string, messageId?: string}>}
 */
export async function submitEnquiry(payload) {
  const originUrl =
    payload.sourceUrl ||
    (typeof window !== 'undefined' ? window.location.href : '');
  const originPage =
    payload.sourcePage ||
    (typeof document !== 'undefined' ? document.title : 'Website Enquiry');

  const normalizedPayload = {
    name: String(payload.name || payload.fullName || '').trim(),
    email: String(payload.email || '').trim(),
    phone: String(payload.phone || '').trim(),
    company: String(payload.company || '').trim(),
    product: String(payload.product || payload.categoryName || '').trim(),
    material: String(payload.material || payload.materialName || '').trim(),
    grade: String(payload.grade || payload.grades || '').trim(),
    standards: String(payload.standards || '').trim(),
    message: String(payload.message || payload.notes || '').trim(),
    sourcePage: originPage,
    sourceUrl: originUrl,
    formType: payload.formType || 'enquiry',
    requireMessage: Boolean(payload.requireMessage),
  };

  let response;
  try {
    response = await fetch(ENQUIRY_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(normalizedPayload),
    });
  } catch {
    throw new Error(
      `Unable to reach the enquiry server. Please check your internet connection or contact us at ${OFFICIAL_ENQUIRY_EMAIL}.`
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data?.success) {
    throw new Error(
      data?.error ||
        `Enquiry delivery failed (status ${response.status}). Please retry or write to ${OFFICIAL_ENQUIRY_EMAIL}.`
    );
  }

  return {
    success: true,
    message: data.message || ENQUIRY_SUCCESS_MESSAGE,
    recipient: data.recipient || OFFICIAL_ENQUIRY_EMAIL,
    messageId: data.messageId,
  };
}

export const quoteService = {
  submitEnquiry,
  submitQuoteRequest: submitEnquiry,
};
