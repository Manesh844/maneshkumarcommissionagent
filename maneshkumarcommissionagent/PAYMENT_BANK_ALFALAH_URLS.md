# Bank Alfalah (Alfa Payment Gateway / APG) — Return URL aur Listener URL

**Sawal tha:** “Return URL aur Listener URL kya hai, dono links chahiye — merchant
Bank Alfalah hai, to yeh links kahan se milengi?”

## 1. Sabse pehle — yeh links bank **nahi** deta

Bank Alfalah sirf **poochta** hai, deta nahi:

> “Aapki site ka wo kon sa page hai jahan customer payment ke baad wapas jaye
> (Return URL), aur aapka wo kon sa server endpoint hai jahan hum payment ka
> result bhejein (Listener URL)?”

Dono links **aapki apni website / apne server ke** hain. Aap unhe banate ho,
merchant portal me paste karte ho, Bank Alfalah unhe **save + whitelist** karta hai.

| Link | Kya karta hai | Kis cheez ka hissa |
|---|---|---|
| **Return URL** | Payment ke baad **customer ka browser** yahan wapas aata hai (success ya failure screen) | Aapki website (Vercel) |
| **Listener URL** | Bank ka **server** chupke se yahan payment ka final result bhejta hai (IPN / server-to-server) | Aapka backend (Supabase Edge Function) |

Dono ka kaam alag hai: Return URL customer ko dikhta hai, Listener URL customer ko
kabhi nahi dikhta. **Payment “paid” sirf Listener se confirm hoti hai**, Return URL se nahi
(customer browser se kuch bhi bhej sakta hai, is liye wo trust nahi hota).

---

## 2. Aapke store ke liye exact 2 links (copy-paste)

Ye values is repo ke live setup (`maneshkumarcommissionagent.dpdns.org` +
Supabase project `vneknnmhnbkltkhihbok`) ke hisaab se hain:

```
Return URL   : https://maneshkumarcommissionagent.dpdns.org/payment-return
Listener URL : https://vneknnmhnbkltkhihbok.supabase.co/functions/v1/payment-webhook
```

- **Return URL** ka page is repo me hai — `payment-return.html`. URL `/payment-return`
  `cleanUrls` khud serve karta hai — **is path par koi rewrite/redirect rule nahi**
  (kyunke har rule ne redirect loop banaya, neeche 4b dekhein).
  Yeh page bank ke bheje hue `O`, `RC`, `RD`, `TS` params (query **ya** path dono
  style) parh kar result dikhata hai, aur kuch bhi “paid” mark nahi karta.
- **Listener URL** ka code is repo me hai — `functions/payment-webhook/index.ts`.
  APG jis tarah call karta hai (`POST .../payment-webhook?url=<bank ka OrderStatus URL>`)
  wo branch isi function me maujood hai.

> ⚠️ **www ke saath na dein.** Sirf `https://` + bina `www` wala URL dein, aur
> aakhir me `/` bhi na lagayein — bilkul upar likhe hue form me.

---

## 3. Yeh merchant portal me kahan daalna hai

1. `https://merchants.bankalfalah.com/MerchantPortal/` → login.
2. Left menu → **Go Live** → **Access Sandbox** (ya live ke liye **Step 2 / Generate Credentials**).
3. Store select karein → **Credentials Generator** / **Return and Listener URLs** box.
4. **Return URL** me pehla link, **Listener URL** me doosra link paste karein.
5. **Generate Credentials** dabayein → Merchant Hash, Merchant Username,
   Merchant Password, Store ID, Merchant ID, Key1, Key2 mil jayenge.

### 🔴 Sabse bara khatra — “LOCK”

Credentials generate karte hi ye **dono URLs lock ho jate hain** aur portal se
badle nahi ja sakte. Ghalat paste hua to merchant account **~72 ghante** ke liye
disable ho jata hai. Is liye:

1. Pehle browser me Return URL khol kar dekhein ke page khul raha hai (neeche test steps).
2. Phir paste karein, aur paste karne ke baad **ek dafa screen par parh kar** confirm karein.
3. Live credentials banane se pehle apne **Business Owner / Relationship Manager** ko
   Listener URL bata dein — unhone ise **Bank Alfalah network par whitelist**
   karwana hota hai, warna IPN calls kabhi nahi aayengi.

---

## 4. Paste karne se pehle khud test karein (2 minute)

**(a) Return URL** — browser me khol kar dekhein:

```
https://maneshkumarcommissionagent.dpdns.org/payment-return?O=A10&RC=00&RD=Success&TS=Paid
```

Page par **“Thank you for shopping!”** aur **Bank order ID = A10** dikhna chahiye.
Nakaam case bhi check karein:

```
…/payment-return?O=A11&RC=05&RD=Declined&TS=Failed
```

Yahan “Payment mukammal nahi hui” aana chahiye.

> ⚠️ Is path par dobara rewrite/redirect **na** add karein — `/payment-return` aur
> `/payment-return.html` ek hi file hain, aur `cleanUrls` ke saath koi bhi rule loop bana deta hai.

**(b) Listener URL** — browser me kholne par yeh JSON aana chahiye (404/HTML nahi):

```json
{"ok":true,"service":"payment-webhook","ready":true}
```

Ek galat-domain test (SSRF guard chal raha hai ya nahi):

```
…/payment-webhook?url=https://example.com/test
```

Jawab: `{"ok":false,"error":"untrusted status url"}` = guard theek hai.

Bank ke asli call ki tarah test (sandbox ke baad, apne merchant ID/Store ID ke saath):

```
…/payment-webhook?url=https://sandbox.bankalfalah.com/HS/api/IPN/OrderStatus/<MerchantID>/<StoreID>/<OrderID>
```

Jawab me `{"ok":true,"received":true,…}` aaye = Listener zinda hai. Kisi **doosre**
domain ka `url` dene par `400 untrusted status url` aayega — yeh jaan boojh kar hai
(warna koi bhi banda hamare server se kisi bhi URL ko fetch karwa leta — SSRF).

---

## 4b. 2026-12-21 ke do bug (fix ho gaye)

| Bug | Kya hua tha | Fix |
|---|---|---|
| `ERR_TOO_MANY_REDIRECTS` on `/payment-return` | `vercel.json` me is path par rewrite tha (`/payment-return(.*)` → `/payment-return.html`). Vercel ka matcher trailing slash ko optional rakhta hai, is liye rewrite apne hi destination (`/payment-return.html` → cleanUrls → `/payment-return`) ko dobara match kar ke **infinite loop** bana raha tha. Chhoti rewrite (`/payment-return/(.*)`) ne bhi loop kiya — matlab us path par **koi bhi rule** khatarnak hai. | **Is path par saare rewrites hata diye.** Ab page sirf `cleanUrls` se serve hota hai (`/payment-return` → `payment-return.html`), koi rule/redirect beech me nahi |
| Listener: `BOOT_ERROR — Function failed to start` | Edge Function ke top par `import … from "https://esm.sh/@supabase/supabase-js@2"` tha; boot par remote module load na hone se function start hi nahi hota tha | Import hata diya — Supabase REST/RPC seedha `fetch()` se (koi external dependency nahi) |

---

## 5. Abhi kya kaam baqi hai (honest)

| Cheez | Status |
|---|---|
| Return URL page | ✅ ready (`payment-return.html`) |
| Listener URL live + APG calls ka jawab | ✅ ready (`payment-webhook`) |
| Bank ke credentials (Merchant ID, Store ID, Hash, Username, Password, Key1, Key2, Channel ID) | ⏳ Bank se milne ke baad |
| Checkout par “Debit/Credit Card (Bank Alfalah)” button + APG handshake (`HS_*` fields) | ⏳ credentials milne par |
| APG order ID ko hamare order se jodna (`advance_ref`) aur amount match kar ke auto-“Paid” | ⏳ credentials + live handshake ke baad |
| Abhi payments | COD, Wallet, Bank-transfer proof (admin manually verify karta hai) — is liye customer ko galat “Paid” nahi dikhta |

**Aage kya karna hai:** jaise hi Bank Alfalah credentials de, woh share karein —
main checkout me APG handshake + listener mapping laga dunga, phir yahi do URLs
(jo lock ho chuke honge) bina badle kaam karenge. URLs lock hone se koi masla nahi,
kyunki **URL wahi rehta hai — sirf function ka andar ka code update hota hai.**

---

## 6. Chhoti glossary (agar koi pooch le)

- **APG** = Alfa Payment Gateway (Bank Alfalah ka online card/wallet gateway).
- **IPN** = Instant Payment Notification — bank ka server-to-server result message;
  yahi “Listener URL” par aata hai.
- **Return URL** ko kabhi kabhi “Response URL” / “Redirect URL” bhi kaha jata hai.
- **Sandbox** = testing environment (`sandbox.bankalfalah.com`),
  **Production** = `payments.bankalfalah.com`. Dono ke URLs same rehte hain.
