import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import Button from "@/components/Button";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import EstimateForm from "@/components/EstimateForm";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import ProcessSteps from "@/components/ProcessSteps";
import SectionHeading from "@/components/SectionHeading";
import { areaSummaries, homeFaqs, services, trustItems, whyUs } from "@/lib/content";
import { photos } from "@/lib/images";
import { websiteSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Kitchen Renovations Calgary | Calgary Kitchen Remodeling",
  description:
    "Kitchen renovations and remodeling in Calgary, from cabinet and countertop upgrades to full remodels. Clear quotes, careful work. Request a free estimate.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteSchema()} />

      {/* 1. HERO */}
      <section className="on-dark relative isolate overflow-hidden bg-charcoal text-white">
        <Image
          src={photos.hero.src}
          alt={photos.hero.alt}
          fill
          priority
          sizes="100vw"
          quality={70}
         
          className="-z-10 object-cover object-[65%_50%]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/10 md:via-charcoal/45 md:via-40% md:to-transparent md:to-75%" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-charcoal/60 to-transparent" />
        <div className="container-site flex min-h-[640px] flex-col justify-center py-20 md:min-h-[min(84vh,760px)] md:py-24">
          <div className="max-w-xl">
            <p className="eyebrow eyebrow-light">Kitchen renovations &amp; remodeling in Calgary</p>
            <h1 className="mt-5 text-[clamp(2.5rem,1.6rem+3.6vw,4.4rem)] font-semibold leading-[1.04] text-white">
              Beautiful kitchens. Built for Calgary homes.
            </h1>
            <span className="rule-gold mt-7" aria-hidden />
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/85">
              From modern upgrades to full renovations, we design and build kitchens that fit your lifestyle, your home and your budget.
            </p>
            <div className="mt-9">
              <Button href="/contact/">Request an estimate</Button>
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-7 gap-y-4">
              {trustItems.map(({ label, icon: Icon }) => (
                <li key={label} className="flex items-center gap-3 text-sm font-medium text-white/90">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/70 text-gold">
                    <Icon aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Script overlay with hand-drawn underline */}
        <div className="pointer-events-none absolute bottom-8 right-6 hidden text-right md:block lg:bottom-12 lg:right-12">
          <p className="font-script text-[2.6rem] leading-none text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] lg:text-[3.2rem]">
            More than just a kitchen. It&apos;s home.
          </p>
          <svg aria-hidden viewBox="0 0 320 22" className="ml-auto mt-1 h-5 w-[280px] text-gold" fill="none">
            <path d="M4 15 C 70 6, 150 4, 316 9 M 40 18 C 120 12, 210 11, 290 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </section>

      {/* 2. SERVICES ROW */}
      <section aria-labelledby="services-heading" className="bg-white py-20 md:py-24">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Our kitchen remodeling services"
            title="Everything you need for a stunning kitchen."
            id="services-heading"
          />
          <ul className="mt-14 grid grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-line">
            {services.map(({ title, text, href, icon: Icon }) => (
              <li key={title} className="px-3 text-center lg:px-5" data-reveal>
                <Link href={href} className="group flex h-full flex-col items-center">
                  <Icon aria-hidden className="h-10 w-10 text-gold transition-transform duration-300 group-hover:-translate-y-1" strokeWidth={1.1} />
                  <h3 className="mt-5 text-[1.02rem] leading-snug text-charcoal group-hover:text-gold-deep">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{text}</p>
                  <span className="mt-4 text-gold-deep opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. BEFORE / AFTER */}
      <section aria-labelledby="transform-heading" className="bg-cream">
        <div className="grid lg:grid-cols-2">
          <BeforeAfterSlider before={photos.before} after={photos.after} className="aspect-[4/3] w-full lg:aspect-auto lg:min-h-[520px]" />
          <div className="on-dark flex items-center bg-charcoal px-6 py-16 text-white md:px-14 lg:px-20">
            <div className="max-w-lg" data-reveal>
              <p className="eyebrow eyebrow-light">Kitchen transformations</p>
              <h2 id="transform-heading" className="mt-3 text-[clamp(1.9rem,1.3rem+1.9vw,2.85rem)] leading-tight text-white">
                See the transformation.
              </h2>
              <span className="rule-gold mt-6" aria-hidden />
              <p className="mt-6 leading-relaxed text-white/80">
                Drag the slider to see how a tired, closed-in kitchen can become a bright, easy space to cook and gather in. New cabinets,
                counters, lighting and a smarter layout change how the whole home feels.
              </p>
              <div className="mt-9">
                <Button href="/gallery/" variant="outline-light">View our gallery</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY US + ESTIMATE FORM */}
      <section aria-labelledby="why-heading" className="bg-sand py-20 md:py-24">
        <div className="container-site grid items-start gap-14 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="eyebrow">Why homeowners choose Calgary Kitchen Remodeling</p>
            <h2 id="why-heading" className="mt-3 text-[clamp(1.85rem,1.3rem+1.9vw,2.6rem)] leading-tight text-charcoal">
              A kitchen you&apos;ll love living in, and a process you&apos;ll actually enjoy.
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <ul className="mt-10 grid gap-8 sm:grid-cols-2">
              {whyUs.map(({ title, text, icon: Icon }) => (
                <li key={title} className="flex gap-4" data-reveal>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-white text-gold">
                    <Icon aria-hidden className="h-5 w-5" strokeWidth={1.4} />
                  </span>
                  <span>
                    <h3 className="text-lg text-charcoal">{title}</h3>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-stone">{text}</p>
                  </span>
                </li>
              ))}
            </ul>
            <div className="relative mt-12 hidden aspect-[16/9] overflow-hidden rounded-[3px] lg:block">
              <Image src={photos.island.src} alt={photos.island.alt} fill sizes="(min-width: 1280px) 600px, 45vw" className="object-cover" />
            </div>
          </div>
          <div id="estimate" className="rounded-[4px] border border-line bg-white p-7 shadow-[0_20px_50px_rgba(30,30,30,0.08)] md:p-10">
            <p className="eyebrow">Request an estimate</p>
            <h2 className="mt-3 text-[clamp(1.7rem,1.3rem+1.3vw,2.25rem)] leading-tight text-charcoal">Let&apos;s talk about your kitchen.</h2>
            <p className="mt-3 text-stone">Free and no obligation. We&apos;ll get back to you to set up a time to visit.</p>
            <div className="mt-7">
              <EstimateForm variant="compact" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. COST TEASER */}
      <section aria-labelledby="cost-heading" className="bg-white py-20 md:py-24">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow">Kitchen renovation costs in Calgary</p>
            <h2 id="cost-heading" className="mt-3 text-[clamp(1.85rem,1.3rem+1.9vw,2.6rem)] leading-tight text-charcoal">
              What does a kitchen renovation cost?
            </h2>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 text-lg leading-relaxed text-stone">
              Every kitchen is different. The biggest factors are the size of the room, whether the layout changes, the cabinets and
              countertops you choose, and how much plumbing and electrical needs to move. Our cost guide walks through each one, with
              honest ways to save, so you can plan with confidence.
            </p>
            <div className="mt-9">
              <Button href="/kitchen-renovation-cost-calgary/">See our cost guide</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[3px]">
            <Image src={photos.shelves.src} alt={photos.shelves.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* 6. PROCESS (SEO addition) */}
      <ProcessSteps />

      {/* 7. FAQ */}
      <FaqSection faqs={homeFaqs} title="Kitchen renovation questions, answered." className="bg-cream" />

      {/* 8. SERVICE AREAS STRIP */}
      <section aria-labelledby="areas-heading" className="border-t border-line bg-white py-16">
        <div className="container-site flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <p className="eyebrow">Service areas</p>
            <h2 id="areas-heading" className="mt-3 text-2xl text-charcoal md:text-3xl">
              Kitchen renovations across Calgary &amp; area.
            </h2>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {areaSummaries.map((a) => (
              <li key={a.id}>
                <Link
                  href={`/service-areas/#${a.id}`}
                  className="group flex items-start gap-2.5 rounded-[3px] border border-line px-4 py-3.5 transition-colors hover:border-gold"
                >
                  <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
                  <span>
                    <span className="block font-heading font-semibold text-charcoal group-hover:text-gold-deep">{a.name}</span>
                    <span className="block text-xs text-stone">{a.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
