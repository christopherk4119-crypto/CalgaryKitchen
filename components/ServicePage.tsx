import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import PageHero from "./PageHero";
import ProcessSteps from "./ProcessSteps";
import FaqSection from "./FaqSection";
import QuoteSection from "./QuoteSection";
import JsonLd from "./JsonLd";
import PageSchema from "./PageSchema";
import QuickAnswer from "./QuickAnswer";
import SectionHeading from "./SectionHeading";
import { route } from "@/lib/routes";
import { serviceSchema } from "@/lib/schema";
import type { Service } from "@/content/services";
import { site } from "@/lib/site";

/**
 * Shared template for every service page. Headings come from the content file, so no two pages
 * share a template heading. Schema is emitted here, next to the content it describes.
 */
export default function ServicePage({ s }: { s: Service }) {
  const price = s.priceKey ? site.pricing[s.priceKey] : "";
  const parent = s.parent ? route(s.parent) : null;
  const crumbs = [...(parent ? [{ name: parent.label, path: parent.path }] : []), { name: route(s.path).label, path: s.path }];

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.h1} intro={s.intro} photo={s.photo} crumbs={crumbs} />
      <QuickAnswer q={s.answer.q} a={s.answer.a} />

      {/* What's included / not included */}
      <section aria-labelledby="included-heading" className="py-20 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="What's included" title={s.included.heading} id="included-heading" intro={s.included.intro} />
            <ul className="mt-8 space-y-3">
              {s.included.items.map((i) => (
                <li key={i} className="flex gap-3 text-ink">
                  <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={2.25} />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[3px] bg-sand p-7 md:p-9">
            <h3 className="text-xl text-charcoal">{s.notIncluded.heading}</h3>
            <ul className="mt-5 space-y-3">
              {s.notIncluded.items.map((i) => (
                <li key={i} className="flex gap-3 text-ink">
                  <Minus aria-hidden className="mt-1 h-4 w-4 shrink-0 text-stone" strokeWidth={2} />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service-specific sections */}
      {s.sections.map((sec, i) => (
        <section key={sec.heading} aria-label={sec.heading} className={`py-16 md:py-20 ${i % 2 === 0 ? "bg-white" : ""}`}>
          <div className={`container-site grid items-start gap-10 ${sec.photo ? "lg:grid-cols-2 lg:gap-16" : ""}`}>
            <div className="prose-site min-w-0 max-w-3xl">
              <h2 className="!mt-0">{sec.heading}</h2>
              {sec.body}
            </div>
            {sec.photo ? (
              <figure className={i % 2 ? "lg:order-first" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-sand">
                  <Image src={sec.photo.src} alt={sec.photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-xs text-stone">Example photo for illustration.</figcaption>
              </figure>
            ) : null}
          </div>
        </section>
      ))}

      {/* Cost: phrased as a question; a number only if the owner confirmed one */}
      <section aria-labelledby="cost-heading" className="bg-sand py-16 md:py-20">
        <div className="container-site prose-site max-w-3xl">
          <h2 id="cost-heading" className="!mt-0">
            {s.cost.heading}
          </h2>
          {price ? (
            <p className="font-heading text-2xl font-semibold text-charcoal">Projects like this typically start from {price}.</p>
          ) : null}
          {s.cost.body}
          <p>
            For the bigger picture, read our guide to{" "}
            <Link href="/kitchen-renovation-cost-calgary">what a kitchen renovation costs in Calgary</Link>.
          </p>
        </div>
      </section>

      <ProcessSteps eyebrow="How the job runs" title={s.process.heading} steps={s.process.steps} className="bg-cream" id="process" />

      {/* Local Calgary detail */}
      <section aria-labelledby="local-heading" className="bg-white py-16 md:py-20">
        <div className="container-site prose-site max-w-3xl">
          <h2 id="local-heading" className="!mt-0">
            {s.local.heading}
          </h2>
          {s.local.body}
        </div>
      </section>

      {/* Related: up to the hub, across to sibling spokes */}
      <section aria-labelledby="related-heading" className="py-16 md:py-20">
        <div className="container-site">
          <h2 id="related-heading" className="text-2xl text-charcoal md:text-3xl">
            {s.related.heading}
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.related.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group flex h-full items-center justify-between gap-4 rounded-[3px] border border-line bg-white p-5 font-heading font-medium text-charcoal transition-colors hover:border-gold-deep">
                  {l.label}
                  <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection faqs={s.faqs.items} eyebrow="FAQ" title={s.faqs.heading} className="bg-cream" />
      <QuoteSection title={s.cta.title} text={s.cta.text} />

      <PageSchema path={s.path} name={s.h1} description={s.description} answer={s.answer} />
      <JsonLd data={serviceSchema({ name: s.schema.name, serviceType: s.schema.serviceType, description: s.description, path: s.path, startingPrice: price })} />
    </>
  );
}
