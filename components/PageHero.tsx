import Image from "next/image";
import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";
import CallButtons from "./CallButtons";
import type { Photo } from "@/lib/images";
import type { Crumb } from "@/lib/schema";

/** Inner-page hero: breadcrumbs, the page's single H1, intro, call + estimate CTA. The photo is the LCP, so priority. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  photo,
  crumbs,
  estimateHref,
}: {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  photo?: Photo;
  crumbs: Crumb[];
  estimateHref?: string;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-charcoal text-white">
      {photo ? (
        <>
          <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" quality={70} className="-z-10 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-charcoal/40" />
        </>
      ) : null}
      <div className="container-site py-14 md:py-20">
        <Breadcrumbs items={crumbs} light />
        <div className="mt-8 max-w-3xl">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.6vw,3.4rem)] leading-[1.08] text-white">{title}</h1>
          <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4">{intro}</div>
          <div className="mt-8">
            <CallButtons light estimateHref={estimateHref} />
          </div>
        </div>
      </div>
    </section>
  );
}
