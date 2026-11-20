import Image from "next/image";
import Link from "next/link";
import { FileText, Hammer, MessageSquare, ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import ProcessSteps from "@/components/ProcessSteps";
import SectionHeading from "@/components/SectionHeading";
import { photos } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
// REPLACE WITH VECTOR/TRANSPARENT LOGO WHEN AVAILABLE
import logoFull from "@/public/images/logo-full.png";

const path = "/about/";

export const metadata = buildMetadata({
  title: "About Us | Calgary Kitchen Remodeling",
  description:
    "Calgary Kitchen Remodeling is a division of Handyman Calgary NW, led by owner Cam. Meet the team behind your kitchen renovation. Request a free estimate.",
  path,
});

const values = [
  { icon: MessageSquare, title: "Honest advice", text: "If a refresh will do, we'll tell you. If something isn't worth the money, we'll say so." },
  { icon: FileText, title: "Clear, written quotes", text: "Itemized, in plain language. You'll know what's included before anything starts." },
  { icon: Hammer, title: "Careful craftsmanship", text: "Straight lines, tight seams, level cabinets: the details you notice every day." },
  { icon: ShieldCheck, title: "Respect for your home", text: "Protected floors, tidy work areas and clear communication from start to finish." },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line bg-sand">
        <div className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs items={[{ name: "About", path }]} />
            <p className="eyebrow mt-8">About us</p>
            <h1 className="mt-4 text-[clamp(2.1rem,1.4rem+2.6vw,3.4rem)] leading-[1.08] text-charcoal">About Calgary Kitchen Remodeling</h1>
            <span className="rule-gold mt-6" aria-hidden />
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">
              We&apos;re a Calgary kitchen renovation team built on hands-on trade experience. We design and build kitchens that work
              beautifully for real families, with a process that&apos;s calm, clear and free of surprises.
            </p>
          </div>
          <div className="rounded-[4px] bg-white p-6 shadow-[0_20px_50px_rgba(30,30,30,0.08)]">
            {/* REPLACE WITH VECTOR/TRANSPARENT LOGO WHEN AVAILABLE */}
            <Image src={logoFull} alt={`${site.name} logo: Better kitchens. Brighter lives.`} priority sizes="(min-width: 1024px) 480px, 90vw" className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section aria-labelledby="story-heading" className="bg-cream py-20 md:py-24">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[3px]">
            <Image src={photos.classic.src} alt={photos.classic.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="prose-site">
            <p className="eyebrow">Our story</p>
            <h2 id="story-heading" className="!mt-3">
              A division of {site.parent.name}
            </h2>
            {/* CONFIRM WITH CLIENT that these apply to this business: owner name, 25 years' experience, trades listed, licensed, insured, WCB-compliant */}
            <p>
              Calgary Kitchen Remodeling is the kitchen renovation division of{" "}
              <a href={site.parent.url}>{site.parent.name}</a>. We focus on one room, the kitchen, because it&apos;s the room that
              changes how a whole home feels.
            </p>
            <p>
              The team is led by owner <strong>{site.owner}</strong>, who brings <strong>25 years of hands-on experience</strong> in
              framing, drywall, painting, flooring and tiling. That trade background shows in the parts of a kitchen most people
              don&apos;t think about until they&apos;re done badly: walls that are flat and square, tile that lines up, flooring that
              transitions cleanly, and paint lines you could rule with a pencil.
            </p>
            <p>
              We are <strong>licensed, insured and WCB-compliant</strong>, so you can have us in your home with confidence.
            </p>
            <p>
              When you call, you talk to people who actually do the work and who&apos;ll be accountable for it from the first visit to
              the final walkthrough.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="bg-white py-20 md:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="What we believe" title="The way a renovation should feel." id="values-heading" />
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} data-reveal>
                <Icon aria-hidden className="h-9 w-9 text-gold" strokeWidth={1.2} />
                <h3 className="mt-4 text-xl text-charcoal">{title}</h3>
                <p className="mt-2 leading-relaxed text-stone">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps title="How we work, step by step." />

      <section aria-labelledby="area-heading" className="bg-cream py-20">
        <div className="container-site max-w-3xl">
          <SectionHeading eyebrow="Where we work" title="Serving Calgary and surrounding communities." id="area-heading" />
          <p className="mt-6 text-lg leading-relaxed text-stone">
            We renovate kitchens across Calgary (NW, NE, SW and SE) and in Airdrie, Cochrane, Chestermere and Okotoks.{" "}
            <Link href="/service-areas/" className="text-gold-deep underline underline-offset-4">
              See all our service areas
            </Link>
            , or explore our <Link href="/kitchen-renovations/" className="text-gold-deep underline underline-offset-4">kitchen renovation services</Link>.
          </p>
        </div>
      </section>

      <CtaBand title={`Let's talk about your kitchen.`} />
    </>
  );
}
