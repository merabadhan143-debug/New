# Mera Bandhan

Marriage consultancy website for **Court Marriage**, **Arya Samaj Marriage**, and **Marriage Registration** guidance across **Delhi NCR**.

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env
npm run dev
```

The app runs on `http://localhost:3000` using Express (`server.ts`) with Vite middleware.

## Build & Type-Check

```bash
npm run lint
npm run build
npm start
```

## Environment Variables

Copy `.env.example` to `.env` (or configure secrets in your hosting dashboard):

- `VITE_WHATSAPP_NUMBER` — Default: `+919643986012`
- `VITE_PHONE_NUMBER` — Default: `+919643986012`
- `VITE_CONTACT_EMAIL` — Default: `merabadhan143@gmail.com`
- `VITE_SITE_URL` — Your live domain (e.g., `https://yourdomain.com`)
- `VITE_GA_MEASUREMENT_ID` — Optional Google Analytics 4 ID
- `VITE_GSC_VERIFICATION` — Optional Google Search Console verification token
- `ADMIN_PASSCODE` — Server-side passcode protecting `/admin-enquiries`
- `ENQUIRY_WEBHOOK_URL` — Optional HTTPS webhook URL for forwarding new enquiries
- `APP_URL` — Public server origin used for dynamic `/sitemap.xml` and `/robots.txt`

## Hosting Options

1. **Full-Stack (Recommended — AI Studio / Cloud Run / Node.js Host):** Runs both the React frontend and Express backend (`server.ts`) so enquiry storage (`POST /api/enquiries`), the protected `/admin-enquiries` portal, and dynamic `/sitemap.xml` work completely.
2. **GitHub Pages (Static Only):** The included `.github/workflows/main.yml` automatically type-checks, builds `./dist` (with `404.html` SPA fallback and `.nojekyll`), and deploys on pushes to `main`. Note that GitHub Pages does not execute the Node.js backend API (`/api/enquiries` and `/admin-enquiries`).

## Connecting a Hostinger Domain

- **With Cloud Run:** Publish the app, open **Google Cloud Console → Cloud Run → Domain Mappings**, add your domain and `www` subdomain, and copy the exact DNS records (`A`/`AAAA`/`CNAME`) into **Hostinger → Domains → DNS / Nameservers**.
- **With GitHub Pages:** In your GitHub repo **Settings → Pages → Custom domain**, enter your domain and point your Hostinger DNS records to GitHub Pages.
- **With Hostinger Node.js / VPS:** Connect your GitHub repo, set build command `npm run build`, start command `npm start`, and configure the environment variables above.
