# Needs confirmation from the owner

Nothing below appears on the site until it is confirmed and entered in `lib/site.ts`. Empty values are
simply not rendered, so the site is safe to launch as is. Each confirmed item makes it stronger.

## 1. Photos (most important)

**We need 10–30 real photos of finished jobs.** Right now every photo is a labelled stock image, and the
homepage "Recent projects", before/after and the project gallery are hidden because there is nothing real
to show. Real photos will do more for calls and rankings than anything else on this list.

- Kitchens first: before and after from the **same angle** if possible.
- For each project: community (e.g. "Tuscany"), what was done, and, if the client agrees, the cost.
- Phone photos are fine: daylight, lights on, counters cleared, landscape orientation.
- One photo of the owner or crew for the About page and Google Business Profile.

Add them to `site.projects` in `lib/site.ts` (WebP, ~1600 px, under 200 KB, descriptive filename, literal alt text).

## 2. Business facts (`lib/site.ts`)

| Field | Why it matters | Shows up |
|---|---|---|
| `owner` | Trust, About page, schema `founder` | About |
| `established` (year) | "X+ years in business" | Hero trust line, trust strip, About, schema `foundingDate` |
| `licensed` | Only if true, and say which licence (City of Calgary business licence; Alberta prepaid contracting licence if he takes deposits) | Trust line |
| `insured` (and WCB?) | Only if there is current liability insurance | Trust line |
| `locallyOwned` | "Calgary owned" | Trust line |
| `warranty` | Exact wording, e.g. "1-year workmanship warranty" | Trust line |
| `hours` | Footer, contact | Footer, contact |
| `responseTime` | e.g. "We return calls within one business day". Only if reliably true | not yet used |
| `address` | Only if customers can visit. Otherwise leave empty (service-area business) | Schema |
| `gbpUrl` | Google Business Profile link | Schema `sameAs` |
| `social` | Facebook / Instagram / Houzz URLs | Schema `sameAs` |
| `relatedBusiness.url` | Handyman Calgary NW website, if it has one | Footer, About, schema |
| `testimonials` | Real reviews only, with name + community, and the client's permission | Homepage |

## 3. Prices (`site.pricing`)

The owner has to honour whatever the site says, so **no number is published until he gives it**.

- Kitchen renovation tiers: budget, mid-range, high-end ("$X–$Y" each). Once all three are in, the cost page
  title switches to "Kitchen Renovation Cost Calgary | 2027 Price Guide" and schema gets a `priceRange`.
- "Starting from" prices for: cabinets, countertops, islands, backsplash, bathroom, home renovation.
- One real project with its final cost for the cost page example.

## 4. Copy that describes how the business works

These are written as reasonable descriptions, not credentials, but the owner should confirm each is true:

- "Why choose us" cards (`lib/promises.ts`): written itemised estimates; one point of contact / we coordinate
  the trades; straight answers; kitchens are our focus.
- "Free in-home estimates" (hero, trust strip, FAQ).
- Each service page's "what's included / not included" lists and the step-by-step process.
- That he does IKEA installs, tub-to-shower conversions, and opening up walls (with an engineer).
- Which services he does NOT do (the home renovation page says additions, roofing/siding, full basements are
  "usually a different kind of project").
- The confirmation message after the form: "We call you … book a visit … written estimate."

## 5. Decisions for the owner

- **Email:** `handymancalgarynw@gmail.com` is on every page. A gmail address on a "luxury" brand costs
  trust. Recommend `info@calgarykitchenremodeling.ca` (forwarding to gmail is fine).
- **Domain:** the site uses `calgarykitchenremodeling.ca` (confirmed). Before launch, check the owner can log in to
  the registrar for it; DNS has to point at Vercel and Resend needs DNS records on it.

- **Privacy policy:** plain-language and matches what the site does. If you add a CRM or ads tracking, update it.
