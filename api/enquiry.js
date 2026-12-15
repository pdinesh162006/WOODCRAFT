const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(statusCode).json(payload);
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
  return undefined;
}

/**
 * Vercel Serverless Function (and shared Vite dev middleware handler)
 * that validates enquiry payloads and forwards them securely to Make.com.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed. Use POST.' });
  }

  const webhookUrl = process.env.MAKE_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return sendJson(res, 500, {
      error: 'MAKE_WEBHOOK_URL is not configured on the server.',
    });
  }

  let data;
  try {
    data = await parseJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: 'Invalid JSON payload.' });
  }

  const name = String(data.name || '').trim().slice(0, 120);
  const email = String(data.email || '').trim().slice(0, 160);
  const phone = String(data.phone || '').trim().slice(0, 40);
  const category = String(data.category || '').trim().slice(0, 80);
  const message = String(data.message || '').trim().slice(0, 2000);
  const productName = data.productName ? String(data.productName).trim().slice(0, 140) : '';
  const productPrice = data.productPrice ? String(data.productPrice).trim().slice(0, 40) : '';

  const phoneDigits = phone.replace(/\D/g, '');
  if (
    name.length < 2 ||
    !EMAIL_REGEX.test(email) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15 ||
    !category ||
    message.length < 12
  ) {
    return sendJson(res, 400, {
      error: 'Please complete all required enquiry fields cleanly.',
    });
  }

  const outboundPayload = {
    name,
    email,
    phone,
    category,
    message,
    productName,
    productPrice,
    source: 'WOODCRAFT LIVING Website',
    submittedAt: new Date().toISOString(),
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(outboundPayload),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return sendJson(res, 502, {
        error: `Automation webhook responded with status ${response.status}.`,
      });
    }

    return sendJson(res, 200, { ok: true, submittedAt: outboundPayload.submittedAt });
  } catch {
    return sendJson(res, 504, {
      error: 'Unable to reach automation webhook. Please try again shortly.',
    });
  }
}
