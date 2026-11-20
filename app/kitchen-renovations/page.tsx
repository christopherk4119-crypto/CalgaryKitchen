import Image from "next/image";
import Link from "next/link";
import ContentLayout from "@/components/ContentLayout";
import CtaBand from "@/components/CtaBand";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ProcessSteps from "@/components/ProcessSteps";
import RelatedLinks from "@/components/RelatedLinks";
import { photos } from "@/lib/images";
import { serviceSchema, type Faq } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const path = "/kitchen-renovations/";

export const metadata = buildMetadata({
  title: "Kitchen Renovations Calgary | Full Kitchen Remodels",
  description:
    "Full kitchen renovations in Calgary: layout, cabinets, counters, plumbing, electrical, lighting and flooring, managed start to finish. Get a free estimate.",
  path,
});

const faqs: Faq[] = [
  {
    q: "What's included in a full kitchen renovation?",
    a: "Usually: design and layout, demolition, any plumbing and electrical changes, drywall repairs, cabinets, countertops, backsplash, lighting, flooring, paint and final fixtures. Your written quote lists exactly what is and isn't included, so there are no grey areas.",
  },
  {
    q: "Can you move my sink, stove or walls?",
    a: "Often, yes. Moving a sink or range means moving plumbing, gas or electrical, and removing a wall may involve structural work. These changes add cost and time, so we'll walk you through the trade-offs and confirm what permits your project needs before you decide.",
  },
  {
    q: "How long will I be without a kitchen?",
    a: "For a full remodel, plan for several weeks without a fully working kitchen. We order cabinets and counters before demolition starts, so the disruptive part is as short as we can make it. Your quote includes an estimated schedule.",
  },
  {
    q: "Do I need a designer before I call you?",
    a: "No. Design and layout planning is part of how we work. If you already have a designer or plans, we're happy to build from them.",
  },
  {
    q: "Do you renovate kitchens in condos and townhomes?",
    a: "Yes. Condos and townhomes often have building rules about work hours, noise, elevator bookings and approvals. Let us know early and we'll plan around them.",
  },
  {
    q: "Can I supply my own appliances or materials?",
    a: "Usually, yes. We just need the specs early (especially appliance sizes) so the cabinets and openings are built to fit. We'll talk through who is responsible for ordering, delivery and warranty on anything you supply.",
  },
];

export default function KitchenRenovationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Kitchen renovations & remodeling"
        title="Kitchen Renovations in Calgary"
        intro={
          <p>
            A full kitchen renovation, planned properly and built carefully. From the first sketch to the final walkthrough, one team
            manages the whole job, so you can focus on how you&apos;ll use the space.
          </p>
        }
        photo={photos.hero}
        crumbs={[{ name: "Kitchen Renovations", path }]}
      />
      <JsonLd
        data={serviceSchema({
          name: "Kitchen Renovations in Calgary",
          serviceType: "Kitchen renovation",
          description:
            "Complete kitchen renovations and remodeling in Calgary and area, including design, cabinets, countertops, plumbing and electrical, lighting and flooring.",
          path,
        })}
      />

      <ContentLayout
        asideLinks={[
          { href: "#whats-included", label: "What's included" },
          { href: "#renovation-types", label: "Refresh, remodel or full renovation" },
          { href: "#plumbing-electrical", label: "Plumbing & electrical" },
          { href: "#lighting-flooring", label: "Lighting & flooring" },
          { href: "#design-project-management", label: "Design & project management" },
          { href: "#process", label: "Our process" },
          { href: "#faq", label: "FAQ" },
        ]}
      >
        <p className="text-xl leading-relaxed text-charcoal">
          Most people don&apos;t renovate a kitchen because it&apos;s ugly. They renovate because it doesn&apos;t work: not enough counter
          space, a fridge door that hits the island, a dark corner where nobody wants to cook, cabinets that are falling apart. A good
          kitchen renovation fixes how the room works first, and then makes it beautiful.
        </p>
        <p>
          That&apos;s how we approach every kitchen renovation in Calgary. We start with how you cook, how many people are in the room at
          dinner time, where the kids do homework and where the groceries land. Then we design a kitchen around that, and build it to
          last.
        </p>

        <h2 id="whats-included">What&apos;s included in a kitchen renovation</h2>
        <p>Every project is different, but a full kitchen remodel usually covers:</p>
        <ul>
          <li>
            <strong>Design and layout:</strong> measuring, planning the work triangle and storage, and choosing finishes.
          </li>
          <li>
            <strong>Demolition and prep:</strong> careful removal of the old kitchen, protecting floors and the rest of your home.
          </li>
          <li>
            <strong>Plumbing and electrical:</strong> new or relocated sinks, dishwasher and fridge water lines, outlets, circuits and
            lighting.
          </li>
          <li>
            <strong>Cabinets:</strong> custom, semi-custom or{" "}
            <Link href="/cabinets/">IKEA kitchen cabinet installation</Link>, plus hardware and organizers.
          </li>
          <li>
            <strong>Countertops and backsplash:</strong> quartz, granite, porcelain, laminate and tile. See our{" "}
            <Link href="/countertops-backsplashes/">countertops and backsplashes</Link> page.
          </li>
          <li>
            <strong>Lighting, flooring, drywall and paint:</strong> the finishing work that makes the room feel complete.
          </li>
        </ul>
        <p>
          Your written quote spells out exactly what&apos;s included. If something isn&apos;t in it, we say so up front, not halfway
          through the job.
        </p>

        <h2 id="renovation-types">Refresh, remodel or full renovation?</h2>
        <p>Not every kitchen needs to be gutted. There are really three levels of kitchen renovation, and we&apos;ll be honest about which one fits yours.</p>
        <h3>A kitchen refresh</h3>
        <p>
          If your cabinet boxes are solid and the layout works, a refresh can make a big difference for a smaller investment: painting or
          refacing cabinets, new hardware, a new backsplash and better lighting. It&apos;s fast, and you keep using your kitchen for most
          of it.
        </p>
        <h3>A mid-range remodel</h3>
        <p>
          New cabinets and countertops in the same layout. Plumbing and appliances stay roughly where they are, which keeps costs and
          timelines under control. It&apos;s a popular choice for Calgary homes built in the &apos;80s, &apos;90s and early 2000s,
          where the layout is fine but the finishes have had their day.
        </p>
        <h3>A full custom renovation</h3>
        <p>
          The layout changes: walls come out, the sink moves to the island, the pantry gets rebuilt. Custom cabinetry and premium
          finishes. This is the biggest project, and the one where planning matters most.
        </p>
        <p>
          Wondering what each level costs? Our <Link href="/kitchen-renovation-cost-calgary/">Calgary kitchen renovation cost guide</Link>{" "}
          explains what drives the price and how to plan a realistic budget.
        </p>

        <figure className="!mt-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[3px]">
            <Image src={photos.island.src} alt={photos.island.alt} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-sm text-stone">An island with seating turns the kitchen into the place everyone gathers.</figcaption>
        </figure>

        <h2 id="plumbing-electrical">Plumbing &amp; electrical</h2>
        {/* CONFIRM WITH CLIENT: is plumbing & electrical done in-house, or by licensed subcontractors? Update this copy. */}
        <p>
          A new kitchen often means moving a sink, adding a dishwasher or a fridge water line, adding outlets to an island, or putting in
          dedicated circuits for modern appliances. This is the part of a renovation you never see once it&apos;s done, and the part you
          most need done right.
        </p>
        <p>
          All plumbing and electrical work is planned up front and done to code. We&apos;ll tell you who will be doing the work on your
          project and confirm what permits it needs, so there are no surprises at inspection or when you sell your home.
        </p>

        <h2 id="lighting-flooring">Lighting &amp; flooring</h2>
        <p>
          Lighting is the cheapest way to make a kitchen feel expensive. We plan it in three layers: general lighting (pot lights) to
          light the room, task lighting under the cabinets so you&apos;re not cutting vegetables in your own shadow, and feature lighting,
          like pendants over the island, for warmth.
        </p>
        <p>
          For flooring, we look at what holds up to Calgary life: dry winters, gravel and salt on boots, and dropped pots. Luxury vinyl
          plank, porcelain tile and engineered hardwood all have their place. We&apos;ll walk you through how each one handles water,
          wear and comfort underfoot, and how it transitions to the rest of your main floor.
        </p>

        <h2 id="design-project-management">Design &amp; project management</h2>
        <p>
          A kitchen renovation involves a lot of moving parts: cabinet makers, countertop fabricators, trades, inspections and deliveries.
          The difference between a smooth project and a stressful one is almost always planning and communication.
        </p>
        <p>You get:</p>
        <ul>
          <li>A layout and materials plan before any work is quoted, so you know exactly what you&apos;re getting.</li>
          <li>A written, itemized quote, with no vague &quot;allowances&quot; that grow later.</li>
          <li>A schedule built around real lead times for cabinets and counters.</li>
          <li>One main point of contact, and regular updates while work is underway.</li>
          {/* CONFIRM WITH CLIENT: site-protection / daily clean-up practice */}
          <li>A clean, protected home. We put down floor protection and tidy up at the end of each day.</li>
        </ul>

        <h2>Why homeowners choose us for their kitchen renovation</h2>
        {/* CONFIRM WITH CLIENT: owner background and experience */}
        <p>
          Calgary Kitchen Remodeling is a division of <a href="https://handymancalgarynw.com/">Handyman Calgary NW</a>, led by owner Cam,
          who brings years of hands-on experience in framing, drywall, painting, flooring and tiling. That background matters in a
          kitchen, where the finishing details are what you see every day. <Link href="/about/">Learn more about our team</Link>.
        </p>
      </ContentLayout>

      <ProcessSteps id="process" className="bg-sand" title="How your kitchen renovation comes together." />
      <FaqSection faqs={faqs} title="Kitchen renovation FAQ." />
      <CtaBand title="Let's plan your kitchen renovation." />
      <RelatedLinks
        links={[
          { href: "/kitchen-renovation-cost-calgary/", title: "Kitchen renovation costs", text: "What drives the price of a Calgary kitchen renovation, and how to save." },
          { href: "/cabinets/", title: "Cabinet installation", text: "Custom, semi-custom and IKEA cabinets, explained honestly." },
          { href: "/countertops-backsplashes/", title: "Countertops & backsplashes", text: "Quartz, granite, porcelain and laminate: pros and cons." },
          { href: "/contact/", title: "Request an estimate", text: "Tell us about your kitchen and we'll set up a visit." },
        ]}
      />
    </>
  );
}
