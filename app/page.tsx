import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import CallButtons from "@/components/CallButtons";
import FaqSection from "@/components/FaqSection";
import ProcessSteps from "@/components/ProcessSteps";
import QuoteSection from "@/components/QuoteSection";
import SectionHeading from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { promises } from "@/lib/promises";
import { routes } from "@/lib/routes";
import type { Faq } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { site, trustClaims } from "@/lib/site";
import PageSchema from "@/components/PageSchema";

export const metadata = buildMetadata({
  title: "Calgary Kitchen Remodeling | Renovations & Cabinets",
  description:
    "Kitchen remodeling in Calgary: cabinets, countertops, islands and backsplashes, plus bathroom and home renovations. Free estimates: (825) 454-7888.",
  path: "/",
});

const blocks = [
  {
    title: "Kitchen Remodeling",
    href: "/kitchen-remodeling",
    photo: photos.shaker,
    items: ["Layout and design", "Custom, semi-custom & IKEA cabinets", "Quartz & granite countertops", "Islands and backsplashes", "Flooring, lighting and trades coordinated"],
  },
  {
    title: "Bathroom Renovation",
    href: "/bathroom-renovation-calgary",
    photo: photos.bathroom,
    items: ["Full bathroom remodels", "Tub-to-shower conversions", "Waterproofing and tile", "Vanities, toilets and fixtures", "Fans, lighting and finishing"],
  },
  {
    title: "Home Renovation",
    href: "/home-renovation-calgary",
    photo: photos.living,
    items: ["Opening up the main floor", "Flooring throughout", "Doors, trim and baseboards", "Drywall and paint", "Multi-room projects as one job"],
  },
];

const steps = [
  { title: "Call or send the form", text: "Tell us what you want to change. Photos help." },
  { title: "We visit and measure", text: "We see the space, measure and talk through options and budget." },
  { title: "Written estimate", text: "You get an itemised estimate showing what's included and what isn't." },
  { title: "We build it", text: "Materials are ordered, trades scheduled and the work done, with updates as it goes." },
  { title: "Final walkthrough", text: "We go over every detail with you and put right anything that isn't." },
];

const faqs: Faq[] = [
  {
    q: "How much does a kitchen renovation cost in Calgary?",
    a: "It depends mostly on scope: whether you keep the layout, the cabinets and counters you choose, and whether plumbing or walls move. Our cost guide explains the budget, mid-range and high-end levels, and we give a written estimate after seeing your kitchen.",
  },
  {
    q: "Are estimates free?",
    a: "Yes. We visit, measure and talk through what you want, then give you a written estimate with no obligation.",
  },
  {
    q: "Do you install IKEA kitchens?",
    a: "Yes. We assemble and install IKEA kitchens, and we also supply and install semi-custom and custom cabinets.",
  },
  {
    q: "Do I need a permit for a kitchen renovation in Calgary?",
    a: "A like-for-like cabinet and counter replacement usually doesn't need a building permit. Moving plumbing, gas or electrical needs trade permits, and removing walls needs a building permit. We confirm what your project needs.",
  },
  {
    q: "Which areas do you serve?",
    a: `${site.serviceAreas.join(", ")}.`,
  },
  {
    q: "Do you do bathrooms and other rooms too?",
    a: "Yes. Along with kitchens we do full bathroom renovations and interior home renovations such as flooring, trim, paint and opening up main floors.",
  },
];

export default function HomePage() {
  const claims = trustClaims();
  const testimonials = site.testimonials;
  const projects = site.projects.slice(0, 3);
  const servicePills = routes.filter((r) => ["kitchen", "service"].includes(r.group));

  return (
    <>
      {/* 1. HERO */}
      <section className="on-dark relative isolate overflow-hidden bg-charcoal text-white">
        <Image src={photos.hero.src} alt={photos.hero.alt} fill priority sizes="100vw" quality={70} className="-z-10 object-cover object-[65%_50%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/30 md:via-charcoal/60 md:to-transparent" />
        <div className="container-site flex min-h-[560px] flex-col justify-center py-16 md:min-h-[min(80vh,720px)] md:py-24">
          <div className="max-w-2xl">
            <h1 className="text-[clamp(2.4rem,1.6rem+3.4vw,4.2rem)] font-semibold leading-[1.04] text-white">Kitchen Remodeling in Calgary</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl">
              New cabinets, counters, islands and complete kitchen renovations, planned and built by one team.
            </p>
            <div className="mt-9">
              <CallButtons light />
            </div>
            <p className="mt-6 text-sm text-white/80">{["Free in-home estimates", ...claims, `Serving ${site.serviceAreas.join(", ")}`].join(" · ")}</p>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP (confirmed items only) */}
      <section aria-label="Why homeowners call us" className="border-b border-line bg-white">
        <ul className="container-site flex flex-wrap justify-center gap-x-10 gap-y-3 py-5 text-sm font-medium text-ink">
          {["Free, written estimates", ...claims, "Cabinets, counters, islands & backsplashes", "Calgary & surrounding communities"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check aria-hidden className="h-4 w-4 text-gold-deep" strokeWidth={2.25} /> {t}
            </li>
          ))}
        </ul>
      </section>

      {/* Intro: first paragraph has the main phrase and links to the hub */}
      <section aria-labelledby="intro-heading" className="py-16 md:py-20">
        <div className="container-site max-w-3xl">
          <h2 id="intro-heading" className="sr-only">
            About our kitchen remodeling service
          </h2>
          <p className="text-lg leading-relaxed text-ink md:text-xl">
            {site.name} provides kitchen remodeling in Calgary and the surrounding communities, from a new backsplash or
            countertop to a complete{" "}
            <Link href="/kitchen-remodeling" className="font-medium text-gold-deep underline underline-offset-4">
              kitchen renovation
            </Link>{" "}
            with new layout, cabinets and lighting. We also take on bathroom and whole-home renovations.
          </p>
        </div>
      </section>

      {/* 3. THREE SERVICE BLOCKS */}
      <section aria-labelledby="services-heading" className="pb-20 md:pb-24">
        <div className="container-site">
          <SectionHeading eyebrow="What we do" title="Renovation services" id="services-heading" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {blocks.map((b) => (
              <article key={b.href} className="flex flex-col overflow-hidden rounded-[3px] border border-line bg-white">
                <div className="relative aspect-[16/10] bg-sand">
                  <Image src={b.photo.src} alt={b.photo.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-2xl text-charcoal">
                    <Link href={b.href} className="hover:text-gold-deep">
                      {b.title}
                    </Link>
                  </h3>
                  <ul className="mt-4 flex-1 space-y-2">
                    {b.items.map((i) => (
                      <li key={i} className="flex gap-2.5 text-ink">
                        <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-gold-deep" strokeWidth={2.25} />
                        {i}
                      </li>
                    ))}
                  </ul>
                  <Link href="#estimate" className="mt-6 inline-flex items-center gap-2 font-semibold text-gold-deep hover:text-gold-deeper">
                    Get Quote <ArrowRight aria-hidden className="h-4 w-4" />
                    <span className="sr-only"> for {b.title.toLowerCase()}</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <ul className="mt-10 flex flex-wrap gap-2.5" aria-label="All services">
            {servicePills.map((r) => (
              <li key={r.path}>
                <Link href={r.path} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm text-ink hover:border-gold-deep hover:text-gold-deep">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. RECENT PROJECTS: real photos only, otherwise omitted */}
      {projects.length ? (
        <section aria-labelledby="projects-heading" className="bg-white py-20 md:py-24">
          <div className="container-site">
            <SectionHeading eyebrow="Recent projects" title="Kitchens we've renovated" id="projects-heading" />
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {projects.map((p) => (
                <li key={p.slug}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-sand">
                    <Image src={p.after.src} alt={p.after.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="mt-4 text-lg text-charcoal">
                    {p.title}, {p.community}
                  </h3>
                  <p className="mt-1 text-stone">{p.summary}</p>
                </li>
              ))}
            </ul>
            <Link href="/projects" className="mt-8 inline-flex items-center gap-2 font-semibold text-gold-deep">
              See all kitchen renovation projects <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
        </section>
      ) : null}

      {/* 5. HOW IT WORKS */}
      <ProcessSteps eyebrow="How it works" title="From first call to finished kitchen" steps={steps} className="bg-sand" />

      {/* 6. WHY CHOOSE US */}
      <section aria-labelledby="why-heading" className="py-20 md:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="Why choose us" title="What working with us is like" id="why-heading" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-[3px] border border-line bg-white p-7">
                <Icon aria-hidden className="h-7 w-7 text-gold-deep" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg text-charcoal">{title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-stone">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. TESTIMONIALS: real only; empty array = section omitted */}
      {testimonials.length ? (
        <section aria-labelledby="reviews-heading" className="bg-white py-20 md:py-24">
          <div className="container-site">
            <SectionHeading eyebrow="Reviews" title="What our clients say" id="reviews-heading" />
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t.name + t.text.slice(0, 20)}>
                  <figure className="h-full rounded-[3px] border border-line bg-cream p-7">
                    <blockquote className="leading-relaxed text-ink">&ldquo;{t.text}&rdquo;</blockquote>
                    <figcaption className="mt-4 text-sm font-semibold text-charcoal">
                      {t.name}, {t.community}
                      {t.source ? <span className="font-normal text-stone"> · {t.source}</span> : null}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* 8. SERVICE AREAS */}
      <section aria-labelledby="areas-heading" className="bg-charcoal py-16 text-white md:py-20">
        <div className="container-site on-dark flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow eyebrow-light">Service areas</p>
            <h2 id="areas-heading" className="mt-3 text-3xl text-white">
              Calgary and nearby communities
            </h2>
          </div>
          <ul className="flex flex-wrap gap-3">
            {site.serviceAreas.map((a) => (
              <li key={a} className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm">
                <MapPin aria-hidden className="h-4 w-4 text-gold" strokeWidth={1.75} /> {a}
              </li>
            ))}
          </ul>
          <Link href="/service-areas" className="text-sm font-semibold text-gold underline underline-offset-4">
            Our service areas
          </Link>
        </div>
      </section>

      {/* 9. FAQ (FAQPage schema emitted by the component that renders it) */}
      <FaqSection faqs={faqs} eyebrow="FAQ" title="Common questions about kitchen remodeling" className="bg-cream" />

      {/* 10. FINAL CTA: phone + form */}
      <QuoteSection
        title="Get a free kitchen remodeling estimate"
        text="Call us, or send the form with a few photos of your kitchen. We'll get back to you to talk it through and book a visit."
      />
      <PageSchema path={"/"} name="Kitchen Remodeling in Calgary" description={metadata.description as string} />
    </>
  );
}
