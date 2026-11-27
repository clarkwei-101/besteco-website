/**
 * Serverless function: contact form → email delivery via Brevo HTTP API
 *
 * Strategy: Multi-transport, "best-effort" delivery.
 *   Path A — Brevo HTTP API (https://api.brevo.com/v3/smtp/email).
 *            Auth: BREVO_API_KEY (xkeysib-...). Serverless-friendly, no SMTP
 *            connection. Can send to ANY recipient.
 *   Path A2 — Brevo SMTP relay (smtp-relay.brevo.com:465) via nodemailer.
 *            Secondary fallback if the HTTP key is missing.
 *   Path B — Resend HTTPS API. Fallback that always succeeds when onboarding
 *            mode is in effect (only sends to account owner).
 *   Path C — FormSubmit AJAX (last resort, requires per-recipient activation).
 *
 * Env vars (configure on Vercel):
 *   BREVO_API_KEY      — Brevo HTTP API key (xkeysib-...). PRIMARY.
 *   BREVO_SENDER_EMAIL — Sender email (default: zihongwei99@gmail.com until
 *                        BestEco domain is verified on Brevo).
 *   BREVO_SENDER_NAME  — Sender display name.
 *   BREVO_SMTP_KEY     — Optional SMTP key (xsmtpsib-...) for fallback.
 *   BREVO_SMTP_LOGIN   — SMTP login (default: zihongwei99@gmail.com).
 *   RESEND_API_KEY     — Existing.
 *   TO_EMAIL           — Primary recipient. Default: besteco.info@bestinc.com.hk
 *   TO_EMAIL_2         — CC.                Default: lena.li@bestinc.com.hk
 *   TO_EMAIL_TEST      — CC delivery check. Default: zihongwei99@gmail.com
 *
 * Hardening:
 *   - Per-IP rate limit (5 req / 10 min).
 *   - Honeypot field — bots that fill every input get a fake 200.
 *   - Strict input validation (length caps, regex for phone/email).
 *   - HTML escaping of every interpolated field.
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';
import nodemailer from 'nodemailer';

const TO_EMAIL = process.env.TO_EMAIL || 'besteco.info@bestinc.com.hk';
const TO_EMAIL_2 = process.env.TO_EMAIL_2 || 'lena.li@bestinc.com.hk';
const TO_EMAIL_TEST = process.env.TO_EMAIL_TEST || 'zihongwei99@gmail.com';
const RESEND_FROM = process.env.RESEND_FROM || 'noreply@besteco.com.hk';
const RESEND_REPLY_TO_OVERRIDE = process.env.RESEND_REPLY_TO || '';
const RESEND_ACCOUNT_EMAIL = 'zweiau@connect.ust.hk';

// Brevo HTTP API — primary delivery route (serverless-friendly, no SMTP).
// Set BREVO_API_KEY to the xkeysib-... key from Brevo → SMTP & API → API Keys.
// If unset, the API path is skipped and the handler falls through to Resend.
const BREVO_API_KEY = process.env.BREVO_API_KEY || '';
const BREVO_SENDER_EMAIL = process.env.BREVO_SENDER_EMAIL || 'zihongwei99@gmail.com';
const BREVO_SENDER_NAME = process.env.BREVO_SENDER_NAME || 'BestEco Website';

// Brevo SMTP — kept as secondary fallback if the HTTP API key is missing.
const BREVO_SMTP_LOGIN = process.env.BREVO_SMTP_LOGIN || 'zihongwei99@gmail.com';
const BREVO_SMTP_KEY = process.env.BREVO_SMTP_KEY || '';
const BREVO_FROM = process.env.BREVO_FROM || 'besteco.info@bestinc.com.hk';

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

// Cleanup old buckets every minute to prevent memory leak
setInterval(() => {
  const now = Date.now();
  const entriesToDelete: string[] = [];
  buckets.forEach((bucket, ip) => {
    if (bucket.resetAt < now) {
      entriesToDelete.push(ip);
    }
  });
  entriesToDelete.forEach((ip) => buckets.delete(ip));
}, 60_000);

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

// RFC 5322 simplified email regex: more robust validation
const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
const PHONE_RE = /^[\d\s+\-()]{6,20}$/;

function escape(s: string): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Validate email address thoroughly.
 * Returns { valid: boolean; error?: string }
 */
function validateEmail(email: string): { valid: boolean; error?: string } {
  const trimmed = String(email || '').trim();
  if (!trimmed) {
    return { valid: false, error: 'Email is required' };
  }
  if (trimmed.length > 254) {
    return { valid: false, error: 'Email exceeds max length (254 chars)' };
  }
  if (!EMAIL_RE.test(trimmed)) {
    return { valid: false, error: 'Invalid email format' };
  }
  const [localPart, domain] = trimmed.split('@');
  if (!localPart || localPart.length > 64) {
    return { valid: false, error: 'Invalid email local part' };
  }
  if (localPart.startsWith('.') || localPart.endsWith('.') || localPart.includes('..')) {
    return { valid: false, error: 'Invalid email format (dots)' };
  }
  return { valid: true };
}

// Build a single SMTP transporter for Brevo relay with validation
function buildBrevoTransport() {
  // Validate credentials exist
  if (!BREVO_SMTP_LOGIN || !BREVO_SMTP_KEY) {
    throw new Error('Brevo SMTP credentials not configured: missing login or key');
  }
  if (BREVO_SMTP_LOGIN.length > 254) {
    throw new Error('Brevo SMTP login exceeds max email length');
  }
  
  const loginValidation = validateEmail(BREVO_SMTP_LOGIN);
  if (!loginValidation.valid) {
    throw new Error(`Brevo SMTP login invalid: ${loginValidation.error}`);
  }

  return nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 465,
    secure: true, // implicit TLS
    auth: {
      user: BREVO_SMTP_LOGIN,
      pass: BREVO_SMTP_KEY,
    },
    tls: {
      rejectUnauthorized: true,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 12_000,
    logger: false, // Disable nodemailer's noisy logging to prevent credential leaks
    debug: false,
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS — same-origin / Vercel preview origins only
  const origin = req.headers.origin || '';
  const allowedOrigin =
    origin.endsWith('.vercel.app') ||
    origin === 'https://www.besteco.com.hk' ||
    origin === 'https://besteco.com.hk' ||
    origin === '';
  res.setHeader(
    'Access-Control-Allow-Origin',
    allowedOrigin ? origin || '*' : 'https://www.besteco.com.hk'
  );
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
    return res.status(400).json({ ok: false, error: 'Name too long (max 200)' });
  }
  
  // Use improved email validation
  const emailCheck = validateEmail(emailStr);
  if (!emailCheck.valid) {
    return res.status(400).json({ ok: false, error: emailCheck.error });
  }
  
  if (!PHONE_RE.test(phoneStr)) {
    return res.status(400).json({ ok: false, error: 'Invalid phone format (must be 6-20 chars)' });
  }
  if (messageStr.length > 5000) {
    return res.status(400).json({ ok: false, error: 'Message too long (max 5000)' });
  }
  if (typeStr.length > 100) {
    return res.status(400).json({ ok: false, error: 'Type too long (max 100)' });
  }

  const subject = `[BestEco Inquiry · ${typeStr || 'General'}] ${nameStr}`;
  const safe = (s: string) => escape(s);
  const html = `
    <h2 style="font-family:Helvetica,Arial,sans-serif;color:#0f2d26">New website inquiry</h2>
    <table style="border-collapse:collapse;font-family:Helvetica,Arial,sans-serif">
      <tr><td style="padding:6px 12px;color:#555">Name / Company</td><td style="padding:6px 12px"><b>${safe(nameStr)}</b></td></tr>
      <tr><td style="padding:6px 12px;color:#555">Phone</td><td style="padding:6px 12px"><a href="tel:${safe(phoneStr)}">${safe(phoneStr)}</a></td></tr>
      <tr><td style="padding:6px 12px;color:#555">Email</td><td style="padding:6px 12px"><a href="mailto:${safe(emailStr)}">${safe(emailStr)}</a></td></tr>
      <tr><td style="padding:6px 12px;color:#555">Type</td><td style="padding:6px 12px">${safe(typeStr || 'Unspecified')}</td></tr>
    </table>
    <h3 style="margin-top:24px;font-family:Helvetica,Arial,sans-serif;color:#0f2d26">Message</h3>
    <p style="white-space:pre-wrap;background:#f6f6f4;padding:16px;border-left:3px solid #3d9a60;font-family:Helvetica,Arial,sans-serif">${safe(messageStr)}</p>
    <p style="color:#888;font-size:12px;margin-top:32px;font-family:Helvetica,Arial,sans-serif">
      Auto-sent from besteco.com.hk · ${new Date().toISOString()}
    </p>
  `;
  const text = `New inquiry\nName: ${nameStr}\nPhone: ${phoneStr}\nEmail: ${emailStr}\nType: ${typeStr || 'Unspecified'}\n\n${messageStr}`;

  const recipients = [TO_EMAIL, TO_EMAIL_2, TO_EMAIL_TEST].filter(Boolean) as string[];
  const results: Record<string, unknown> = {};

  // ── Path A: Brevo HTTP API (primary) ────────────────────────────────────
  //    Serverless-friendly — no SMTP connection. Uses Brevo's transactional
  //    API at https://api.brevo.com/v3/smtp/email which can deliver to any
  //    address on the account, no onboarding-mode lock like Resend.
  
  // Validate sender email before attempting to send
  const senderEmailValidation = validateEmail(BREVO_SENDER_EMAIL);
  
  let brevoOk = false;
  if (BREVO_API_KEY && senderEmailValidation.valid) {
    try {
      // Add AbortController for timeout
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15_000);
      
      const brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': BREVO_API_KEY,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          sender: { name: BREVO_SENDER_NAME, email: BREVO_SENDER_EMAIL },
          to: [{ email: TO_EMAIL, name: 'BestEco Sales' }],
          cc: [
            { email: TO_EMAIL_2, name: 'Mrs Li' },
            { email: TO_EMAIL_TEST, name: 'Delivery Check' },
          ].filter((r) => r.email && validateEmail(r.email).valid),
          replyTo: { email: emailStr, name: nameStr },
          subject,
          htmlContent: html,
          textContent: text,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      
      const brevoJson: any = await brevoRes.json().catch(() => ({}));
      if (brevoRes.ok) {
        console.log('[api/contact] Brevo HTTP API OK →', {
          to: TO_EMAIL,
          messageId: brevoJson.messageId,
        });
        results.brevo = {
          ok: true,
          messageId: brevoJson.messageId,
          to: TO_EMAIL,
        };
        brevoOk = true;
      } else {
        console.error('[api/contact] Brevo HTTP API failed', brevoRes.status);
        results.brevo = {
          ok: false,
          status: brevoRes.status,
          error: brevoJson.message || brevoJson.code || 'Unknown error',
        };
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('[api/contact] Brevo HTTP API exception:', msg.substring(0, 100));
      results.brevo = { ok: false, error: msg.substring(0, 200) };
    }
  } else if (!BREVO_API_KEY) {
    results.brevo = { ok: false, error: 'BREVO_API_KEY not configured' };
  } else {
    results.brevo = { ok: false, error: `Sender email invalid: ${senderEmailValidation.error}` };
  }

  // ── Path A2: Brevo SMTP (secondary, only if HTTP key is missing) ───────
  if (!brevoOk && BREVO_SMTP_KEY) {
    try {
      const transporter = buildBrevoTransport();
      const info = await transporter.sendMail({
        from: `"${BREVO_SENDER_NAME}" <${BREVO_FROM}>`,
        to: TO_EMAIL,
        cc: [TO_EMAIL_2, TO_EMAIL_TEST].filter((e) => e && validateEmail(e).valid),
        replyTo: emailStr,
        subject,
        text,
        html,
      });
      console.log('[api/contact] Brevo SMTP OK →', {
        to: TO_EMAIL,
        messageId: info.messageId,
      });
      results.brevoSmtp = {
        ok: true,
        messageId: info.messageId,
        accepted: (info.accepted?.length ?? 0),
      };
      brevoOk = (info.accepted?.length ?? 0) > 0;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('[api/contact] Brevo SMTP failed:', msg.substring(0, 100));
      results.brevoSmtp = { ok: false, error: msg.substring(0, 200) };
    }
  } else if (BREVO_SMTP_KEY) {
    results.brevoSmtp = { ok: false, error: 'Skipped (HTTP transport succeeded)' };
  } else {
    results.brevoSmtp = { ok: false, error: 'BREVO_SMTP_KEY not configured' };
  }

  // ── Path B: Resend (fallback) ──────────────────────────────────────────
  let resendOk = false;
  if (!brevoOk) {
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        const resend = new Resend(apiKey);
        const resendReplyTo = RESEND_REPLY_TO_OVERRIDE || emailStr;
        
        // Validate reply-to email
        const replyToValidation = validateEmail(resendReplyTo);
        if (!replyToValidation.valid) {
          throw new Error(`Invalid reply-to email: ${replyToValidation.error}`);
        }
        
        // Add timeout for Resend API call
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15_000);
        
        const { data, error } = await Promise.race([
          resend.emails.send({
            from: RESEND_FROM,
            to: [RESEND_ACCOUNT_EMAIL],
            replyTo: resendReplyTo,
            subject,
            html,
            text,
          }),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Resend request timeout')), 14_900)
          ) as Promise<any>,
        ]);
        
        clearTimeout(timeout);
        
        if (error) {
          console.error('[api/contact] Resend error', error.message?.substring(0, 100));
          results.resend = { ok: false, error: error.message?.substring(0, 200) || String(error) };
        } else {
          console.log('[api/contact] Resend → OK', {
            to: RESEND_ACCOUNT_EMAIL,
            id: data?.id,
          });
          results.resend = { ok: true, id: data?.id };
          resendOk = true;
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error('[api/contact] Resend exception', msg.substring(0, 100));
        results.resend = {
          ok: false,
          error: msg.substring(0, 200),
        };
      }
    } else {
      results.resend = { ok: false, error: 'RESEND_API_KEY not configured' };
    }
  }

  // ── Path C: FormSubmit (last-resort, requires per-recipient activation) ─
  if (!brevoOk && !resendOk) {
    const formsubmitTargets = [TO_EMAIL, TO_EMAIL_2].filter((e) => e && validateEmail(e).valid);
    const formsubmitResults: Record<string, unknown> = {};
    for (const target of formsubmitTargets) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10_000);
        
        const fsRes = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(target)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              _subject: subject,
              name: nameStr,
              phone: phoneStr,
              email: emailStr,
              type: typeStr || 'General',
              message: messageStr,
              _captcha: 'false',
              _template: 'table',
              _autoresponse:
                'Thank you for contacting BestEco. We will respond within 1 business day.',
            }),
            signal: controller.signal,
          }
        );
        clearTimeout(timeout);
        
        const fsJson = await fsRes.json().catch(() => ({}));
        console.log('[api/contact] FormSubmit →', target, fsRes.status);
        formsubmitResults[target] = { ok: fsRes.ok, status: fsRes.status };
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error('[api/contact] FormSubmit error →', target, msg.substring(0, 100));
        formsubmitResults[target] = {
          ok: false,
          error: msg.substring(0, 200),
        };
      }
    }
    results.formsubmit = formsubmitResults;
  }

  // ── Final response ─────────────────────────────────────────────────────
  const anyOk = brevoOk || resendOk;
  const statusCode = anyOk ? 200 : 502;
  
  const summary = {
    brevo: (results.brevo as any)?.ok ?? false,
    brevoSmtp: (results.brevoSmtp as any)?.ok ?? false,
    resend: (results.resend as any)?.ok ?? false,
    formsubmit: results.formsubmit 
      ? Object.values(results.formsubmit).some((r: any) => r.ok === true)
      : false,
  };
  
  return res.status(statusCode).json({
    ok: anyOk,
    transport: brevoOk ? 'brevo-http' : resendOk ? 'resend' : 'formsubmit',
    received: true,
    summary,
  });
}
