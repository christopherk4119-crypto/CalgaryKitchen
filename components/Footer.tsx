import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Clock, House, Mail, MapPin, Phone } from "lucide-react";
import { areaLinks, resourceLinks, serviceLinks } from "@/lib/nav";
import { hoursLabel, mailHref, site, telHref } from "@/lib/site";
import logoFull from "@/public/images/logo-full.png";

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow eyebrow-light">{title}</h2>
      <ul className="mt-5 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/75 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="on-dark bg-charcoal text-white" aria-label="Site footer">
      {/* Footer bar (from the mockup) */}
      <div className="border-b border-white/10">
        <div className="container-site grid gap-5 py-6 text-sm md:grid-cols-3 md:items-center md:gap-0 md:divide-x md:divide-white/15">
          <p className="flex items-center gap-3 md:pr-6">
            <MapPin aria-hidden className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
            Proudly serving Calgary and surrounding communities
          </p>
          {/* Badge, NOT a star rating: this brand has no reviews yet. */}
          <p className="flex items-center gap-3 md:justify-center md:px-6">
            <BadgeCheck aria-hidden className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
            Real projects. Real reviews. Real results.
          </p>
          <p className="flex items-center gap-3 md:justify-end md:pl-6">
            <House aria-hidden className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
            <span>
              A division of{" "}
              <a href={site.parent.url} className="font-semibold underline-offset-4 hover:underline" rel="noopener">
                {site.parent.name}
              </a>
            </span>
          </p>
        </div>
      </div>

      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          {/* REPLACE WITH VECTOR/TRANSPARENT LOGO WHEN AVAILABLE (transparent PNG with black text, so it needs the light card) */}
          <Link href="/" className="inline-block rounded-md bg-white p-3" aria-label={`${site.name}, home`}>
            <Image src={logoFull} alt={`${site.name} logo`} sizes="220px" className="h-auto w-[200px]" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/75">
            Kitchen renovations and remodeling for Calgary homes. Thoughtful design, careful work and clear
            quotes, from the first visit to the final walkthrough.
          </p>
          <address className="mt-6 space-y-3 text-sm not-italic">
            <p className="font-heading text-base font-semibold text-white">{site.name}</p>
            <p>
              <a href={telHref} className="flex items-center gap-3 text-white/85 hover:text-white">
                <Phone aria-hidden className="h-4 w-4 text-gold" strokeWidth={1.5} /> {site.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={mailHref} className="flex items-center gap-3 break-all text-white/85 hover:text-white">
                <Mail aria-hidden className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} /> {site.email}
              </a>
            </p>
            <p className="flex items-center gap-3 text-white/85">
              <MapPin aria-hidden className="h-4 w-4 text-gold" strokeWidth={1.5} /> {site.city}, {site.region}
            </p>
            {/* CONFIRM WITH CLIENT: hours */}
            <p className="flex items-center gap-3 text-white/85">
              <Clock aria-hidden className="h-4 w-4 text-gold" strokeWidth={1.5} /> {hoursLabel}
            </p>
          </address>
        </div>
        <FooterList title="Services" links={serviceLinks} />
        <FooterList title="Service Areas" links={[...areaLinks, { href: "/service-areas/", label: "All service areas" }]} />
        <FooterList
          title="Resources"
          links={[...resourceLinks, { href: "/about/", label: "About us" }, { href: "/contact/", label: "Request an estimate" }]}
        />
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>Kitchen renovations in Calgary, Airdrie, Cochrane, Chestermere and Okotoks.</p>
        </div>
      </div>
    </footer>
  );
}
