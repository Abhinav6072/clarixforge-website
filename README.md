# ClarixForge Technologies — Agency Website (`02-website`)

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Zod**, **MongoDB** (with automatic local `.data/submissions.json` fallback), and **Nodemailer**.

## Local Development

```powershell
$env:Path = "C:\Program Files\nodejs;" + $env:Path
Copy-Item .env.example .env.local
npm.cmd run dev
```

Open http://localhost:3000 in your browser.

## Pages Included (14 Core Routes)
1. `/` — Home
2. `/about` — About Us
3. `/services` — Services Catalogue & Pricing
4. `/services/website-development`
5. `/services/custom-software`
6. `/services/ai-solutions`
7. `/services/ai-automation`
8. `/services/ecommerce`
9. `/services/saas-development`
10. `/portfolio` — Labeled Concept Demos
11. `/case-studies` — Labeled Concept Architectures
12. `/contact` — Contact Form, Project Inquiry Form & WhatsApp CTA
13. `/privacy-policy`
14. `/terms`

## Easy Content Editing
- **Pricing Packages:** Edit `src/data/pricing.ts`
- **Services & Deliverables:** Edit `src/data/services.ts`
- **Portfolio / Real Client Launches:** Edit `src/data/portfolio.ts`
- **Brand Email / WhatsApp / Social Links:** Edit `.env.local` and `src/data/site.ts`
