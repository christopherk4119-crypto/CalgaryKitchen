import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type RelatedLink = { href: string; title: string; text: string };

export default function RelatedLinks({ links, title = "Keep exploring" }: { links: RelatedLink[]; title?: string }) {
  return (
    <section aria-labelledby="related-heading" className="bg-cream py-20">
      <div className="container-site">
        <p className="eyebrow">Related</p>
        <h2 id="related-heading" className="mt-3 text-3xl text-charcoal">
          {title}
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group flex h-full flex-col justify-between rounded-[3px] border border-line bg-white p-6 transition-shadow hover:shadow-[0_10px_30px_rgba(30,30,30,0.08)]"
              >
                <span>
                  <span className="font-heading text-lg font-semibold text-charcoal">{l.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-stone">{l.text}</span>
                </span>
                <ArrowRight aria-hidden className="mt-6 h-5 w-5 text-gold-deep transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
