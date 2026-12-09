import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { routes } from "@/lib/routes";
import { mailHref, site, telHref } from "@/lib/site";
import logoFull from "@/public/images/logo-full.png";

const group = (g: string) => routes.filter((r) => r.group === g);

function FooterList({ title, links }: { title: string; links: { path: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="eyebrow eyebrow-light">{title}</p>
      <ul className="mt-5 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.path}>
            <Link href={l.path} className="text-white/75 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const { relatedBusiness: rb } = site;
  return (
    <footer className="on-dark bg-charcoal text-white" aria-label="Site footer">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-block rounded-md bg-white p-3">
            <Image src={logoFull} alt={`${site.name} logo`} sizes="200px" className="h-auto w-[180px]" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/75">
            Kitchen remodeling in Calgary and area: cabinets, countertops, islands and backsplashes, plus bathroom and home renovations.
          </p>
          <address className="mt-6 space-y-3 text-sm not-italic">
            <p>
              <a href={telHref} className="flex items-center gap-3 text-base font-semibold text-white hover:text-gold">
                <Phone aria-hidden className="h-4 w-4 text-gold" strokeWidth={1.75} /> {site.phone}
              </a>
            </p>
            <p>
              <a href={mailHref} className="flex items-center gap-3 break-all text-white/85 hover:text-white">
                <Mail aria-hidden className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} /> {site.email}
              </a>
            </p>
            <p className="flex items-center gap-3 text-white/85">
              <MapPin aria-hidden className="h-4 w-4 text-gold" strokeWidth={1.5} /> Serving {site.serviceAreas.join(", ")}
            </p>
            {site.hours ? <p className="text-white/85">{site.hours}</p> : null}
          </address>
        </div>
        <FooterList title="Kitchen remodeling" links={group("kitchen")} />
        <FooterList title="More services" links={[...group("service"), { path: "/service-areas", label: "Service Areas" }]} />
        <FooterList title="Company" links={[...group("company").filter((r) => r.path !== "/service-areas"), ...group("legal")]} />
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 pb-24 text-xs text-white/60 md:flex-row md:items-center md:justify-between lg:pb-6">
          <p>
            © {new Date().getFullYear()} {site.name}. A division of{" "}
            {rb.url ? (
              <a href={rb.url} className="underline-offset-4 hover:underline">
                {rb.name}
              </a>
            ) : (
              rb.name
            )}
            .
          </p>
          <p>Kitchen, bathroom and home renovations in {site.serviceAreas.join(", ")}.</p>
        </div>
      </div>
    </footer>
  );
}
