# Calgary Kitchen Remodeling — website

SEO-first site for **Calgary Kitchen Remodeling**, a division of Handyman Calgary NW.
Next.js 16 (App Router, TypeScript), Tailwind CSS 4, statically generated, deployed on Vercel.

- **What still needs the owner:** [NEEDS-CONFIRMATION.md](NEEDS-CONFIRMATION.md) (real photos first)
- **How to launch:** [DEPLOY.md](DEPLOY.md)

```bash
npm install
npm run dev         # http://localhost:3000
npm run lint
npm run build       # also validates every title (<60 chars) and meta description (120–155)
npm run indexnow    # after a production deploy: submit sitemap URLs to IndexNow
```

## Where things live

| What | File |
|---|---|
| Every business fact (phone, email, areas, prices, projects, reviews) | `lib/site.ts` — empty = not rendered |
| Route list → nav, footer, sitemap (with real `lastmod`), homepage pills, old-URL 301s | `lib/routes.ts` |
| Service pages (cabinets, countertops, islands, backsplash, bathroom, home reno) | `content/services.tsx` → `components/ServicePage.tsx` → `app/[service]/page.tsx` |
| Kitchen hub, cost guide, custom vs IKEA | `app/kitchen-remodeling`, `app/kitchen-renovation-cost-calgary`, `app/custom-vs-ikea-cabinets-calgary` |
| Per-page metadata + canonical | `lib/seo.ts` (`buildMetadata`, called by every page) |
| Schema (GeneralContractor, Service, FAQPage, BreadcrumbList) | `lib/schema.ts`, emitted by the component that renders the content |
| Quote form (posts to Formspree: email + submission archive) | `components/QuoteForm.tsx`, `site.formEndpoint` in `lib/site.ts` |
| AEO: answer-first blocks, WebPage schema, llms.txt, AI crawler rules | `components/QuickAnswer.tsx`, `components/PageSchema.tsx`, `app/llms.txt/route.ts`, `app/robots.ts` |
| Photos and alt text | `lib/images.ts`, credits in `public/images/CREDITS.md` |

## Adding a page

1. Add it to `routes` in `lib/routes.ts` (path, label, group, today's date as `lastmod`).
2. For a service: add an entry to `content/services.tsx`. Otherwise create `app/<path>/page.tsx` and export
   `metadata = buildMetadata({...})`.
3. `npm run lint && npm run build`, then after deploy `npm run indexnow -- /<path>`.

## Rules this codebase follows

- No placeholders on the page: unconfirmed facts stay empty in `lib/site.ts` and their components don't render.
- No invented prices, credentials, reviews or ratings. No `AggregateRating`/`Review` schema.
- Stock photos are labelled as examples and never captioned as projects.
- No community doorway pages; one service-areas page.
- Every service and guide page opens with a 40–70 word self-contained answer (`answer` in the content file). No unconfirmed facts in it.
- No sliders, chat widgets or tracking on first load (GA4 is optional and lazy-loaded).
