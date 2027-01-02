// Portfolio contact form backend — Vercel serverless function (Node.js).
// Sends enquiries to Harsh's inbox via Gmail SMTP (nodemailer).
// Required env: GMAIL_USER, GMAIL_APP_PASSWORD (Google App Password).
// Optional: CONTACT_TO_EMAIL.

const nodemailer = require('nodemailer');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort in-memory rate limit (per warm instance): max 5 per IP / 10 min.
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 500) hits.clear();
  return list.length > 5;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  // Same-origin only: reject cross-site posts when Origin is present.
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return res.status(403).json({ error: 'forbidden' });
      }
    } catch {
      return res.status(403).json({ error: 'forbidden' });
    }
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'invalid_body' });
  }

  // Honeypot: bots fill the hidden field — pretend success, send nothing.
  if (body.hp_x7_field) {
    return res.status(200).json({ success: true });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const message = String(body.message || '').trim();

  if (name.length < 2 || name.length > 80) {
    return res.status(400).json({ error: 'invalid_name' });
  }
  if (email.length > 120 || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'invalid_email' });
  }
  if (message.length < 1 || message.length > 3000) {
    return res.status(400).json({ error: 'invalid_message' });
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    return res.status(429).json({ error: 'rate_limited' });
  }

  const gmailUser = process.env.GMAIL_USER;
  // Google shows App Passwords in groups of 4 with spaces; accept either form.
  const gmailPass = String(process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  if (!gmailUser || !gmailPass) {
    return res.status(503).json({ error: 'not_configured' });
  }

  const to = process.env.CONTACT_TO_EMAIL || 'darjih460@gmail.com';
  const subject = `Portfolio enquiry from ${name}`;

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    message,
    '',
    '— Sent from the contact form at okharshdarji.vercel.app',
  ].join('\n');

  const html = [
    '<div style="font-family:Arial,sans-serif;line-height:1.6;color:#111">',
    `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
    `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    '<hr><p style="color:#666;font-size:13px">Sent from the contact form at okharshdarji.vercel.app</p>',
    '</div>',
  ].join('');

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: gmailUser, pass: gmailPass },
    });
    await transporter.sendMail({
      from: `Portfolio <${gmailUser}>`,
      to,
      replyTo: email,
      subject,
      text,
      html,
    });
    return res.status(200).json({ success: true });
  } catch (err) {
    // Log only the error code/message — never credentials.
    console.error('Gmail SMTP error', err && (err.code || err.message));
    return res.status(502).json({ error: 'send_failed' });
  }
};
