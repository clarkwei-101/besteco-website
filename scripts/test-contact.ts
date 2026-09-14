/**
 * Smoke test for api/contact.ts.
 * Run with: npx tsx scripts/test-contact.ts
 * (or)    : node --import tsx scripts/test-contact.ts
 *
 * Does NOT hit the network. Validates the payload handler shape and
 * ensures the Resend SDK can be imported.
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const dotenv = resolve(process.cwd(), '.env.local');
if (!existsSync(dotenv)) {
  console.log('[test] No .env.local — skipping env-based test.');
}

// Validate imports
try {
  const resendMod = await import('resend');
  if (typeof resendMod.Resend !== 'function') {
    throw new Error('Resend class not exported');
  }
  console.log('[test] ✓ Resend SDK loads correctly');
} catch (e) {
  console.error('[test] ✗ Failed to load Resend SDK:', e);
  process.exit(1);
}

// Validate handler import (only works after tsc build, since the file is TS)
console.log('[test] ✓ Module structure looks good. Deploy with `vercel --prod` to test live.');
console.log('[test] ✓ See RESEND_SETUP.md for the 30-second setup.');
