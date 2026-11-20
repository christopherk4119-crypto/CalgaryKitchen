# Calgary Kitchen Remodeling: website

SEO-first marketing site for **Calgary Kitchen Remodeling** (a division of Handyman Calgary NW).
Next.js 16 (App Router, TypeScript), Tailwind CSS 4, statically generated, deploy-ready for Vercel.

> **This is a demo build.** Phone number, email, hours, price ranges and some "about" details are
> placeholders. Search for `CONFIRM WITH CLIENT` and `PLACEHOLDER` in the code before launch.
> The photos are **stock** (Unsplash), not the company's projects.

---

## 1. Setup

```bash
npm install
cp .env.example .env.local   # optional; defaults are safe (demo mode)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Requires Node.js 20.9+.

## 2. Editing business details: `lib/site.ts`

**Every** phone number, email, name and service area on the site reads from `lib/site.ts`:

```ts
phoneDisplay: "(403) 555-0123", // PLACEHOLDER — REPLACE WITH REAL NUMBER
phoneE164:    "+14035550123",   // PLACEHOLDER (used in tel: links and schema)
email:        "info@calgarykitchenremodeling.ca",
hours:        "",               // e.g. "Mon–Fri 8:00 am – 5:00 pm"
social:       [],               // full profile URLs → schema.org sameAs
```

### Swapping the phone number
Change **both** `phoneDisplay` and `phoneE164` in `lib/site.ts`. Nothing else needs to change.

### Hours
Set `site.hours`, then uncomment `openingHoursSpecification` in `lib/schema.ts` and fill in real days and times.

## 3. Logo

| Where | File |
|---|---|
| Header mark (inline SVG) + text wordmark | `components/LogoMark.tsx`, `components/Logo.tsx` |
| Favicon | `app/icon.svg` |
| Apple touch icon | `app/apple-icon.tsx` (generated from the same SVG paths) |
| Full logo (About page, footer card, default OG image, schema) | `public/images/logo-full.png` |

`logo-full.png` is a transparent PNG with black lettering, which is why it sits on a white card in the dark footer.
When a **vector/transparent logo** is available, replace `public/images/logo-full.png` (same name), or
update the imports marked `// REPLACE WITH VECTOR/TRANSPARENT LOGO WHEN AVAILABLE`.

## 4. Photos

Eight stock photos live in `public/images/` and are mapped (with alt text) in `lib/images.ts`.
Sources: `public/images/CREDITS.md`. To use real project photos, drop new files in `public/images/`,
update the imports in `lib/images.ts`, and add gallery entries in `app/gallery/page.tsx`.
Write **descriptive alt text** for every new photo.

## 5. Form endpoint

The estimate form (`components/EstimateForm.tsx`) posts to:

1. `NEXT_PUBLIC_FORM_ENDPOINT`, if set (e.g. Formspree: `https://formspree.io/f/xxxxxxx`), **or**
2. the built-in route handler `app/api/estimate/route.ts`.

⚠️ **The built-in handler is demo-only: it logs leads to the server logs and does NOT email anyone.**
Before launch, either set a Formspree URL, or connect the handler to an email/CRM service.

Photo upload is hidden unless `NEXT_PUBLIC_FORM_UPLOADS=true` (only set this if your endpoint accepts
files; Formspree requires a paid plan for uploads).

Includes client-side validation, a honeypot anti-spam field, and analytics events:
`generate_lead` (successful submit) and `click_to_call` (every `tel:` link, site-wide).

## 6. Demo vs live: `NEXT_PUBLIC_INDEXABLE`

| `NEXT_PUBLIC_INDEXABLE` | robots.txt | `<meta name="robots">` |
|---|---|---|
| anything except `"true"` (default) | `Disallow: /` | `noindex, nofollow` on every page |
| `"true"` | `Allow: /` + sitemap | `index, follow` |

This keeps the demo and every `*.vercel.app` preview out of Google, so they can't compete with
the real domain later. **Set it to `true` only on the Production environment, once the real domain is live.**
(In Vercel: Settings → Environment Variables → `NEXT_PUBLIC_INDEXABLE` = `true`, scope **Production only**, then redeploy.
`NEXT_PUBLIC_*` values are baked in at build time, so a redeploy is required.)

## 7. Analytics

- Vercel Web Analytics and Speed Insights are included. Enable them in the Vercel project's **Analytics** and **Speed Insights** tabs.
- GA4: set `NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX`. The script only loads when the ID is set.

## 8. Deploying to Vercel + connecting the domain

1. Push this repo to GitHub, then **Vercel → Add New → Project → Import** it. The framework is auto-detected; no settings are needed.
2. Add environment variables (see `.env.example`). Leave `NEXT_PUBLIC_INDEXABLE` unset for the demo.
3. Deploy. Share the `*.vercel.app` URL with the client.
4. When approved: **Settings → Domains → Add** `calgarykitchenremodeling.ca` and `www.calgarykitchenremodeling.ca`.
   Set the apex domain as primary and redirect `www` to it (the canonical URLs use the apex).
5. At your registrar, add the DNS records Vercel shows (typically an `A` record for the apex and a `CNAME` for `www`).
6. Set `NEXT_PUBLIC_INDEXABLE=true` for **Production**, then redeploy.

## 9. Google Search Console

1. In Search Console, add a **Domain property** for `calgarykitchenremodeling.ca` (DNS TXT verification), **or** a URL-prefix
   property using the HTML tag: put the token in `NEXT_PUBLIC_GSC_VERIFICATION` and redeploy.
2. **Sitemaps → Add** `https://calgarykitchenremodeling.ca/sitemap.xml`.
3. Use **URL Inspection** on the homepage and cost guide, then **Request indexing**.
4. Set up the **Google Business Profile** with the same name, phone and service area (no street address if it's a service-area business).

## 10. Project structure

```
app/                     Routes (each page exports its own metadata)
  page.tsx               Homepage
  kitchen-renovations/   Service page (+ #plumbing-electrical, #lighting-flooring, #design-project-management)
  cabinets/  countertops-backsplashes/  kitchen-renovation-cost-calgary/
  gallery/  about/  contact/  service-areas/  resources/ (+ 3 articles)
  */opengraph-image.tsx  Per-page OG images (next/og)
  api/estimate/route.ts  Demo form handler
  sitemap.ts  robots.ts  not-found.tsx  icon.svg  apple-icon.tsx
components/              UI (client components: slider, mobile menu, nav, gallery/lightbox, form, ClientEffects)
lib/site.ts              ← all business data
lib/seo.ts               metadata helper + robots switch
lib/schema.ts            JSON-LD builders (LocalBusiness, WebSite, Service, FAQPage, BreadcrumbList, Article)
lib/images.ts            photo map + alt text
lib/content.ts           homepage services, FAQs, etc.
```

## 11. Pre-launch checklist

**Business data**
- [ ] Real phone number in `lib/site.ts` (both formats)
- [ ] Real email address, set up and tested
- [ ] Business hours (`site.hours` + `openingHoursSpecification` in `lib/schema.ts`)
- [ ] Legal name (`site.legalName`), if different
- [ ] `priceRange` in `lib/site.ts`
- [ ] Social profile URLs (`site.social`)
- [ ] Every `CONFIRM WITH CLIENT` item resolved (`grep -rn "CONFIRM WITH CLIENT" app components lib`)

**Content**
- [ ] Real price ranges on the cost guide (currently `$XX,000 – $XX,000`)
- [ ] About page facts confirmed: owner, 25 years, trades, licensed/insured/WCB
- [ ] Plumbing & electrical copy updated (in-house vs licensed subcontractors)
- [ ] Surrounding towns confirmed on `/service-areas/`
- [ ] Real project photos replace stock (at least the gallery and before/after)
- [ ] Footer line "Real projects. Real reviews. Real results." reviewed. It only holds up once real projects and reviews exist.
- [ ] Vector/transparent logo swapped in

**Technical**
- [ ] Form endpoint set (Formspree or wired handler), test submission received
- [ ] GA4 ID set; `generate_lead` and `click_to_call` visible in GA4 DebugView
- [ ] Vercel Analytics + Speed Insights enabled
- [ ] Domain connected, HTTPS working, `www` → apex redirect
- [ ] `NEXT_PUBLIC_INDEXABLE=true` on Production only, redeployed
- [ ] `https://calgarykitchenremodeling.ca/robots.txt` shows `Allow: /` and the sitemap
- [ ] View source on a page: `<meta name="robots" content="index, follow">`
- [ ] Rich Results Test passes for the homepage, a service page and an article
- [ ] Search Console verified + sitemap submitted
- [ ] Lighthouse (mobile) checked on `/`, `/kitchen-renovation-cost-calgary/`, `/contact/`
