/**
 * Vercel Serverless Function: POST /api/contact
 *
 * Security & privacy:
 * - Validates and sanitizes all fields on the server.
 * - Includes honeypot + minimum fill-time spam protection.
 * - Reads all credentials strictly from server-side environment variables.
 * - Never exposes API keys or internal errors to the client.
 *
 * Supported delivery providers (configure in Vercel Environment Variables):
 * - RESEND_API_KEY + CONTACT_TO_EMAIL (+ optional CONTACT_FROM_EMAIL)
 * - CONTACT_WEBHOOK_URL (CRM / Formspree / internal webhook endpoint)
 */

const ALLOWED_SERVICES = new Set([
  'General Enquiry',
  'Coolie / Porter Booking',
  'Food on Seat',
  'Grocery & Essentials',
  'Parcel Pickup',
  'Parcel Drop / Delivery',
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
  const honeypot = cleanText(body?.website, 120);
  const formStartedAt = Number(body?.formStartedAt || 0);

  // Silent acceptance for bot honeypot or suspiciously instant submissions
  if (honeypot) {
    return { isSpam: true };
  }
  if (formStartedAt > 0 && Date.now() - formStartedAt < 1200) {
    return { isSpam: true };
  }

  const errors = {};
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!PHONE_REGEX.test(mobile) || mobile.replace(/\D/g, '').length < 8) {
    errors.mobile = 'Please enter a valid mobile number.';
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!ALLOWED_SERVICES.has(service)) {
    errors.service = 'Please select a valid service of interest.';
  }
  if (message.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return {
    isSpam: false,
    errors,
    data: { fullName, mobile, email, service, message },
  };
}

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
    return res.status(200).json({ ok: true, message: 'Thank you for your enquiry.' });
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
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: data.email,
          subject: `RailEase Enquiry — ${data.service} (${data.fullName})`,
          html: `
            <div style="font-family: Inter, Arial, sans-serif; color: #0E1F19; max-width: 560px; margin: 0 auto; border: 1px solid #DCEBE1; border-radius: 14px; overflow: hidden;">
              <div style="background: #103D30; color: #FFFFFF; padding: 20px 24px;">
                <h2 style="margin: 0; font-size: 18px;">New RailEase Website Enquiry</h2>
                <p style="margin: 4px 0 0; font-size: 13px; color: #DCEBE1;">Submitted via www.railease.in</p>
              </div>
              <div style="padding: 24px; background: #FFFFFF;">
                <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
                <p><strong>Mobile Number:</strong> ${escapeHtml(data.mobile)}</p>
                <p><strong>Email Address:</strong> ${escapeHtml(data.email)}</p>
                <p><strong>Service of Interest:</strong> ${escapeHtml(data.service)}</p>
                <p style="margin-bottom: 6px;"><strong>Message:</strong></p>
                <div style="background: #F1F6F2; border: 1px solid #DCEBE1; border-radius: 10px; padding: 14px; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
              </div>
            </div>
          `,
        }),
      });

      if (!response.ok) {
        return res.status(502).json({
          ok: false,
          error:
            'We could not deliver your enquiry right now. Please email us directly at info@railease.in.',
        });
      }

      return res.status(200).json({
        ok: true,
        message: 'Thank you for contacting RailEase. Your enquiry has been received.',
      });
    }

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'railease-website',
          recipient: toEmail,
          submittedAt: new Date().toISOString(),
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

      return res.status(200).json({
        ok: true,
        message: 'Thank you for contacting RailEase. Your enquiry has been received.',
      });
    }

    // No email/webhook provider configured yet in this environment.
    // Return 503 so frontend gracefully informs the visitor and offers direct email/phone.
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
