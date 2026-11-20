import { Plus } from "lucide-react";
import JsonLd from "./JsonLd";
import SectionHeading from "./SectionHeading";
import { faqSchema, type Faq } from "@/lib/schema";

/** Accessible FAQ using native <details> (no JS) + FAQPage schema. */
export default function FaqSection({
  faqs,
  eyebrow = "Frequently asked questions",
  title = "Questions we hear a lot.",
  id = "faq",
  className = "bg-cream",
}: {
  faqs: Faq[];
  eyebrow?: string;
  title?: string;
  id?: string;
  className?: string;
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className={`py-20 md:py-24 ${className}`} id={id}>
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading eyebrow={eyebrow} title={title} id={`${id}-heading`} />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 font-heading text-lg font-medium text-charcoal">
                <h3 className="text-[1.05rem] font-medium leading-snug md:text-lg">{f.q}</h3>
                <Plus aria-hidden className="faq-icon mt-0.5 h-5 w-5 shrink-0 text-gold-deep transition-transform duration-200" strokeWidth={1.5} />
              </summary>
              <p className="pb-6 pr-10 leading-relaxed text-stone">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqSchema(faqs)} />
    </section>
  );
}
