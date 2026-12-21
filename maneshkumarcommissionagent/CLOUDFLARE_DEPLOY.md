# Cloudflare Pages deployment

This repository's production storefront is served from this directory.

- Production branch: `main`
- Cloudflare Pages project: `maneshkumarcommissionagent`
- Root directory: `maneshkumarcommissionagent`
- Build output: `dist`
- Build: static asset packaging only; no npm dependencies or application compilation.

The Pages build packages the static storefront and preserves the security headers and route redirects from `vercel.json`. The repository's `functions/` directory contains **Supabase Edge Functions**, not Cloudflare Pages Functions. The Cloudflare build temporarily renames that directory in its build workspace and excludes it from the static deployment. Keep deploying those functions to Supabase as documented in `DEPLOY_BACKEND.md`; payment, checkout, admin-auth, password-reset, and storefront-sync backends are not migrated to Cloudflare by this Pages deployment.

Secrets and database configuration remain in Supabase. Never put service-role keys or gateway secrets in this repository or static assets.
