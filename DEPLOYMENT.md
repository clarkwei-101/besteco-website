# BestEco Website — Deployment Guide

> Bio-based new materials corporate website. React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + i18next (15 languages).

**Live site:** https://besteco-website.vercel.app/
**Repository:** https://github.com/clarkwei101/besteco-website

---

## Tech Stack

- React 18 + TypeScript + Vite 5
- Tailwind CSS 3 + custom liquid-glass effects
- Framer Motion (animations)
- GSAP + Three.js (3D effects, opt-in)
- Lenis (smooth scroll)
- i18next (15 languages: zh-CN, en-US, ja-JP, ko-KR, fr-FR, de-DE, es-ES, pt-BR, ru-RU, ar-SA, zh-TW, vi-VN, th-TH, hi-IN, id-ID)
- react-helmet-async (SEO meta)

---

## Quick Start (Local Development)

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build → dist/
npm run preview      # preview production build locally
```

Build variants:
- `npm run dev` — development server
- `npm run build` — production
- `npm run build:staging` — staging
- `npm run build:production` — explicit production

---

## Deployment Workflow

### Environments

| Branch | Vercel Environment | URL |
|--------|--------------------|-----|
| `main` | Production | https://besteco-website.vercel.app/ |
| `develop` | Preview (auto) | https://besteco-website-git-develop...vercel.app |
| Pull Request | Preview (auto) | unique URL per PR, posted as comment |

### Recommended: Vercel GitHub Integration (no secrets required)

1. Go to https://vercel.com/dashboard
2. New Project → Import `clarkwei101/besteco-website`
3. Framework Preset: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Click **Deploy**

After first deploy, every push to GitHub auto-deploys:
- `main` branch → production
- other branches → preview
- PRs → preview URL posted to PR comment

### Alternative: GitHub Actions + Vercel CLI

If you prefer CI/CD via GitHub Actions (for status checks, multi-env, etc.):

1. Get Vercel token: https://vercel.com/account/tokens
2. In GitHub repo → Settings → Secrets and variables → Actions:
   - `VERCEL_TOKEN` — your token
3. (Optional) Run `vercel link` locally and push `.vercel/project.json` for `VERCEL_ORG_ID` / `VERCEL_PROJECT_ID`
4. Push to any branch — `.github/workflows/deploy.yml` runs:
   - TypeScript check + Build
   - PRs / develop → preview deploy
   - main → production deploy

---

## Branch Strategy

```
main          ← production (https://besteco-website.vercel.app)
  └── develop ← staging (preview URL)
        └── feature/xxx ← feature branch (preview URL)
```

Recommended daily workflow:

```bash
git checkout develop
git pull
git checkout -b feature/new-thing
# ... make changes ...
git add -A
git commit -m "feat: new thing"
git push -u origin feature/new-thing
# Open PR on GitHub → auto-preview deploys
# After review, merge to develop → auto-staging deploy
# After QA, merge develop → main → auto-production deploy
```

---

## Project Structure

```
besteco-website/
├── public/media/          # images, videos
├── src/
│   ├── components/        # all React components
│   │   ├── Navbar.tsx     # fixed top nav (only nav)
│   │   ├── Hero.tsx       # first screen
│   │   ├── About.tsx
│   │   ├── Capabilities.tsx
│   │   ├── Advantages.tsx
│   │   ├── Partners.tsx
│   │   ├── News.tsx
│   │   ├── CaseStudies.tsx
│   │   ├── Certificates.tsx
│   │   ├── FAQ.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── LiveChat.tsx
│   │   ├── ScrollToTop.tsx
│   │   └── CarbonCalculator.tsx
│   ├── i18n/
│   │   ├── index.ts       # i18n config
│   │   └── locales/       # 15 language JSON files
│   ├── context/           # React contexts (ThemeContext)
│   ├── content.ts         # static content config
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/workflows/     # CI/CD pipelines
├── vercel.json            # Vercel config
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## Section IDs and Navbar Mapping

Section IDs MUST match Navbar href values exactly.

| Section | File | ID | Navbar href |
|---------|------|-----|-------------|
| About | About.tsx | `about` | `#about` |
| Products | Capabilities.tsx | `products` | `#products` |
| Advantages | Advantages.tsx | `advantages` | `#advantages` |
| Partners | Partners.tsx | `partners` | `#partners` |
| News | News.tsx | `news` | `#news` |
| Certificates | Certificates.tsx | `certificates` | `#certificates` |
| FAQ | FAQ.tsx | `faq` | `#faq` |
| Contact | Contact.tsx | `contact` | `#contact` |

All sections use `scroll-mt-20` so anchored jumps account for the fixed Navbar.

---

## i18n: Adding a New Language

1. Create `src/i18n/locales/<code>.json` (e.g. `it-IT.json`)
2. Copy `en-US.json` as starting point
3. Translate values (keep keys identical)
4. Add the language to `src/i18n/index.ts` → `languages` array:
   ```ts
   { code: 'it-IT', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' }
   ```
5. Rebuild + deploy

---

## Performance

- Bundle size: ~486KB JS (gzip 162KB) — Framer Motion + Three.js optional
- Lazy loading: `FadingVideo`, `ThreeScene`, `LiveChat` all lazy-loaded
- Image optimization: serve as WebP / AVIF where possible
- Fonts: preconnect to Google Fonts in `index.html`

---

## SEO

- Per-language `<html lang>` set dynamically by i18next
- `<SeoMeta />` component sets per-page title/description/OG tags
- Sitemap: generate via Vercel plugin (TODO)
- robots.txt: served from `public/robots.txt`

---

## License

© 2025 BestEco Industrial Chain (Shenzhen) Co., Ltd. — All rights reserved.