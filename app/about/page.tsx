import Link from "next/link";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import SectionHeading from "@/components/SectionHeading";
import { promises } from "@/lib/promises";
import { buildMetadata } from "@/lib/seo";
import { site, trustClaims } from "@/lib/site";
import PageSchema from "@/components/PageSchema";

const path = "/about";

export const metadata = buildMetadata({
  title: "About Calgary Kitchen Remodeling",
  description:
    "About Calgary Kitchen Remodeling, a division of Handyman Calgary NW: kitchen, bathroom and home renovations across Calgary and area. Call (825) 454-7888.",
  path,
});

export default function AboutPage() {
  const claims = trustClaims();
  const rb = site.relatedBusiness;
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="About Calgary Kitchen Remodeling"
        intro={
          <p>
            Calgary Kitchen Remodeling is the kitchen renovation division of{" "}
            {rb.url ? <a href={rb.url}>{rb.name}</a> : rb.name}, focused on{" "}
            <Link href="/kitchen-remodeling">kitchen remodeling in Calgary</Link> and nearby communities.
          </p>
        }
        crumbs={[{ name: "About", path }]}
      />

      <section aria-labelledby="story-heading" className="bg-white py-20 md:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="prose-site">
            <h2 id="story-heading" className="!mt-0">
              Who we are
            </h2>
            {/* NEEDS CONFIRMATION: the owner's story, name, years in the trade. Shown only once supplied in lib/site.ts. */}
            {site.owner ? (
              <p>
                {site.name} is run by {site.owner}
                {site.established ? `, in business since ${site.established}` : ""}.
              </p>
            ) : null}
            <p>
              {site.name} is a division of {rb.name}. We take on kitchen renovations of every size, from a new
              backsplash to a full remodel, along with{" "}
              <Link href="/bathroom-renovation-calgary">bathroom renovations</Link> and{" "}
              <Link href="/home-renovation-calgary">wider home renovations</Link>.
            </p>
            <p>We work in {site.serviceAreas.join(", ")}.</p>
          </div>
          {claims.length ? (
            <div className="rounded-[3px] bg-sand p-8">
              <h3 className="text-xl text-charcoal">Credentials</h3>
              <ul className="mt-4 space-y-2 text-ink">
                {claims.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="how-heading" className="py-20 md:py-24">
        <div className="container-site">
          <SectionHeading eyebrow="How we work" title="What you can expect from us" id="how-heading" />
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

      <QuoteSection title="Let's talk about your project" text="Call us or send the form with a few details and photos. We'll get back to you to talk it through and arrange a visit." />
      <PageSchema path={path} name="About Calgary Kitchen Remodeling" description={metadata.description as string} />
    </>
  );
}
