import Link from "next/link";
import { Phone } from "lucide-react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import { buttonClass } from "./Button";
import { site, telHref } from "@/lib/site";

// Solid background on purpose: backdrop-filter would make the header the containing block for the fixed mobile menu.
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-charcoal focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-site flex h-[72px] items-center justify-between gap-4 lg:h-[84px]">
        <Logo />
        <div className="flex items-center gap-3">
          {/* Phones/tablets get Call in the sticky bottom bar; from sm up it's also here. */}
          <div className="hidden sm:block">
            <a href={telHref} className={buttonClass("gold", "!px-5 !text-[0.95rem] !tracking-[0.06em]")}>
              <Phone aria-hidden className="h-4 w-4" strokeWidth={2.25} /> {site.phone}
            </a>
          </div>
          <div className="hidden lg:block">
            <Link href="/contact#estimate" className={buttonClass("outline", "!px-5")}>
              Free Estimate
            </Link>
          </div>
          <MobileMenu />
        </div>
      </div>
      <nav aria-label="Main" className="hidden border-t border-line lg:block">
        <div className="container-site">
          <NavLinks />
        </div>
      </nav>
    </header>
  );
}
