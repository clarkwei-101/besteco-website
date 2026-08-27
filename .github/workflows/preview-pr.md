# Pull Request Preview

## Purpose
Every PR against `main` automatically gets a Vercel preview URL.

## Required GitHub Secrets (only if NOT using Vercel GitHub App)
- `VERCEL_TOKEN` — from https://vercel.com/account/tokens
- `VERCEL_ORG_ID` — from `.vercel/project.json` after `vercel link`
- `VERCEL_PROJECT_ID` — from `.vercel/project.json`

## Vercel GitHub App (Recommended)
Settings -> Git -> Connect Git Repository -> Authorize

After authorization, deploys happen automatically on every push.