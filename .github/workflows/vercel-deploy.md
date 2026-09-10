name: Vercel GitHub Integration

# This file is a reference. The actual deployment uses Vercel's native
# GitHub integration (Settings -> Git -> Connect Repository).
#
# After connecting, every push to:
#   - main branch  -> Production deployment
#   - other branches -> Preview deployment
#   - pull requests -> Preview deployment (with comment on PR)
#
# No secrets are required when using this approach — Vercel handles
# authentication via the GitHub App.
#
# If you prefer the CLI-based approach, see deploy.yml which requires
# the VERCEL_TOKEN secret.