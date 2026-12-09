# Deploy checklist

`site.domain` in `lib/site.ts` is the single source of truth for the canonical host
(`https://calgarykitchenremodeling.com`, no www). Canonicals, sitemap, robots, schema and OG images all read it.
If the domain ever changes, change it there **and** in `next.config.ts` (www redirect) and `scripts/indexnow.mjs`.

## 1. Vercel project

1. Import the GitHub repo into Vercel (framework: Next.js; defaults are fine).
2. **Settings → Git → Production Branch:** set it to the branch you actually deploy (e.g. `main`).
   Pushes to any other branch become *preview* deployments, which are automatically `noindex` and
   `Disallow: /` — that's intended, so previews never compete with the real site.
3. **Settings → Domains:** add both
   - `calgarykitchenremodeling.com` → primary (production)
   - `www.calgarykitchenremodeling.com` → "Redirect to calgarykitchenremodeling.com" with **301 (Permanent)**.
   (`next.config.ts` also 301s www → apex as a backstop.)
4. At the registrar, point DNS to Vercel as shown on the Domains page (A record for the apex, CNAME for www).

## 2. Quote form (do this before launch — otherwise the form refuses submissions in production)

1. **Storage → Create → Blob**, choose **private**, connect it to the project. This adds `BLOB_READ_WRITE_TOKEN`.
   Every lead is saved as `leads/<date>/<id>/lead.json` plus photos; browse them in the Blob store.
2. Create a [Resend](https://resend.com) account, verify `calgarykitchenremodeling.com` (DNS records),
   create an API key. Set `RESEND_API_KEY` and `RESEND_FROM="Calgary Kitchen Remodeling <quotes@calgarykitchenremodeling.com>"`.
3. Redeploy, submit a test lead with a photo, and confirm both the email (with attachment) and the Blob entry.

If neither is configured, production returns a 503 telling the visitor to call — leads are never silently lost.

## 3. Live checks — before telling Google anything

Do all of these against the **live** domain, not a preview URL:

- [ ] **A visible change is live**: open the homepage in a private window and confirm it's this build
      (H1 "Kitchen Remodeling in Calgary", big "Call (825) 454-7888" button).
- [ ] `https://calgarykitchenremodeling.com/robots.txt` shows `Allow: /` and
      `Sitemap: https://calgarykitchenremodeling.com/sitemap.xml` (and **not** `Disallow: /`).
- [ ] `https://calgarykitchenremodeling.com/sitemap.xml` lists 15 URLs, all on the bare `.com` host.
- [ ] **One new-only URL works**, e.g. `https://calgarykitchenremodeling.com/kitchen-islands-calgary` (didn't exist in the old build).
- [ ] `https://www.calgarykitchenremodeling.com/about` 301s to `https://calgarykitchenremodeling.com/about`.
- [ ] An old URL like `/cabinets` 301s to `/kitchen-cabinets-calgary`.
- [ ] View source on a service page: `<link rel="canonical">` is its own path on the bare domain, `<meta name="robots" content="index, follow…">`.
- [ ] Call the number from a phone using the header button and the sticky bottom bar.

## 4. Then submit

1. **Google Search Console:** add a *Domain* property (DNS verification), submit `sitemap.xml`,
   URL-inspect the homepage and request indexing.
2. **Bing Webmaster Tools:** import from Search Console.
3. **IndexNow** (Bing, Yandex etc.): `npm run indexnow` submits every sitemap URL. After later edits,
   `npm run indexnow -- /changed-path` and bump that page's `lastmod` in `lib/routes.ts`.
4. **Google Business Profile:** website = `https://calgarykitchenremodeling.com`, then add its URL to `site.gbpUrl`.
