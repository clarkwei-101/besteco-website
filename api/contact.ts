/**
 * Serverless function: contact form → email delivery
 *
 * Transport priority (first one with all required env vars wins):
 *   1. SMTP_*       — generic SMTP (Gmail, Brevo, Mailjet, etc.)
 *   2. Ethereal     — auto-generated test SMTP (no signup, no delivery
 *                     to real inboxes; returns a preview URL instead so
 *                     the form is still useful for demos)
 *
 * Required env vars for production SMTP:
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM
 * Optional:
 *   TO_EMAIL       (default besteco.info@bestinc.com.hk)
 *   TO_EMAIL_2     (default lena.li@bestinc.com.hk)
 *   TO_EMAIL_TEST  (default Zihongwei99@gmail.com — test recipient)
 *
 * Hardening:
 *  - Per-IP rate limit (5 req / 10 min) via in-memory bucket.
 *  - Honeypot field — bots that fill every input get a fake 200.
 *  - Stricter input validation (length caps, regex for phone/email).
 *  - HTML escaping of every interpolated field.
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';
import nodemailer, { Transporter } from 'nodemailer';

const TO_EMAIL = process.env.TO_EMAIL || 'besteco.info@bestinc.com.hk';
const TO_EMAIL_2 = process.env.TO_EMAIL_2 || 'lena.li@bestinc.com.hk';
const TO_EMAIL_TEST = process.env.TO_EMAIL_TEST || 'Zihongwei99@gmail.com';
const FROM_EMAIL = process.env.SMTP_FROM || process.env.FROM_EMAIL || 'noreply@besteco.com.hk';

interface Payload {
  name?: string;
  phone?: string;
  email?: string;
  type?: string;
  message?: string;
  website?: string; // honeypot
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const buckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: VercelRequest): string {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.length > 0) {
    return xff.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }
  if (bucket.count >= RATE_LIMIT_MAX) {
    return { allowed: false, retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  bucket.count++;
  return { allowed: true };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[\d\s+\-()]{6,20}$/;

let cachedTransport: Transporter | null = null;
let cachedTransportKind: 'smtp' | 'ethereal' | null = null;
let cachedPreviewUrl: string | null = null;

async function getTransport(): Promise<Transporter> {
  if (cachedTransport) return cachedTransport;

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS) {
    cachedTransport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    cachedTransportKind = 'smtp';
    console.log('[api/contact] Using SMTP transport:', SMTP_HOST);
    return cachedTransport;
  }

  // Fall back to Ethereal — generates an ephemeral inbox per process boot
  // and returns a preview URL for each sent email. No signup, no real
  // delivery. Ideal for demos and previews.
  const testAccount = await nodemailer.createTestAccount();
  cachedTransport = nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: { user: testAccount.user, pass: testAccount.pass },
  });
  cachedTransportKind = 'ethereal';
  console.log('[api/contact] Using Ethereal (auto-test) transport. Preview URL returned per send.');
  return cachedTransport;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS — same-origin / Vercel preview origins only
  const origin = req.headers.origin || '';
  const allowedOrigin = origin.endsWith('.vercel.app') || origin === 'https://www.besteco.com.hk' || origin === '';
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin ? origin || '*' : 'https://www.besteco.com.hk');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  // Rate limit
  const ip = getClientIp(req);
  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSec));
    return res.status(429).json({ ok: false, error: 'Too many requests. Please try again later.' });
  }

  const body: Payload = (req.body && typeof req.body === 'object') ? req.body : {};
  const { name, phone, email, type, message, website } = body;

  // Honeypot: silently succeed so bots think the form worked.
  if (website && String(website).trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  // Validation
  const nameStr = String(name || '').trim();
  const phoneStr = String(phone || '').trim();
  const emailStr = String(email || '').trim();
  const messageStr = String(message || '').trim();
  const typeStr = String(type || '').trim();

  if (!nameStr || !phoneStr || !emailStr || !messageStr) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }
  if (nameStr.length > 200) {
    return res.status(400).json({ ok: false, error: 'Name too long' });
  }
  if (!EMAIL_RE.test(emailStr)) {
    return res.status(400).json({ ok: false, error: 'Invalid email format' });
  }
  if (!PHONE_RE.test(phoneStr)) {
    return res.status(400).json({ ok: false, error: 'Invalid phone format' });
  }
  if (messageStr.length > 5000) {
    return res.status(400).json({ ok: false, error: 'Message too long' });
  }
  if (typeStr.length > 100) {
    return res.status(400).json({ ok: false, error: 'Type too long' });
  }

  const subject = `[BestEco Inquiry · ${typeStr || 'General'}] ${nameStr}`;
  const safe = (s: string) => escape(s);
  const html = `
    <h2>New website inquiry</h2>
    <table style="border-collapse:collapse">
      <tr><td style="padding:6px 12px;color:#555">Name / Company</td><td style="padding:6px 12px"><b>${safe(nameStr)}</b></td></tr>
      <tr><td style="padding:6px 12px;color:#555">Phone</td><td style="padding:6px 12px"><a href="tel:${safe(phoneStr)}">${safe(phoneStr)}</a></td></tr>
      <tr><td style="padding:6px 12px;color:#555">Email</td><td style="padding:6px 12px"><a href="mailto:${safe(emailStr)}">${safe(emailStr)}</a></td></tr>
      <tr><td style="padding:6px 12px;color:#555">Type</td><td style="padding:6px 12px">${safe(typeStr || 'Unspecified')}</td></tr>
    </table>
    <h3 style="margin-top:24px">Message</h3>
    <p style="white-space:pre-wrap;background:#f6f6f4;padding:16px;border-left:3px solid #7da87d">${safe(messageStr)}</p>
    <p style="color:#888;font-size:12px;margin-top:32px">Auto-sent from besteco.com.hk · ${new Date().toISOString()}</p>
  `;
  const text = `New inquiry\nName: ${nameStr}\nPhone: ${phoneStr}\nEmail: ${emailStr}\nType: ${typeStr || 'Unspecified'}\n\n${messageStr}`;

  // Build recipient list (de-duped)
  const recipients = Array.from(new Set([TO_EMAIL, TO_EMAIL_2, TO_EMAIL_TEST]));

  try {
    const transport = await getTransport();
    const info = await transport.sendMail({
      from: FROM_EMAIL,
      to: recipients,
      replyTo: emailStr,
      subject,
      html,
      text,
    });
    const previewUrl = nodemailer.getTestMessageUrl(info) || null;
    cachedPreviewUrl = previewUrl;
    console.log('[api/contact] Sent', info.messageId, '→', recipients.join(', '), previewUrl ? `preview=${previewUrl}` : '');
    return res.status(200).json({
      ok: true,
      id: info.messageId,
      transport: cachedTransportKind,
      recipients,
      previewUrl,
    });
  } catch (err) {
    console.error('[api/contact] Send error', err);
    return res.status(500).json({ ok: false, error: 'Email delivery failed', detail: String(err) });
  }
}

function escape(s: string): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
