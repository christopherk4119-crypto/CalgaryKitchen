import { Phone } from "lucide-react";
import QuoteForm from "./QuoteForm";
import { site, telHref } from "@/lib/site";

/** Bottom-of-page CTA: big phone number + the full quote form. id="estimate" is the anchor every "Get a Free Estimate" link targets. */
export default function QuoteSection({ title, text }: { title: string; text: string }) {
  return (
    <section id="estimate" aria-labelledby="estimate-heading" className="on-dark bg-charcoal py-20 text-white md:py-24">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <p className="eyebrow eyebrow-light">Free estimate</p>
          <h2 id="estimate-heading" className="mt-3 text-[clamp(1.9rem,1.3rem+1.8vw,2.7rem)] leading-tight text-white">
            {title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">{text}</p>
          <a
            href={telHref}
            className="mt-8 inline-flex items-center gap-3 rounded-[3px] bg-gold-deep px-7 py-5 font-heading text-2xl font-semibold text-white transition-colors hover:bg-gold-deeper"
          >
            <Phone aria-hidden className="h-6 w-6" strokeWidth={2} /> Call {site.phone}
          </a>
          <p className="mt-4 text-sm text-white/65">Or fill in the form and we&apos;ll call you back.</p>
        </div>
        <div className="rounded-[4px] bg-cream p-6 text-charcoal md:p-8">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
