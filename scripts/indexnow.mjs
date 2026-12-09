#!/usr/bin/env node
/**
 * Submits URLs to IndexNow (Bing, Yandex, Seznam, Naver…; Google does NOT use IndexNow).
 * Run AFTER a production deploy is live on the canonical domain:
 *   npm run indexnow                 → submits every URL in the live sitemap
 *   npm run indexnow -- /projects    → submits only the given paths
 * The key file public/<key>.txt must be reachable at https://<domain>/<key>.txt.
 */
import { readdirSync, readFileSync } from "node:fs";

// Read the canonical host from lib/site.ts (the single source of truth), so this can never drift.
const siteSrc = readFileSync(new URL("../lib/site.ts", import.meta.url), "utf8");
const domainMatch = siteSrc.match(/domain:\s*"(https:\/\/[^"]+)"/);
if (!domainMatch) throw new Error("Could not read site.domain from lib/site.ts");
const HOST = new URL(domainMatch[1]).host;
const ORIGIN = `https://${HOST}`;
const keyFile = readdirSync(new URL("../public/", import.meta.url)).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file (public/<32 hex chars>.txt) found");
const key = keyFile.replace(".txt", "");

const args = process.argv.slice(2);
let urls = args.map((p) => new URL(p, ORIGIN).toString());
if (!urls.length) {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (!urls.length) throw new Error("No URLs to submit");
const bad = urls.filter((u) => new URL(u).host !== HOST);
if (bad.length) throw new Error(`Refusing non-canonical URLs: ${bad.join(", ")}`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `${ORIGIN}/${keyFile}`, urlList: urls }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urls.length} URL(s)`);
if (res.status >= 300) {
  console.error(await res.text());
  process.exit(1);
}
