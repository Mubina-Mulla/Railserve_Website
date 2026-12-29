/**
 * Vercel Serverless Function: POST /api/contact
 *
 * Pre-Launch General Enquiry Handler:
 * - Name: required
 * - Mobile Number OR Email Address: at least one required
 * - Interested Service: optional (6 Coming Soon services + General Enquiry)
 * - Message: optional
 * - Consent Checkbox: required
 * - Honeypot + minimum fill-time spam protection.
 * - Reads all credentials strictly from server-side environment variables.
 */

const ALLOWED_SERVICES = new Set([
  '',
  'General Enquiry',
  'Coolie / Porter Booking',
  'Food on Seat',
  'Grocery & Travel Essentials',
  'Wheelchair Assistance',
  'Medicine Request',
  'Parcel Pickup & Drop',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{7,18}$/;

function cleanText(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function validatePayload(body) {
  const fullName = cleanText(body?.fullName, 120);
  const mobile = cleanText(body?.mobile, 24);
  const email = cleanText(body?.email, 160).toLowerCase();
  const service = cleanText(body?.service, 80) || 'General Enquiry';
  const message =
    typeof body?.message === 'string' ? body.message.trim().slice(0, 2000) : '';
  const consent = Boolean(body?.consent);
  const honeypot = cleanText(body?.website, 120);
  const formStartedAt = Number(body?.formStartedAt || 0);

  if (honeypot) return { isSpam: true };
  if (formStartedAt > 0 && Date.now() - formStartedAt < 1200) return { isSpam: true };

  const errors = {};
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your name.';
  }

  const hasMobile = mobile.length > 0;
  const hasEmail = email.length > 0;

  if (!hasMobile && !hasEmail) {
    errors.contact = 'Please provide either a mobile number or an email address.';
  } else {
    if (hasMobile && (!PHONE_REGEX.test(mobile) || mobile.replace(/\D/g, '').length < 8)) {
      errors.mobile = 'Please enter a valid mobile number.';
    }
    if (hasEmail && !EMAIL_REGEX.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  if (!ALLOWED_SERVICES.has(service)) {
    errors.service = 'Please select a valid option.';
  }

  if (!consent) {
    errors.consent = 'Please confirm your consent to the Privacy Policy before submitting.';
  }

  return {
    isSpam: false,
    errors,
    data: {
      fullName,
      mobile: mobile || 'Not provided',
      email: email || '',
      service,
      message: message || 'No additional message provided.',
    },
  };
}

const SUCCESS_MESSAGE =
  'Thank you for contacting RailEase. Your enquiry has been received. This is not a service booking or confirmation.';

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid request body.' });
    }
  }

  const { isSpam, errors, data } = validatePayload(body || {});
  if (isSpam) {
    return res.status(200).json({ ok: true, message: SUCCESS_MESSAGE });
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      ok: false,
      error: 'Please review the highlighted fields and try again.',
      fieldErrors: errors,
    });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'info@railease.in';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || 'RailEase Website <no-reply@railease.in>';
  const resendApiKey = process.env.RESEND_API_KEY;
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  try {
    if (resendApiKey) {
      const emailPayload = {
        from: fromEmail,
        to: [toEmail],
        subject: `RailEase General Enquiry — ${data.service} (${data.fullName})`,
        html: `
          <div style="font-family: Mukta, Arial, sans-serif; color: #1A1C19; max-width: 560px; margin: 0 auto; border: 1px solid #DEDAD0; border-radius: 12px; overflow: hidden;">
            <div style="background: #0B3D15; color: #FFFFFF; padding: 20px 24px; border-bottom: 3px solid #C81E1E;">
              <h2 style="margin: 0; font-size: 18px;">New RailEase General Enquiry</h2>
              <p style="margin: 4px 0 0; font-size: 13px; color: #8ED88C;">Pre-launch website (www.railease.in) — not a booking</p>
            </div>
            <div style="padding: 24px; background: #FFFFFF;">
              <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
              <p><strong>Mobile Number:</strong> ${escapeHtml(data.mobile)}</p>
              <p><strong>Email Address:</strong> ${escapeHtml(data.email || 'Not provided')}</p>
              <p><strong>Interested Service:</strong> ${escapeHtml(data.service)}</p>
              <p><strong>Privacy Consent:</strong> Accepted</p>
              <p style="margin-bottom: 6px;"><strong>Message:</strong></p>
              <div style="background: #FAF7F0; border: 1px solid #DEDAD0; border-radius: 8px; padding: 14px; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
            </div>
          </div>
        `,
      };
      if (data.email) emailPayload.reply_to = data.email;

      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailPayload),
      });

      if (!response.ok) {
        return res.status(502).json({
          ok: false,
          error:
            'We could not deliver your enquiry right now. Please email us directly at info@railease.in.',
        });
      }

      return res.status(200).json({ ok: true, message: SUCCESS_MESSAGE });
    }

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'railease-website-prelaunch',
          recipient: toEmail,
          submittedAt: new Date().toISOString(),
          consent: true,
          ...data,
        }),
      });

      if (!response.ok) {
        return res.status(502).json({
          ok: false,
          error:
            'We could not deliver your enquiry right now. Please email us directly at info@railease.in.',
        });
      }

      return res.status(200).json({ ok: true, message: SUCCESS_MESSAGE });
    }

    return res.status(503).json({
      ok: false,
      code: 'ENDPOINT_NOT_CONFIGURED',
      error:
        'Enquiry delivery is not connected in this environment yet. Please email info@railease.in or call +91 95898 38705.',
    });
  } catch {
    return res.status(500).json({
      ok: false,
      error:
        'Something went wrong while sending your enquiry. Please email us directly at info@railease.in.',
    });
  }
}
