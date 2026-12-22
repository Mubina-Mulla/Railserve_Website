# RailEase Website

Official informational website for **JT RailEase Technologies Private Limited** (`www.railease.in`).

> **One Platform. Multiple Railway Services.**

Built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **React Router**.

---

## Brand Palette

Strictly green, white, and neutral tones (no red, orange, yellow, or bright accent colors):

- Primary Green: `#145A43`
- Dark Green: `#103D30`
- White: `#FFFFFF`
- Soft Green: `#F1F6F2`
- Sage: `#DCEBE1`
- Muted Text: `#66756C`

---

## Project Structure

```text
api/
  contact.js              # Vercel serverless function (validation + spam protection)
public/
  favicon.svg
  og-image.svg
  robots.txt
  sitemap.xml
src/
  assets/
    hero-train.webp
    about-station.webp
  components/
    Button.jsx
    Footer.jsx
    Navbar.jsx
    RailEaseLogo.jsx
    Reveal.jsx
    SectionHeading.jsx
    ServiceCard.jsx
    ServiceIcon.jsx
  data/
    services.js           # Single source of truth for company info & service statuses
  pages/
    Home.jsx
    ServiceDetail.jsx
  sections/
    About.jsx
    Contact.jsx
    Hero.jsx
    HowItWorks.jsx
    Services.jsx
  styles/
    index.css
  App.jsx
  main.jsx
```

---

## Updating Service Statuses

Edit **`src/data/services.js`**. All cards, badges, service detail pages, and the Contact form dropdown update automatically from this single file.

### Safety Rule
A service will **never** be displayed as **Available** or become bookable unless **both** of the following are explicitly set after official company approval:

```js
status: 'AVAILABLE',
companyApproved: true,
```

Changing `enabled: true` alone will **not** mark a service as live.

---

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

---

## Contact Form Backend (`/api/contact`)

The contact form submits to the Vercel serverless function at `api/contact.js`, which includes:
- Server-side field validation & HTML escaping
- Honeypot (`website`) + minimum fill-time spam filtering
- Zero frontend API keys or credentials

Configure **one** of the following in **Vercel Project Settings → Environment Variables** (never prefix with `VITE_`):

- **Option A (Resend email delivery):**
  - `RESEND_API_KEY`
  - `CONTACT_TO_EMAIL=info@railease.in`
  - `CONTACT_FROM_EMAIL=RailEase Website <no-reply@railease.in>`
- **Option B (Approved webhook / CRM endpoint):**
  - `CONTACT_WEBHOOK_URL`
  - `CONTACT_TO_EMAIL=info@railease.in`

See `.env.example` for reference.

---

## Deployment & DNS Warning (Vercel + Hostinger)

1. Push this repository to a **company-owned GitHub repository**.
2. Import the repository into a **company-owned Vercel project** (Framework preset: Vite).
3. Add the environment variables above and deploy.
4. Connect custom domains:
   - `railease.in`
   - `www.railease.in`

> **DNS Warning:** Existing Hostinger DNS contains company email records. **Do NOT delete or modify MX, SPF, DKIM, DMARC, or mail-related records.** Only update the website DNS records (`A` / `CNAME`) using the exact values provided by Vercel.

---

## Contact Details

- **Legal Name:** JT RailEase Technologies Private Limited
- **Email:** info@railease.in
- **Phone:** +91 95898 38705
- **Website:** www.railease.in
