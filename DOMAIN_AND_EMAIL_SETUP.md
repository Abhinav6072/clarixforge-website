# Domain, Zoho Email & Vercel Deployment Guide — ClarixForge Technologies

Follow these exact steps when you are ready to spend ~₹950–₹1,000 for `clarixforge.com` and take the website live.

---

## Step 1: Register `clarixforge.com` (Cloudflare Registrar — $11.17/yr)
1. Create a free Cloudflare account at https://dash.cloudflare.com.
2. Go to **Domain Registration → Register Domains**.
3. Search `clarixforge.com` and confirm price (~$11.17/yr, zero markup, same renewal rate).
4. Complete purchase with an international-enabled debit/credit card or UPI/forex card.
5. Cloudflare automatically enables free **WHOIS privacy**, **SSL/TLS**, and **DNS management**.

*(Alternative registrars if your card fails on Cloudflare: Porkbun.com or Namecheap.com.)*

---

## Step 2: Set Up Professional Email (Zoho Mail Forever Free — ₹0)
1. Go to https://www.zoho.com/mail/zohomail-pricing.html (India Data Center) and choose the **Forever Free Plan** (up to 5 users, 5 GB each, web/mobile access).
2. Enter your domain: `clarixforge.com`.
3. Create your primary mailbox: `abhinav@clarixforge.com` (and optionally `hello@clarixforge.com` as an alias/group).
4. In **Cloudflare DNS**, add the exact **TXT verification record**, **MX records**, **SPF TXT record**, and **DKIM TXT record** Zoho shows you.
5. Add a basic **DMARC record** (`_dmarc.clarixforge.com` TXT: `v=DMARC1; p=quarantine; rua=mailto:abhinav@clarixforge.com`) so your client emails do not land in spam.
6. Paste your HTML signature from [email-signature.html](file:///c:/Users/gamers%20paradise/Desktop/Projects/agency-hq/01-brand-assets/email/email-signature.html) into Zoho Mail Settings → Signatures.

---

## Step 3: Set Up Free Database (MongoDB Atlas M0 — ₹0)
1. Sign up at https://www.mongodb.com/cloud/atlas/register and create an **M0 Free** cluster (AWS Mumbai `ap-south-1`).
2. Create a database user with a strong password and allow network access (`0.0.0.0/0` for serverless Vercel functions).
3. Copy your connection string (`MONGODB_URI`) to paste into Vercel Environment Variables (never commit `.env` to GitHub).

---

## Step 4: Deploy Website to Vercel (₹0 Starter / Hobby)
1. Create a private GitHub repository under `github.com/clarixforge` (or your GitHub account) and push `02-website/`.
2. Sign in to https://vercel.com with GitHub → **Add New Project** → import `02-website`.
3. Add Environment Variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL=https://clarixforge.com`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=91<your_whatsapp_number>`
   - `NEXT_PUBLIC_CONTACT_EMAIL=hello@clarixforge.com`
   - `MONGODB_URI=<your_atlas_uri>`
   - `SMTP_HOST=smtp.zoho.in`, `SMTP_PORT=465`, `SMTP_SECURE=true`, `SMTP_USER=abhinav@clarixforge.com`, `SMTP_PASS=<zoho_app_password>`, `NOTIFY_TO_EMAIL=abhinav@clarixforge.com`
4. Deploy and attach `clarixforge.com` under **Project Settings → Domains**.
