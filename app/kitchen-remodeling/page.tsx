import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ProcessSteps from "@/components/ProcessSteps";
import FaqSection from "@/components/FaqSection";
import QuoteSection from "@/components/QuoteSection";
import JsonLd from "@/components/JsonLd";
import SectionHeading from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema, type Faq } from "@/lib/schema";
import { site } from "@/lib/site";
import PageSchema from "@/components/PageSchema";
import QuickAnswer from "@/components/QuickAnswer";
import { route } from "@/lib/routes";

const answer = {
  q: "What does a kitchen renovation in Calgary involve?",
  a: "A kitchen renovation in Calgary usually means planning the layout, ordering cabinets and counters before demolition, removing the old kitchen, having licensed trades handle any plumbing, gas or electrical changes (with City of Calgary permits where required), then installing cabinets, countertops, backsplash, lighting and flooring, and finishing with a walkthrough to fix anything that isn't right.",
};
const path = "/kitchen-remodeling";
const description =
  "Kitchen renovations in Calgary: layout, cabinets, countertops, islands, backsplash, flooring and lighting, managed as one project. Call (825) 454-7888.";

export const metadata = buildMetadata({ title: "Kitchen Renovations Calgary | Free Estimates", description, path });

const spokes = [
  { href: "/kitchen-cabinets-calgary", title: "Kitchen cabinets", text: "Custom, semi-custom and IKEA cabinets, supplied and installed, plus refacing.", photo: photos.cabinets },
  { href: "/kitchen-countertops-calgary", title: "Kitchen countertops", text: "Quartz, granite, porcelain and laminate, templated to your cabinets.", photo: photos.quartz },
  { href: "/kitchen-islands-calgary", title: "Kitchen islands", text: "Custom islands sized for your room, with seating, storage, sinks or outlets.", photo: photos.island },
  { href: "/kitchen-backsplash-calgary", title: "Backsplashes", text: "Subway, mosaic, porcelain and slab backsplashes with clean layouts.", photo: photos.subway },
];

const faqs: Faq[] = [
  {
    q: "How long does a kitchen renovation take?",
    a: "It depends on the scope and on lead times for cabinets and counters, which are ordered before demolition starts. We give you a schedule with your estimate and update it if anything changes.",
  },
  {
    q: "Can I live at home during a kitchen renovation?",
    a: "Most people do. We'll help you plan a temporary kitchen corner with a fridge, microwave and kettle, and keep the work area closed off to limit dust.",
  },
  {
    q: "Do I need a permit to renovate my kitchen in Calgary?",
    a: "Replacing cabinets and counters in the same layout usually doesn't need a building permit. Moving plumbing, gas or wiring needs trade permits, and removing a wall needs a building permit. We confirm for your project.",
  },
  {
    q: "Do you handle plumbing and electrical?",
    a: "Plumbing, gas and electrical work is done by licensed trades with the permits it needs, coordinated as part of your project so you don't have to manage them yourself.",
  },
  {
    q: "Can you work with a kitchen designer or plans I already have?",
    a: "Yes. If you have a design or IKEA plan, we'll review it, check measurements and point out anything that could cause problems before you order.",
  },
];

export default function KitchenRemodelingHub() {
  return (
    <>
      <PageHero
        eyebrow="Kitchen remodeling"
        title="Kitchen Renovations & Remodeling in Calgary"
        intro={
          <p>
            Kitchen renovations in Calgary, planned and built as one project: layout, cabinets, countertops, islands,
            backsplash, flooring and lighting, with one team coordinating the trades from tear-out to final
            walkthrough.
          </p>
        }
        photo={photos.shaker}
        crumbs={[{ name: "Kitchen Remodeling", path }]}
      />
      <QuickAnswer q={answer.q} a={answer.a} updated={route(path).lastmod} />

      {/* Spokes */}
      <section aria-labelledby="parts-heading" className="py-20 md:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="The parts of a kitchen remodel"
            title="Pick the part you're planning, or do it all"
            id="parts-heading"
            intro={<p>Each of these has its own page with what's included, how the job runs and what drives the price.</p>}
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {spokes.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="group block h-full overflow-hidden rounded-[3px] border border-line bg-white transition-colors hover:border-gold-deep">
                  <div className="relative aspect-[4/3] bg-sand">
                    <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="flex items-center justify-between gap-3 text-lg text-charcoal">
                      {s.title} in Calgary
                      <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1" />
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-stone">{s.text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-stone">
            Weighing up cabinet options? Read{" "}
            <Link href="/custom-vs-ikea-cabinets-calgary" className="font-medium text-gold-deep underline underline-offset-4">
              custom vs IKEA cabinets
            </Link>
            . Working out a budget? See{" "}
            <Link href="/kitchen-renovation-cost-calgary" className="font-medium text-gold-deep underline underline-offset-4">
              kitchen renovation costs in Calgary
            </Link>
            .
          </p>
        </div>
      </section>

      {/* The rest of the kitchen */}
      <section aria-labelledby="rest-heading" className="bg-white py-20 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="prose-site">
            <h2 id="rest-heading" className="!mt-0">
              Everything else a kitchen remodel touches
            </h2>
            <h3>Layout and design</h3>
            <p>
              The best time to fix a kitchen that doesn't work is before anything is ordered. We look at where you
              prep, cook and clean up, where people gather, and what storage you're missing, then plan the layout
              around that.
            </p>
            <h3>Flooring</h3>
            <p>
              New cabinets rarely line up with the old footprint. We'll talk through whether to keep your floor,
              patch it, or run new flooring through the kitchen and into the next room.
            </p>
            <h3>Lighting</h3>
            <p>
              Under-cabinet lights, pot lights and pendants over an island make a bigger difference than most finishes.
              A licensed electrician does the wiring, with a permit.
            </p>
            <h3>Plumbing, gas and electrical</h3>
            <p>
              Moving a sink, adding a gas range or upgrading circuits for new appliances is done by licensed trades and
              inspected. We coordinate them so you deal with one point of contact.
            </p>
          </div>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-sand">
              <Image src={photos.farmhouse.src} alt={photos.farmhouse.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-stone">Example photo for illustration.</figcaption>
          </figure>
        </div>
      </section>

      <ProcessSteps
        eyebrow="How a kitchen renovation runs"
        title="Five stages, from first visit to final walkthrough"
        className="bg-sand"
        steps={[
          { title: "Visit & listen", text: "We see the kitchen, measure, and talk about how you use it and what you want to change." },
          { title: "Design & estimate", text: "You get a layout, material options and a written, itemised estimate." },
          { title: "Order & schedule", text: "Cabinets, counters and fixtures are ordered, and work is scheduled around delivery so the kitchen isn't out of action longer than it needs to be." },
          { title: "Build", text: "Tear-out, rough-ins and inspections, cabinets, counters, backsplash, lighting and finishing." },
          { title: "Walkthrough", text: "We go over every detail with you and fix anything that isn't right." },
        ]}
      />

      <section aria-labelledby="local-heading" className="bg-white py-16 md:py-20">
        <div className="container-site prose-site max-w-3xl">
          <h2 id="local-heading" className="!mt-0">
            What's different about renovating a kitchen in Calgary
          </h2>
          <p>
            <strong>Permits.</strong> The City of Calgary requires a building permit for structural changes such as
            removing a load-bearing wall, and separate permits for plumbing, gas and electrical work. A like-for-like
            cabinet and counter swap usually doesn't need one. We'll confirm what your project needs.
          </p>
          <p>
            <strong>The age of the house.</strong> Inner-city homes can be a century old. Much of the city's
            established suburbs (Brentwood and Dalhousie in the NW, Acadia and Lake Bonavista in the SE, Marlborough
            in the NE, Oakridge and Palliser in the SW) were built from the 1960s to the 1980s, often with closed-off
            kitchens and original wiring. Newer communities on the edges of the city tend to have open plans that
            only need a refresh. Homes built before about 1990 may have asbestos in drywall compound or flooring, so
            testing before demolition is the safe step.
          </p>
          <p>
            <strong>Winter.</strong> Kitchen renovations are interior work and go ahead all year. Cold mostly
            affects deliveries, a new exterior vent for a range hood, and wood products that need time to adjust to
            indoor humidity.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} eyebrow="FAQ" title="Kitchen renovation questions" />
      <QuoteSection
        title="Start your kitchen renovation"
        text={`Tell us about your kitchen and what you'd like to change. We'll visit, measure and give you a written estimate. Serving ${site.serviceAreas.join(", ")}.`}
      />
      <JsonLd
        data={serviceSchema({
          name: "Kitchen renovation and remodeling in Calgary",
          serviceType: "Kitchen remodeling",
          description,
          path,
          startingPrice: site.pricing.tiers.budget,
        })}
      />
      <PageSchema path={path} name="Kitchen Renovations & Remodeling in Calgary" description={metadata.description as string} answer={answer} />
    </>
  );
}
