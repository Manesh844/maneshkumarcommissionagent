// Manesh Kumar Commission Agent — payment gateway WEBHOOK / LISTENER Edge Function
// Deploy:  supabase functions deploy payment-webhook --no-verify-jwt
// Secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, WEBHOOK_SECRET (HMAC path ke liye)
//
// Gateway webhook / LISTENER URL (yehi URL bank ko dena hai):
//   https://vneknnmhnbkltkhihbok.supabase.co/functions/v1/payment-webhook
//
// Do tarah ki requests yahan aati hain:
//   A) Bank Alfalah APG listener — APG POST karta hai  ?url=<OrderStatus URL>
//      (aur wo URL bankalfalah.com ka hota hai). Hum us URL ko GET kar ke
//      final status parhte hain, 200 ack dete hain taake bank retry band kare.
//      Detail: PAYMENT_BANK_ALFALAH_URLS.md
//   B) Signature wala generic webhook — JSON body + `x-signature` HMAC
//      (WEBHOOK_SECRET). Gateway-neutral mapping neeche hai.
//
// 2026-12-21 FIX — "BOOT_ERROR: Function failed to start":
//   Pehle yahan `import { createClient } from "https://esm.sh/@supabase/supabase-js@2"`
//   tha. Edge runtime boot ke waqt woh remote module load nahi kar pa raha tha,
//   is liye function start hi nahi hota tha (browser me BOOT_ERROR / 500).
//   Ab koi external import NAHI — Supabase REST/RPC seedha `fetch()` se call hota
//   hai. Boot fast + deterministic, aur koi third-party CDN dependency nahi.
//
// Audit fixes vs v1:
//  #11  amount record hota hai AUR order total se match hota hai; mismatch =
//       payment verify NAHI hoti (Rs.10 bhej kar Rs.10,000 ka order paid nahi).
//  #12  HMAC comparison constant-time hai (double-HMAC), `!==` nahi.
//  #10  Wildcard CORS hata diya — webhook server-to-server hai.
//  #13  stock release sirf service_role se (_release_order_stock RPC).
//
// Baaki guarantees: signature verify, idempotent pending→verified,
// order status kabhi customer ke browser se set nahi hota.

// ---------- helpers ----------
function webhookCors(): Record<string, string> {
  return { "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
}

function json(body: unknown, status: number, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

async function hmacSha256(secret: string, msg: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const b = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}

// Issue #12 fix: constant-time comparison for HMAC signatures.
// Length pehle compare karna leak karta hai, isliye dono ko fixed-size
// HMAC digest ke through dobara pass karte hain (double-HMAC trick).
async function timingSafeEqual(a: string, b: string): Promise<boolean> {
  const nonce = crypto.randomUUID();
  const [ha, hb] = await Promise.all([hmacSha256(nonce, a), hmacSha256(nonce, b)]);
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha.charCodeAt(i) ^ hb.charCodeAt(i);
  return diff === 0;
}

// ---------- Supabase REST (fetch-based — koi library import nahi) ----------
function supaUrl(): string {
  return (Deno.env.get("SUPABASE_URL") || "").replace(/\/+$/, "");
}
function supaKey(): string {
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
}
function svcHeaders(): Record<string, string> {
  const k = supaKey();
  return {
    apikey: k,
    authorization: `Bearer ${k}`,
    "content-type": "application/json",
    accept: "application/json",
  };
}

async function rpc(
  name: string,
  args: Record<string, unknown>,
): Promise<{ data: unknown; error: string | null }> {
  const base = supaUrl();
  if (!base || !supaKey()) return { data: null, error: "supabase not configured" };
  try {
    const r = await fetch(`${base}/rest/v1/rpc/${encodeURIComponent(name)}`, {
      method: "POST",
      headers: svcHeaders(),
      body: JSON.stringify(args),
    });
    const text = await r.text();
    if (!r.ok) return { data: null, error: `rpc ${name} http ${r.status}: ${text.slice(0, 200)}` };
    return { data: text ? JSON.parse(text) : null, error: null };
  } catch (e) {
    return { data: null, error: `rpc ${name} failed: ${String(e).slice(0, 200)}` };
  }
}

async function patchOrder(
  filter: string,
  patch: Record<string, unknown>,
): Promise<{ error: string | null }> {
  const base = supaUrl();
  if (!base || !supaKey()) return { error: "supabase not configured" };
  try {
    const r = await fetch(`${base}/rest/v1/nukto_orders?${filter}`, {
      method: "PATCH",
      headers: { ...svcHeaders(), prefer: "return=minimal" },
      body: JSON.stringify(patch),
    });
    if (!r.ok) return { error: `patch orders http ${r.status}: ${(await r.text()).slice(0, 200)}` };
    return { error: null };
  } catch (e) {
    return { error: `patch orders failed: ${String(e).slice(0, 200)}` };
  }
}

// ---------- BANK ALFALAH APG LISTENER ----------
// APG ka contract: listener par POST aata hai jisme `url` parameter = bank ka
// OrderStatus URL. Us URL ko GET karne par final status milta hai.
// SSRF se bachne ke liye sirf yeh 2 host allow hain (https only) — user/browser
// kabhi bhi is branch se kisi random URL ko fetch nahi karwa sakta.
const APG_HOSTS = new Set(["payments.bankalfalah.com", "sandbox.bankalfalah.com"]);

// APG "JSON" kabhi proper JSON hota hai, kabhi `{ ResponseCode = "00", ... }`
// style pseudo-JSON — dono parhne ke liye JSON pehle, phir key=value regex.
function apgParse(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    const j = JSON.parse(text);
    for (const [k, v] of Object.entries(j)) out[k] = String(v);
    if (Object.keys(out).length) return out;
  } catch { /* niche regex */ }
  const re = /([A-Za-z_][A-Za-z0-9_]*)\s*[=:]\s*"?([^",}\r\n]*)"?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) out[m[1]] = m[2].trim();
  return out;
}

async function alfalahListener(statusUrl: string, cors: Record<string, string>) {
  let u: URL;
  try {
    u = new URL(statusUrl);
  } catch {
    return json({ ok: false, error: "bad url" }, 400, cors);
  }
  if (u.protocol !== "https:" || !APG_HOSTS.has(u.hostname.toLowerCase())) {
    return json({ ok: false, error: "untrusted status url" }, 400, cors);
  }
  const apgOrder = decodeURIComponent(u.pathname.split("/").filter(Boolean).pop() || "");
  let text = "";
  try {
    const r = await fetch(u.toString(), { method: "GET", headers: { accept: "application/json" } });
    text = await r.text();
  } catch {
    return json({ ok: false, error: "bank unreachable", apg_order: apgOrder }, 502, cors);
  }
  const s = apgParse(text);
  const code = String(s.ResponseCode || s.responseCode || s.RC || "").trim();
  const tStatus = String(s.TransactionStatus || s.status || s.TS || "").trim();
  const desc = String(s.Description || s.description || s.RD || "").trim();
  const paid = code === "00" && /paid|success|approved/i.test(`${tStatus} ${desc}`);

  // NOTE (owner action): APG order id ko hamare order se jodna baqi hai
  // (`advance_ref`) aur amount ke baghair `_mark_paid` jaan boojh kar call NAHI
  // hota — warna "amount verify kiye baghair paid" wala hole khul jata hai.
  // Us waqt tak yeh branch sirf ACK + log karti hai; confirmation admin panel se
  // manual hoti hai (jaisa aaj hai).
  console.log("APG IPN", JSON.stringify({
    apgOrder, code, tStatus, desc, paid, at: new Date().toISOString(),
  }));

  // 200 = "mil gaya, dobara na bhejo" — bank ka retry loop band ho jata hai.
  return json({ ok: true, received: true, apg_order: apgOrder, status: tStatus || code, paid }, 200, cors);
}

// ---------- request handler ----------
Deno.serve(async (req) => {
  const cors = webhookCors();
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST" && req.method !== "GET") {
    return json({ ok: false, error: "method not allowed" }, 405, cors);
  }
  try {
    // ---- (A) Bank Alfalah APG listener: POST/GET ?url=<bank OrderStatus URL> ----
    const self = new URL(req.url);
    const ipnUrl = self.searchParams.get("url") || self.searchParams.get("orderStatusURL") || "";
    if (ipnUrl) return await alfalahListener(ipnUrl, cors);

    // Browser se URL kholne par (GET, koi param nahi) friendly JSON — 405 nahi,
    // taake owner/gateway verification me "URL zinda hai" saaf nazar aaye.
    if (req.method === "GET") {
      return json({
        ok: true,
        service: "payment-webhook",
        ready: true,
        usage: "Bank Alfalah APG listener: POST ?url=<bank OrderStatus URL>",
      }, 200, cors);
    }

    // ---- (B) signed JSON webhook (HMAC via x-signature) ----
    const raw = await req.text();
    const sig = req.headers.get("x-signature") || "";
    const secret = Deno.env.get("WEBHOOK_SECRET") || "";
    if (!secret) return json({ ok: false, error: "not configured" }, 500, cors);
    const expect = await hmacSha256(secret, raw);
    if (!await timingSafeEqual(sig, expect)) {
      return json({ ok: false, error: "invalid signature" }, 401, cors);
    }

    const body = JSON.parse(raw);
    // ---- gateway-neutral mapping (EasyPaisa keys yahan add karo) ----
    const ref = String(body.reference || body.order_id || body.merchant_reference || "");
    const status = String(body.status || body.result || "").toLowerCase();
    // amount: gateway jo asal paisa confirm kar raha hai
    const amount = Number(
      body.amount ?? body.paid_amount ?? body.transaction_amount ?? body.txnAmount ?? NaN,
    );
    const txnRef = String(body.txn_id || body.transaction_id || ref);
    if (!ref) return json({ ok: false, error: "missing reference" }, 400, cors);

    const paidList = ["paid", "success", "successful", "captured", "verified", "0000"];
    const failedList = ["failed", "cancelled", "canceled", "expired", "timeout", "declined"];

    if (paidList.includes(status)) {
      if (!Number.isFinite(amount)) {
        // Bina amount ke verify karna = issue #11. Reject, manual review.
        return json({ ok: false, error: "missing amount; not verified" }, 400, cors);
      }
      // _mark_paid: row lock + amount == order.total check + idempotent
      const { data, error } = await rpc("_mark_paid", {
        p_oid: ref, p_amount: amount, p_ref: txnRef,
      });
      if (error) return json({ ok: false, error }, 502, cors);
      const res = (data || {}) as Record<string, unknown>;
      if (data && res.ok === false) {
        // amount mismatch ya order missing → 409, gateway retry kar sakta hai
        return json({ ok: false, reason: res.reason }, 409, cors);
      }
      return json({ ok: true, ...res }, 200, cors);
    }

    if (failedList.includes(status)) {
      // stock hold release + order cancel (idempotent, internal function)
      const rel = await rpc("_release_order_stock", { p_oid: ref });
      if (rel.error) return json({ ok: false, error: rel.error }, 502, cors);
      await patchOrder(
        `id=eq.${encodeURIComponent(ref)}&payment_status=eq.pending`,
        { payment_status: "failed" },
      );
      return json({ ok: true }, 200, cors);
    }
    return json({ ok: true, ignored: status }, 200, cors);
  } catch (err) {
    console.error("payment-webhook error", String(err));
    return json({ ok: false, error: "Something went wrong." }, 500, cors);
  }
});
