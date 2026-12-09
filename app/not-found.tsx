import Link from "next/link";
import type { Metadata } from "next";
import CallButtons from "@/components/CallButtons";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Calgary Kitchen Remodeling" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-site max-w-3xl">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] leading-tight text-charcoal">We couldn&apos;t find that page.</h1>
        <p className="mt-6 text-lg text-stone">The page may have moved. Here&apos;s everything on the site:</p>
        <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
          {routes.map((l) => (
            <li key={l.path}>
              <Link href={l.path} className="flex items-center justify-between border-b border-line py-3 text-charcoal hover:text-gold-deep">
                {l.label} <span aria-hidden className="text-gold">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <CallButtons estimateHref="/contact#estimate" />
        </div>
      </div>
    </section>
  );
}
