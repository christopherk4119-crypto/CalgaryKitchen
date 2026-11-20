import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import { buttonClass } from "./Button";
import { site, telHref } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-site flex h-[76px] items-center justify-between gap-6 lg:h-[92px]">
        <Logo />
        <div className="hidden items-center gap-6 lg:flex">
          <a href={telHref} className="group flex items-center gap-3 text-right">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 text-gold-deep transition-colors group-hover:bg-gold group-hover:text-white">
              <Phone aria-hidden className="h-4 w-4" strokeWidth={1.6} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[0.7rem] uppercase tracking-[0.18em] text-stone">Call Us Today</span>
              <span className="font-heading text-lg font-semibold text-charcoal">{site.phoneDisplay}</span>
            </span>
          </a>
          <Link href="/contact/" className={buttonClass("gold")}>
            Request an estimate <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
        <MobileMenu />
      </div>
      <nav aria-label="Main" className="hidden border-t border-line lg:block">
        <div className="container-site">
          <NavLinks />
        </div>
      </nav>
    </header>
  );
}
