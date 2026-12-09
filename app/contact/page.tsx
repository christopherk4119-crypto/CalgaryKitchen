import { Mail, MapPin, Phone } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteForm from "@/components/QuoteForm";
import { buildMetadata } from "@/lib/seo";
import { mailHref, site, telHref } from "@/lib/site";
import PageSchema from "@/components/PageSchema";

const path = "/contact";

export const metadata = buildMetadata({
  title: "Contact Us | Free Kitchen Renovation Estimates",
  description:
    "Contact Calgary Kitchen Remodeling for a free estimate on a kitchen, bathroom or home renovation. Call (825) 454-7888 or send photos with the form.",
  path,
});

export default function ContactPage() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-site">
        <Breadcrumbs items={[{ name: "Contact", path }]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] leading-[1.08] text-charcoal">Get a Free Renovation Estimate</h1>
            <p className="mt-6 text-lg leading-relaxed text-stone">
              Contact us for a free estimate on your kitchen, bathroom or home renovation. The fastest way is to call; or send the form with
              a few photos and we&apos;ll call you back.
            </p>
            <a
              href={telHref}
              className="mt-8 inline-flex items-center gap-3 rounded-[3px] bg-gold-deep px-7 py-5 font-heading text-2xl font-semibold text-white hover:bg-gold-deeper"
            >
              <Phone aria-hidden className="h-6 w-6" strokeWidth={2} /> Call {site.phone}
            </a>
            <ul className="mt-8 space-y-4 text-ink">
              <li className="flex items-center gap-3">
                <Mail aria-hidden className="h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <a href={mailHref} className="break-all underline underline-offset-4">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin aria-hidden className="h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.5} /> Serving {site.serviceAreas.join(", ")}
              </li>
              {site.hours ? <li>{site.hours}</li> : null}
            </ul>
          </div>
          <div id="estimate" className="rounded-[4px] border border-line bg-white p-6 md:p-8">
            <h2 className="text-2xl text-charcoal">Tell us about your project</h2>
            <div className="mt-6">
              <QuoteForm />
            </div>
          </div>
        </div>
      </div>
      <PageSchema path={path} name="Get a Free Renovation Estimate" description={metadata.description as string} />
    </section>
  );
}
