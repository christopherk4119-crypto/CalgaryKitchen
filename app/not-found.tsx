import Link from "next/link";
import type { Metadata } from "next";
import Button from "@/components/Button";
import { mainNav } from "@/lib/nav";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Calgary Kitchen Remodeling" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] leading-tight text-charcoal">
          We couldn&apos;t find that page.
        </h1>
        <span className="rule-gold mt-6" aria-hidden />
        <p className="mt-6 text-lg text-stone">
          The page may have moved, or the link may have a typo. These are the pages most people are looking for:
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {mainNav.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex items-center justify-between border-b border-line py-3 text-charcoal hover:text-gold-deep">
                {l.label === "Home" ? "Homepage" : l.label === "Costs" ? "Kitchen renovation cost guide" : l.label}
                <span aria-hidden className="text-gold">→</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/service-areas/" className="flex items-center justify-between border-b border-line py-3 text-charcoal hover:text-gold-deep">
              Service areas <span aria-hidden className="text-gold">→</span>
            </Link>
          </li>
          <li>
            <Link href="/resources/" className="flex items-center justify-between border-b border-line py-3 text-charcoal hover:text-gold-deep">
              Renovation resources <span aria-hidden className="text-gold">→</span>
            </Link>
          </li>
        </ul>
        <div className="mt-10">
          <Button href="/contact/">Request an estimate</Button>
        </div>
      </div>
    </section>
  );
}
