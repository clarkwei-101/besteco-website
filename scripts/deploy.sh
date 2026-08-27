#!/usr/bin/env bash
# ============================================================================
# BestEco Website — One-Click Deploy Script
# ============================================================================
# What this does:
#   1. Pushes current commit to GitHub (main + develop branches)
#   2. Creates / updates `develop` branch (used for staging)
#   3. Triggers Vercel deployment via the GitHub App (automatic)
#
# Prerequisites:
#   • git is configured with a GitHub credential (token or SSH)
#   • Vercel GitHub App already connected to the repo
#     (https://vercel.com/dashboard → Integrations → GitHub)
#
# Usage:
#   chmod +x scripts/deploy.sh
#   ./scripts/deploy.sh                  # push to main (production)
#   ./scripts/deploy.sh staging          # push to develop (staging)
# ============================================================================

set -e

BRANCH=${1:-production}

echo "============================================================"
echo " BestEco Website — Deploy"
echo "============================================================"
echo ""
echo "Target branch: $BRANCH"
echo ""

# Check git status
if [ -n "$(git status --porcelain)" ]; then
  echo "❌ Working tree has uncommitted changes."
  echo "   Run: git add -A && git commit -m 'your message'"
  exit 1
fi

# Staging deploy → develop branch
if [ "$BRANCH" = "staging" ]; then
  echo "→ Switching to develop branch..."
  git checkout develop 2>/dev/null || git checkout -b develop
  git merge main --no-ff -m "Merge main into develop for staging deploy" || true
  echo "→ Pushing to origin/develop..."
  git push -u origin develop
  echo ""
  echo "✓ Staging deploy triggered."
  echo "  URL: https://vercel.com/dashboard → besteco-website → Deployments"
  exit 0
fi

# Production deploy → main branch
echo "→ Pushing to origin/main..."
git push -u origin main

echo ""
echo "============================================================"
echo " ✓ Deploy triggered."
echo "============================================================"
echo ""
echo "Next steps:"
echo "  • Open Vercel dashboard to monitor the build:"
echo "    https://vercel.com/dashboard"
echo "  • Production URL:"
echo "    https://besteco-website.vercel.app/"
echo ""