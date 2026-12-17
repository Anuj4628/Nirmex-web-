import fs from 'node:fs';
import path from 'node:path';
import nodemailer from 'nodemailer';

export const OFFICIAL_ENQUIRY_EMAIL = 'sales.nirmexmetalind@gmail.com';
export const DEFAULT_ENQUIRY_SUBJECT = 'New Product Enquiry – NIRMEX METAL INDUSTRIES';
const DUPLICATE_WINDOW_MS = 30 * 1000;

const recentSubmissions = new Map();

/**
 * Loads key=value pairs from .env or .env.local without overriding existing process.env vars.
 */
export function loadServerEnv(cwd = process.cwd()) {
  const candidates = ['.env.local', '.env'];
  for (const filename of candidates) {
    const filePath = path.join(cwd, filename);
    if (!fs.existsSync(filePath)) continue;

    const raw = fs.readFileSync(filePath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIndex = trimmed.indexOf('=');
      if (eqIndex <= 0) continue;

      const key = trimmed.slice(0, eqIndex).trim();
      let value = trimmed.slice(eqIndex + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!(key in process.env)) {
        process.env[key] = value;
      }
    }
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderValue(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function cleanField(value, maxLen = 2000) {
  if (value === null || value === undefined) return '';
  return String(value).trim().slice(0, maxLen);
}

/**
 * Validates and normalizes incoming enquiry payload.
 */
export function validateEnquiryPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, error: 'Invalid request body.' };
  }

  const name = cleanField(payload.name || payload.fullName, 150);
  const email = cleanField(payload.email, 200);
  const phone = cleanField(payload.phone, 60);
  const company = cleanField(payload.company, 200);
  const product = cleanField(payload.product || payload.categoryName, 300);
  const material = cleanField(payload.material || payload.materialName, 300);
  const grade = cleanField(payload.grade || payload.grades, 300);
  const standards = cleanField(payload.standards, 300);
  const message = cleanField(payload.message || payload.notes, 4000);
  const sourcePage = cleanField(payload.sourcePage, 250);
  const sourceUrl = cleanField(payload.sourceUrl, 600);
  const formType = cleanField(payload.formType, 80);

  if (name.length < 2) {
    return { valid: false, error: 'Please enter your full name (at least 2 characters).' };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }

  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 6) {
    return { valid: false, error: 'Please enter a valid phone / WhatsApp number.' };
  }

  const requiresMessage = payload.requireMessage === true || formType === 'contact-page';
  if (requiresMessage && message.length < 5) {
    return { valid: false, error: 'Please describe your material requirements (at least 5 characters).' };
  }

  return {
    valid: true,
    data: {
      name,
      email,
      phone,
      company,
      product,
      material,
      grade,
      standards,
      message,
      sourcePage,
      sourceUrl,
      formType,
    },
  };
}

function buildDedupeKey(data) {
  return [
    data.email.toLowerCase(),
    data.phone.replace(/\D/g, ''),
    data.product.toLowerCase(),
    data.material.toLowerCase(),
    data.grade.toLowerCase(),
    data.message.toLowerCase(),
  ].join('|');
}

function isDuplicateSubmission(key) {
  const now = Date.now();
  for (const [entryKey, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(entryKey);
    }
  }
  const previous = recentSubmissions.get(key);
  if (previous && now - previous <= DUPLICATE_WINDOW_MS) {
    return true;
  }
  return false;
}

function recordSubmission(key) {
  if (recentSubmissions.size > 300) {
    recentSubmissions.clear();
  }
  recentSubmissions.set(key, Date.now());
}

/**
 * Formats an industrial enquiry email in both clean HTML and plain-text.
 */
export function formatEnquiryEmail(data) {
  const submittedAt = new Date().toISOString();
  const subject = DEFAULT_ENQUIRY_SUBJECT;

  const rows = [
    ['Visitor Name', data.name],
    ['Email Address', data.email],
    ['Phone / WhatsApp', data.phone],
    ...(data.company ? [['Company Name', data.company]] : []),
    ...(data.product ? [['Selected Product', data.product]] : []),
    ...(data.material ? [['Selected Material', data.material]] : []),
    ...(data.grade ? [['Selected Grade / Spec', data.grade]] : []),
    ...(data.standards ? [['Applicable Standards', data.standards]] : []),
    ['Requirements / Message', data.message || 'Not specified'],
    ['Origin Page', data.sourcePage || 'Website Enquiry Form'],
    ['Page URL', data.sourceUrl || 'Not captured'],
    ['Submitted At (UTC)', submittedAt],
  ];

  const textLines = [
    'NIRMEX METAL INDUSTRIES — NEW PRODUCT / QUOTATION ENQUIRY',
    '==========================================================',
    '',
    ...rows.map(([label, val]) => `${label}: ${val}`),
    '',
    '==========================================================',
    'Sent automatically from Nirmex Metal Industries website enquiry system.',
  ];

  const htmlRows = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#0f172a;width:210px;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;color:#1e293b;white-space:pre-line;">
            ${escapeHtml(val)}
          </td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:680px;margin:0 auto;color:#0f172a;background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;">
      <div style="background:#0B1F3A;color:#ffffff;padding:20px 24px;border-bottom:4px solid #E10600;">
        <h2 style="margin:0;font-size:18px;letter-spacing:0.4px;">NEW PRODUCT ENQUIRY — NIRMEX METAL INDUSTRIES</h2>
        <p style="margin:6px 0 0;font-size:13px;color:#cbd5e1;">Official Website Quotation &amp; Technical Enquiry Dispatch</p>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;">
          ${htmlRows}
        </table>
      </div>
      <div style="background:#f8fafc;padding:12px 24px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
        Reply directly to this email to respond to <strong>${escapeHtml(data.name)}</strong> (${escapeHtml(data.email)}).
      </div>
    </div>
  `.trim();

  return {
    subject,
    text: textLines.join('\n'),
    html,
  };
}

/**
 * Dispatches email using configured server credentials (SMTP via Nodemailer or Resend API).
 */
export async function dispatchEnquiryEmail(data, options = {}) {
  loadServerEnv();
  const env = options.env || process.env;
  const recipient = env.ENQUIRY_TO_EMAIL || OFFICIAL_ENQUIRY_EMAIL;
  const fromName = sanitizeHeaderValue(env.ENQUIRY_FROM_NAME || 'NIRMEX METAL INDUSTRIES');
  const replyTo = sanitizeHeaderValue(`${data.name} <${data.email}>`);
  const formatted = formatEnquiryEmail(data);

  if (typeof options.sendMail === 'function') {
    const result = await options.sendMail({
      to: recipient,
      replyTo,
      subject: formatted.subject,
      text: formatted.text,
      html: formatted.html,
    });
    return { recipient, messageId: result?.messageId || 'custom-transport' };
  }

  const smtpUrl = env.SMTP_URL;
  const smtpHost = env.SMTP_HOST;
  const smtpPort = Number(env.SMTP_PORT || 465);
  const smtpSecure = env.SMTP_SECURE !== undefined ? env.SMTP_SECURE === 'true' : smtpPort === 465;
  const smtpUser = env.SMTP_USER;
  const smtpPass = env.SMTP_PASS;
  const allowUnauth = env.SMTP_ALLOW_UNAUTH === 'true';
  const hasSmtpAuth = Boolean(smtpUser && smtpPass && smtpPass !== 'your_gmail_app_password_here');

  if (smtpUrl || (smtpHost && (hasSmtpAuth || allowUnauth))) {
    const transportConfig = smtpUrl
      ? smtpUrl
      : {
          host: smtpHost,
          port: smtpPort,
          secure: smtpSecure,
          ...(hasSmtpAuth ? { auth: { user: smtpUser, pass: smtpPass } } : {}),
        };

    const transporter = nodemailer.createTransport(transportConfig);
    const fromEmail = sanitizeHeaderValue(env.SMTP_FROM_EMAIL || smtpUser || recipient);
    const info = await transporter.sendMail({
      from: `${fromName} <${fromEmail}>`,
      to: recipient,
      replyTo,
      subject: formatted.subject,
      text: formatted.text,
      html: formatted.html,
    });

    if (!info || (Array.isArray(info.rejected) && info.rejected.length > 0 && (!info.accepted || info.accepted.length === 0))) {
      throw new Error('Mail server rejected recipient address.');
    }

    return {
      recipient,
      messageId: info.messageId || 'smtp-sent',
    };
  }

  const resendApiKey = env.RESEND_API_KEY;
  if (resendApiKey) {
    const resendFrom = sanitizeHeaderValue(env.RESEND_FROM_EMAIL || 'onboarding@resend.dev');
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `${fromName} <${resendFrom}>`,
        to: [recipient],
        reply_to: sanitizeHeaderValue(data.email),
        subject: formatted.subject,
        html: formatted.html,
        text: formatted.text,
      }),
    });

    const responseJson = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(responseJson?.message || 'Resend API refused the email dispatch.');
    }

    return {
      recipient,
      messageId: responseJson?.id || 'resend-sent',
    };
  }

  const configError = new Error(
    `Email server credentials are not configured. Set SMTP_HOST/SMTP_USER/SMTP_PASS (or RESEND_API_KEY) in .env to deliver enquiries to ${recipient}.`
  );
  configError.code = 'EMAIL_NOT_CONFIGURED';
  throw configError;
}

/**
 * Core processor returning HTTP status code + JSON payload.
 */
export async function processEnquirySubmission(payload, options = {}) {
  const validation = validateEnquiryPayload(payload);
  if (!validation.valid) {
    return {
      status: 400,
      body: { success: false, error: validation.error },
    };
  }

  const dedupeKey = buildDedupeKey(validation.data);
  if (!options.skipDedupe && isDuplicateSubmission(dedupeKey)) {
    return {
      status: 409,
      body: {
        success: false,
        error: 'Your enquiry was just submitted. Please wait 30 seconds before submitting an identical request.',
      },
    };
  }

  try {
    const delivery = await dispatchEnquiryEmail(validation.data, options);
    if (!options.skipDedupe) {
      recordSubmission(dedupeKey);
    }
    return {
      status: 200,
      body: {
        success: true,
        message: 'Your enquiry has been submitted successfully. Our team will contact you shortly.',
        recipient: delivery.recipient,
        messageId: delivery.messageId,
      },
    };
  } catch (err) {
    const isConfigMissing = err?.code === 'EMAIL_NOT_CONFIGURED';
    return {
      status: isConfigMissing ? 503 : 500,
      body: {
        success: false,
        error: err?.message || 'Unable to send enquiry email right now. Please try again shortly.',
      },
    };
  }
}

async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body || '{}');
    }
    return req.body;
  }

  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    totalBytes += chunk.length;
    if (totalBytes > 1024 * 64) {
      throw new Error('Request payload too large.');
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, status, data) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(status).json(data);
  }
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

/**
 * Universal Node / Connect / Vercel HTTP handler for POST /api/send-enquiry.
 */
export async function handleEnquiryHttpRequest(req, res, options = {}) {
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, {
      success: false,
      error: 'Method not allowed. Use POST.',
    });
  }

  let payload;
  try {
    payload = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, {
      success: false,
      error: 'Malformed JSON payload.',
    });
  }

  const result = await processEnquirySubmission(payload, options);
  return sendJson(res, result.status, result.body);
}
