import Link from "next/link";
import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import Button from "./Button";
import { site, telHref } from "@/lib/site";

/** Long-form content column + sticky estimate card (desktop). */
export default function ContentLayout({
  children,
  asideLinks,
  className = "bg-cream",
}: {
  children: ReactNode;
  asideLinks?: { href: string; label: string }[];
  className?: string;
}) {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <div className="container-site grid gap-14 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-20">
        <article className="prose-site min-w-0 max-w-3xl">{children}</article>
        <aside className="lg:pt-2" aria-label="Get an estimate">
          <div className="lg:sticky lg:top-40">
            <div className="on-dark rounded-[3px] bg-charcoal p-7 text-white">
              <p className="eyebrow eyebrow-light">Free estimate</p>
              <p className="mt-3 font-heading text-2xl font-semibold leading-snug">Let&apos;s talk about your kitchen.</p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                We&apos;ll visit, measure and give you a clear, written quote.
              </p>
              <div className="mt-6 grid gap-3">
                <Button href="/contact/" className="w-full">
                  Request an estimate
                </Button>
                <a href={telHref} className="flex items-center justify-center gap-2 py-2 text-sm font-semibold text-white hover:text-gold">
                  <Phone aria-hidden className="h-4 w-4 text-gold" strokeWidth={1.75} /> {site.phoneDisplay}
                </a>
              </div>
            </div>
            {asideLinks?.length ? (
              <nav aria-label="On this page" className="mt-6 rounded-[3px] border border-line bg-white p-6">
                <p className="eyebrow">On this page</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {asideLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-ink hover:text-gold-deep">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
        </aside>
      </div>
    </section>
  );
}
