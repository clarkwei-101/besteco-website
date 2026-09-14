# Staging vs Production Workflow — Test on Localhost

> **Hard rule**: every change is verified on `localhost:3000` (test server)
> before it is pushed to `origin/main` (production). The agent must never push
> to production without explicit user confirmation.

---

## Environments

| Environment | URL | Purpose | Deploy trigger |
|---|---|---|---|
| **测试服 (Test)** | `http://localhost:3000` | Verify changes locally | `./scripts/dev-test.sh start` |
| **正式服 (Production)** | `https://besteco-website.vercel.app` | Live site for users | `git push origin main` (after user OK) |

There is **no remote staging environment**. The test server is the developer's
local Vite dev server. Vercel preview deployments (auto-created on every push
to non-main branches) can be used as a second layer of verification if needed.

---

## Standard flow

```bash
# 1. Make your edits
$EDITOR api/contact.ts
$EDITOR src/components/Contact.tsx
...

# 2. Start the test server
./scripts/dev-test.sh start
# → http://localhost:3000

# 3. Verify in browser / curl
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/    # 200
# open http://localhost:3000 manually

# 4. Stop when you're done
./scripts/dev-test.sh stop
```

## Promoting to production

**Only after the user says "迭代到正式服" / "deploy to production" / "上线":**

```bash
git add -A
git commit -m "feat: ..."
git push origin main
# → Vercel auto-deploys in ~30s
# → https://besteco-website.vercel.app
```

---

## Why localhost (and not a remote staging server)

- **Zero cost** — no second Vercel project, no extra env vars to keep in sync.
- **Zero latency** — instant reload, no waiting for a preview build.
- **Friction-free** — runs offline; useful when working without good network.
- **Honest** — the user verifies in the same environment they will be testing
  in, on the same machine. No surprises.

---

## Pre-flight checklist (before asking the user to ship)

- [ ] Page loads without console errors on `http://localhost:3000`
- [ ] All 15 languages still switch correctly
- [ ] Contact form submits and shows success
- [ ] Theme toggle works (dark/light)
- [ ] No `process.env` references in client-side code that would break
- [ ] No hardcoded secrets (use `osxkeychain` credential helper)
- [ ] Build still passes: `npm run build`
- [ ] Lint / typecheck clean

---

## Rollback

If production breaks after a push:

```bash
# Option A — revert the commit
git revert HEAD
git push origin main

# Option B — fast-forward to a known-good commit
git reset --hard <good-commit-sha>
git push --force-with-lease origin main
```

In the Vercel dashboard, you can also promote an older deployment to production
with one click (Deployments → ⋯ → Promote to Production).

---

## Quick reference

| Command | What it does |
|---|---|
| `./scripts/dev-test.sh start` | Launch test server on :3000 |
| `./scripts/dev-test.sh stop` | Kill anything on :3000 |
| `./scripts/dev-test.sh status` | Is :3000 listening? |
| `./scripts/dev-test.sh logs` | Tail the dev server log |
| `npm run dev` | Same as start (manual, no PID tracking) |
| `npm run build` | Type-check + production build (dist/) |
| `npm run preview` | Serve dist/ locally on :4173 (smoke-test the build) |
| `git push origin main` | **Only after user OK** — deploys to Vercel |
