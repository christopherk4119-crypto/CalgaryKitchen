/**
 * Answer-first block right under the hero: the page's core question as an H2 and a 40–70 word,
 * self-contained answer. This is the passage answer engines (AI Overviews, ChatGPT, Perplexity) quote,
 * so it must stand on its own without the rest of the page, and contain no unconfirmed facts.
 */
export default function QuickAnswer({ q, a, updated }: { q: string; a: string; updated?: string }) {
  return (
    <section aria-labelledby="answer-heading" className="border-b border-line bg-white">
      <div className="container-site py-10 md:py-12">
        <div className="max-w-3xl border-l-2 border-gold pl-5 md:pl-7">
          <p className="eyebrow">Short answer</p>
          <h2 id="answer-heading" className="mt-2 text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-snug text-charcoal">
            {q}
          </h2>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink" data-answer>
            {a}
          </p>
          {updated ? (
            <p className="mt-4 text-xs text-stone">
              Last updated <time dateTime={updated}>{new Date(`${updated}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
