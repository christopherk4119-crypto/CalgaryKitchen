import Image from "next/image";
import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";
import Button from "./Button";
import type { Photo } from "@/lib/images";
import type { Crumb } from "@/lib/schema";

/** Inner-page hero: photo + gradient, breadcrumbs, the page's single H1, CTA. The image is the LCP, so priority. */
export default function PageHero({
  eyebrow,
  title,
  intro,
  photo,
  crumbs,
  cta = { href: "/contact/", label: "Request an estimate" },
}: {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  photo: Photo;
  crumbs: Crumb[];
  cta?: { href: string; label: string } | null;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-charcoal text-white">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes="100vw"
        quality={70}
       
        className="-z-10 object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/30" />
      <div className="container-site py-16 md:py-24">
        <Breadcrumbs items={crumbs} light />
        <div className="mt-8 max-w-2xl">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-4 text-[clamp(2.1rem,1.4rem+2.8vw,3.6rem)] leading-[1.07] text-white">{title}</h1>
          <span className="rule-gold mt-6" aria-hidden />
          <div className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{intro}</div>
          {cta ? (
            <div className="mt-9">
              <Button href={cta.href}>{cta.label}</Button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
