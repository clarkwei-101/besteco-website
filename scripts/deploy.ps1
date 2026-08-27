#!/usr/bin/env pwsh
# ============================================================================
# BestEco Website — One-Click Deploy Script (Windows PowerShell)
# ============================================================================
# Usage:
#   .\scripts\deploy.ps1                  # push to main (production)
#   .\scripts\deploy.ps1 staging          # push to develop (staging)
# ============================================================================

param(
  [string]$Target = "production"
)

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host " BestEco Website — Deploy" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Target: $Target" -ForegroundColor Yellow
Write-Host ""

# Check git status
$status = git status --porcelain
if ($status) {
  Write-Host "❌ Working tree has uncommitted changes:" -ForegroundColor Red
  Write-Host $status
  Write-Host ""
  Write-Host "Run: git add -A && git commit -m 'your message'" -ForegroundColor Yellow
  exit 1
}

# Staging deploy
if ($Target -eq "staging") {
  Write-Host "→ Switching to develop branch..." -ForegroundColor Cyan
  git checkout develop 2>$null
  if ($LASTEXITCODE -ne 0) {
    git checkout -b develop
  }
  git merge main --no-ff -m "Merge main into develop for staging deploy"
  Write-Host "→ Pushing to origin/develop..." -ForegroundColor Cyan
  git push -u origin develop
  Write-Host ""
  Write-Host "✓ Staging deploy triggered." -ForegroundColor Green
  exit 0
}

# Production deploy
Write-Host "→ Pushing to origin/main..." -ForegroundColor Cyan
git push -u origin main
Write-Host ""
Write-Host "============================================================" -ForegroundColor Green
Write-Host " ✓ Production deploy triggered." -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  • Open Vercel dashboard to monitor the build:"
Write-Host "    https://vercel.com/dashboard"
Write-Host "  • Production URL:"
Write-Host "    https://besteco-website.vercel.app/"
Write-Host ""