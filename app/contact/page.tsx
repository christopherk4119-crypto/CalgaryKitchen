import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import EstimateForm from "@/components/EstimateForm";
import { buildMetadata } from "@/lib/seo";
import { hoursLabel, mailHref, site, telHref } from "@/lib/site";

const path = "/contact/";

export const metadata = buildMetadata({
  title: "Kitchen Renovation Quote Calgary | Free Estimate",
  description:
    "Request a free kitchen renovation estimate in Calgary. Tell us about your kitchen and we'll visit and give you a clear, written quote. Call or write today.",
  path,
});

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line bg-sand">
        <div className="container-site py-14 md:py-16">
          <Breadcrumbs items={[{ name: "Contact", path }]} />
          <p className="eyebrow mt-8">Contact</p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.1rem,1.4rem+2.6vw,3.4rem)] leading-[1.08] text-charcoal">
            Request a Free Kitchen Renovation Estimate
          </h1>
          <span className="rule-gold mt-6" aria-hidden />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Tell us a little about your kitchen. We&apos;ll get back to you to book a visit, then give you a clear, written quote. Free and
            no obligation.
          </p>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="container-site grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-[4px] border border-line bg-white p-6 shadow-[0_20px_50px_rgba(30,30,30,0.06)] md:p-10">
            <h2 className="text-2xl text-charcoal">Tell us about your project</h2>
            <p className="mt-2 text-sm text-stone">Fields marked * are required.</p>
            <div className="mt-7">
              <EstimateForm variant="full" />
            </div>
          </div>

          <aside aria-label="Contact details" className="space-y-6 lg:sticky lg:top-40">
            <div className="on-dark rounded-[3px] bg-charcoal p-7 text-white">
              <p className="eyebrow eyebrow-light">Prefer to talk?</p>
              <a href={telHref} className="mt-3 flex items-center gap-3 font-heading text-2xl font-semibold text-white hover:text-gold">
                <Phone aria-hidden className="h-5 w-5 text-gold" strokeWidth={1.6} /> {site.phoneDisplay}
              </a>
              <a href={mailHref} className="mt-4 flex items-center gap-3 break-all text-white/85 hover:text-white">
                <Mail aria-hidden className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} /> {site.email}
              </a>
              {/* CONFIRM WITH CLIENT: hours */}
              <p className="mt-4 flex items-center gap-3 text-white/85">
                <Clock aria-hidden className="h-5 w-5 text-gold" strokeWidth={1.6} /> {hoursLabel}
              </p>
            </div>
            <div className="rounded-[3px] border border-line bg-white p-7">
              <p className="eyebrow">Service area</p>
              <p className="mt-3 flex items-start gap-3 text-ink">
                <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} />
                <span>
                  {site.city}, {site.region} (NW, NE, SW and SE), plus Airdrie, Cochrane, Chestermere and Okotoks.
                </span>
              </p>
              <Link href="/service-areas/" className="mt-4 inline-block text-sm font-semibold text-gold-deep underline underline-offset-4">
                See our service areas
              </Link>
            </div>
            <div className="rounded-[3px] border border-line bg-white p-7">
              <p className="eyebrow">What happens next</p>
              <ol className="mt-4 space-y-3 text-[0.95rem] text-ink">
                <li className="flex gap-3">
                  <span className="font-heading text-gold-deep">01</span> We reply to set up a time to visit.
                </li>
                <li className="flex gap-3">
                  <span className="font-heading text-gold-deep">02</span> We measure, listen and talk through options.
                </li>
                <li className="flex gap-3">
                  <span className="font-heading text-gold-deep">03</span> You get a clear, written, itemized quote.
                </li>
              </ol>
              <p className="mt-5 text-sm text-stone">
                Curious about budgets first? Read our{" "}
                <Link href="/kitchen-renovation-cost-calgary/" className="text-gold-deep underline underline-offset-4">
                  kitchen renovation cost guide
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
