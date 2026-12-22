/* Cloudflare Pages advanced-mode worker (deployed as dist/_worker.js by build.sh).
 *
 * One codebase serves two brands by HOSTNAME (see BRAND_HOSTS in app.js):
 *   nukto.shop / www.nukto.shop -> nukto.html shell (Nukto.Shop / Lemon)
 *   every other host            -> index.html shell (Manesh Kumar Commission Agent)
 * Vercel did this with host-conditional rewrites in vercel.json; Cloudflare
 * Pages _redirects has no host condition, so this worker does the routing.
 * It changes nothing else: static assets pass straight through to ASSETS.
 *
 * NOTE: this file must live at the root of the Pages OUTPUT (dist/_worker.js).
 * The repo's functions/ directory is Supabase Edge Functions (see
 * DEPLOY_BACKEND.md) and is deliberately NOT copied into dist by build.sh,
 * so there is no clash with Pages Functions.
 */
"use strict";

const NUKTO_HOSTS = new Set(["nukto.shop", "www.nukto.shop"]);

/* Same security headers as _headers, applied to shell responses so the CSP
 * is present even when a shell is served through this worker. */
const SECURITY_HEADERS = {
  "Content-Security-Policy": "default-src 'self'; base-uri 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'self'; upgrade-insecure-requests; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://hhcnewapp.blr1.cdn.digitaloceanspaces.com https://hhcnewapp.blr1.digitaloceanspaces.com https://hhcdropshipping.b-cdn.net; media-src 'self' blob: https://hhcnewapp.blr1.cdn.digitaloceanspaces.com https://hhcnewapp.blr1.digitaloceanspaces.com https://hhcdropshipping.b-cdn.net; connect-src 'self' https://vneknnmhnbkltkhihbok.supabase.co wss://vneknnmhnbkltkhihbok.supabase.co https://api.brevo.com; font-src 'self' data:; form-action 'self'; worker-src 'self'",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "geolocation=(), camera=(), microphone=(), payment=(), usb=(), midi=(), magnetometer=(), accelerometer=(), gyroscope=(), display-capture=(), browsing-topics=(), interest-cohort=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Cross-Origin-Opener-Policy": "same-origin",
  "X-XSS-Protection": "1; mode=block",
};

function hasFileExtension(pathname) {
  // "/catalog.js", "/img/bag-nukto.svg" are assets; "/", "/admin", "/products" are pages/routes.
  const last = pathname.slice(pathname.lastIndexOf("/") + 1);
  return last.indexOf(".") > 0;
}

async function serveAsset(env, request, assetPath) {
  const url = new URL(assetPath, request.url);
  const res = env.ASSETS
    ? await env.ASSETS.fetch(new Request(url, request))
    : await fetch(new Request(url, request));
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Admin panel: /admin (any host) serves the mkca shell; app.js jumps to #admin.
    if (path === "/admin" || path === "/admin/" || path.startsWith("/admin/")) {
      return serveAsset(env, request, "/index.html");
    }

    if (NUKTO_HOSTS.has(url.hostname.toLowerCase())) {
      if (path === "/robots.txt") return serveAsset(env, request, "/robots-nukto.txt");
      // Every page route on nukto.shop gets the Nukto shell (was a Vercel host rewrite).
      if (!hasFileExtension(path)) return serveAsset(env, request, "/nukto.html");
    }

    // Everything else (all hosts): static assets as-is.
    return env.ASSETS ? env.ASSETS.fetch(request) : fetch(request);
  },
};
