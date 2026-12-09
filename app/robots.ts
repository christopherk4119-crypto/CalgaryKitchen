import type { MetadataRoute } from "next";
import { absoluteUrl, isIndexable } from "@/lib/site";

// Answer-engine crawlers, named explicitly so the intent is unambiguous (the * rule already allows them).
// Search/answer bots fetch pages to cite them in ChatGPT, Perplexity, Claude, Copilot, Apple and Google AI answers.
const aiCrawlers = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

// User-Agent: *, Allow: /, one Sitemap line on the canonical host. No Host line.
// Vercel preview deployments (and NEXT_PUBLIC_NOINDEX=true) get Disallow: / instead.
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
