# Deploy checklist

`site.domain` in `lib/site.ts` is the single source of truth for the canonical host
(`https://calgarykitchenremodeling.ca`, no www). Canonicals, sitemap, robots, schema and OG images all read it.
If the domain ever changes, change it there only: the www redirect (`next.config.ts`) and `npm run indexnow` read it too.

## 1. Vercel project

1. Import the GitHub repo into Vercel (framework: Next.js; defaults are fine).
2. **Settings → Git → Production Branch:** set it to the branch you actually deploy (e.g. `main`).
   Pushes to any other branch become *preview* deployments, which are automatically `noindex` and
   `Disallow: /` — that's intended, so previews never compete with the real site.
3. **Settings → Domains:** add both
   - `calgarykitchenremodeling.ca` → primary (production)
   - `www.calgarykitchenremodeling.ca` → "Redirect to calgarykitchenremodeling.ca" with **301 (Permanent)**.
   (`next.config.ts` also 301s www → apex as a backstop.)
4. At the registrar, point DNS to Vercel as shown on the Domains page (A record for the apex, CNAME for www).

## 2. Quote form (Formspree): test before launch

The form posts directly from the browser to `site.formEndpoint` (`https://formspree.io/f/xqpbeowr`).
Formspree emails each submission and keeps every one in its dashboard (Forms → Submissions), so leads are retrievable.

1. In the Formspree dashboard, check the form's **notification email** is the owner's inbox
   (the address that signed up, unless changed). Confirm it once from the verification email.
2. **Settings → Restrict to domain:** add `calgarykitchenremodeling.ca` so nobody can post to the form from elsewhere.
3. **Plan limits (check yours):** the free plan caps monthly submissions and **does not accept file uploads**.
   The site handles that: if Formspree rejects the photos, it resends the details without them and asks the
   customer to email the photos. To receive photos in the form, upgrade to a plan with file uploads.
4. On the live site, send one test with 2 photos. Check the email arrives, the submission shows in the
   dashboard, and whether the photos came through.

## 3. Live checks — before telling Google anything

Do all of these against the **live** domain, not a preview URL:

- [ ] **A visible change is live**: open the homepage in a private window and confirm it's this build
      (H1 "Kitchen Remodeling in Calgary", big "Call (825) 454-7888" button).
- [ ] `https://calgarykitchenremodeling.ca/robots.txt` shows `Allow: /` and
      `Sitemap: https://calgarykitchenremodeling.ca/sitemap.xml` (and **not** `Disallow: /`).
- [ ] `https://calgarykitchenremodeling.ca/sitemap.xml` lists 15 URLs, all on the bare `.ca` host.
- [ ] **One new-only URL works**, e.g. `https://calgarykitchenremodeling.ca/kitchen-islands-calgary` (didn't exist in the old build).
- [ ] `https://www.calgarykitchenremodeling.ca/about` 301s to `https://calgarykitchenremodeling.ca/about`.
- [ ] An old URL like `/cabinets` 301s to `/kitchen-cabinets-calgary`.
- [ ] View source on a service page: `<link rel="canonical">` is its own path on the bare domain, `<meta name="robots" content="index, follow…">`.
- [ ] `https://calgarykitchenremodeling.ca/llms.txt` loads, and robots.txt lists the AI crawlers with `Allow: /`.
- [ ] The test form submission arrived (step 2).
- [ ] Call the number from a phone using the header button and the sticky bottom bar.

## 4. Then submit

1. **Google Search Console:** add a *Domain* property (DNS verification), submit `sitemap.xml`,
   URL-inspect the homepage and request indexing.
2. **Bing Webmaster Tools:** import from Search Console.
3. **IndexNow** (Bing, Yandex etc.): `npm run indexnow` submits every sitemap URL. After later edits,
   `npm run indexnow -- /changed-path` and bump that page's `lastmod` in `lib/routes.ts`.
4. **Google Business Profile:** website = `https://calgarykitchenremodeling.ca`, then add its URL to `site.gbpUrl`.

## 5. Answer engines (AEO): what the code can't do

The site is built to be quoted (answer-first blocks, WebPage/FAQ/Service schema, llms.txt, AI crawlers allowed).
Whether ChatGPT, Perplexity, Copilot or Google AI Overviews actually *recommend* the business depends mostly on
signals off the site:

1. **Bing Webmaster Tools matters as much as Google.** ChatGPT search and Copilot draw on Bing's index. Verify, submit the sitemap, run IndexNow.
2. **Google Business Profile**, fully filled in, same name/phone/website as the site, real photos, weekly posts.
3. **Reviews** on Google (and HomeStars / Houzz). Answer engines repeat what reviews say. Ask every finished client.
4. **Consistent listings** (exact same name, phone, URL): Better Business Bureau, HomeStars, Houzz, Yelp, Calgary directories.
5. **Real numbers.** Engines quote specifics. Once the owner confirms price tiers in `lib/site.ts`, the cost page's
   short answer switches to real ranges automatically. That is the single most quotable thing the site can say.
6. Test monthly: ask ChatGPT, Perplexity and Google "best kitchen renovation company in Calgary" and
   "how much does a kitchen renovation cost in Calgary" and note whether the site is cited.
