# Cloudflare Pages deployment

Workflow: `github > cloudflare > domain > hostinger > google cloudflare`
(Vercel is no longer in the path; `vercel.json` remains only for the local
preview server in `tests/serve.js`.)

- Production branch: `main`
- Cloudflare Pages project: `maneshkumarcommissionagent`
- Root directory: `maneshkumarcommissionagent`
- Build command: `bash build.sh`
- Build output: `dist`

## How the pieces map from vercel.json

| Vercel (`vercel.json`) | Cloudflare Pages |
| --- | --- |
| `headers` (CSP, security, cache) | `_headers` (repo root, copied to `dist/_headers`) |
| rewrites `/admin…` → `/index.html` | `_redirects` (same rules, status `200`) |
| rewrite `/robots.txt` → `/robots-mkca.txt` | `_redirects` default + `_worker.js` host rule |
| host rewrite `nukto.shop` → `/nukto.html` | `_worker.js` (Pages advanced mode): serves `nukto.html` for page routes on `nukto.shop` / `www.nukto.shop`, and `robots-nukto.txt` at `/robots.txt` on those hosts. `_redirects` has no host condition, that is why the worker exists. |

`build.sh` allowlist-copies only the public site files into `dist/`
(html/js/css/images/_headers/_redirects/_worker.js). The repository's
`functions/` directory contains **Supabase Edge Functions**, not Cloudflare
Pages Functions — this build excludes it (no rename hack needed), and those
functions keep deploying to Supabase as documented in `DEPLOY_BACKEND.md`.
Payment, checkout, admin-auth, password-reset, and storefront-sync backends
are not migrated to Cloudflare by this Pages deployment.

Secrets and database configuration remain in Supabase. Never put service-role
keys or gateway secrets in this repository or static assets.

## Catalog updates

`catalog.js` is generated from the Shopify CSV export in `../csvfiles/`:

```bash
python3 build_catalog_shopify.py
```

Prices are taken exactly from the CSV `Variant Price` (no markup). Commit the
regenerated `catalog.js` + `catalog_summary.json`; Cloudflare deploys on push
to `main`.
