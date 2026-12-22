#!/usr/bin/env bash
# Cloudflare Pages build: package the static storefront into dist/.
#
# Cloudflare dashboard settings (one-time):
#   Root directory:  maneshkumarcommissionagent
#   Build command:   bash build.sh
#   Build output:    dist
#
# Allowlist copy on purpose: the repo root also holds Supabase Edge Functions
# (functions/), the catalog data pipeline (data/, *.py), tests/, SQL and docs.
# None of that may ship to Pages — functions/ in particular would be mistaken
# for Cloudflare Pages Functions. Supabase deploys stay as in DEPLOY_BACKEND.md.
set -euo pipefail
cd "$(dirname "$0")"
shopt -s nullglob

rm -rf dist
mkdir -p dist

for f in *.html *.js *.css *.svg *.webmanifest *.txt *.xml \
         *.png *.jpg *.jpeg *.webp *.gif *.ico \
         _headers _redirects; do
  cp "$f" dist/
done

if [ -d img ]; then
  mkdir -p dist/img
  cp -R img/. dist/img/
fi

echo "dist/ ready:"
ls dist/ | head -n 40
