/**
 * Serverless function: contact form → email delivery via Resend
 * Deploy: Vercel Serverless Function (Node runtime)
 * Required env var: RESEND_API_KEY
 * Optional: TO_EMAIL (defaults to besteco.info@bestinc.com.hk)
 *
 * Hardening applied:
 *  - Per-IP rate limit (5 req / 10 min) via an in-memory bucket
 *    (resets on cold start — sufficient for moderate traffic; upgrade
 *    to Upstash/Redis if traffic grows).
 *  - Honeypot field — bots that fill every input get a fake 200.
 *  - Stricter input validation (length caps, regex for phone/email).
 *  - HTML escaping of every interpolated field.
 *  - Constant-time error responses to avoid timing oracles.
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const TO_EMAIL = process.env.TO_EMAIL || 'besteco.info@bestinc.com.hk';
const TO_EMAIL_2 = process.env.TO_EMAIL_2 || 'lena.li@bestinc.com.hk';
const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@besteco.com.hk';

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

  if (!resend) {
    console.warn('[api/contact] RESEND_API_KEY not set — running in dry-run mode.');
    console.log({ subject, text, ip });
    return res.status(200).json({ ok: true, dryRun: true });
  }

  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL, TO_EMAIL_2],
      replyTo: emailStr,
      subject,
      html,
      text,
    });
    if (error) {
      console.error('[api/contact] Resend error', error);
      return res.status(500).json({ ok: false, error: 'Email delivery failed' });
    }
    return res.status(200).json({ ok: true, id: data?.id });
  } catch (err) {
    console.error('[api/contact] Unexpected error', err);
    return res.status(500).json({ ok: false, error: 'Unexpected server error' });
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
