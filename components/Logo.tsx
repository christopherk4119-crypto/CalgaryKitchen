import Link from "next/link";
import LogoMark from "./LogoMark";

/** Header lockup: inline SVG mark + real-text wordmark (sharp, and readable by search engines). */
export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3">
      <LogoMark
        className="h-11 w-11 shrink-0 md:h-14 md:w-14"
        stroke={dark ? "#FAF8F5" : "#1E1E1E"}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[1.6rem] font-bold tracking-[0.06em] md:text-[2rem] ${dark ? "text-cream" : "text-charcoal"}`}
        >
          CALGARY
        </span>
        <span
          className={`mt-1 text-[0.62rem] font-semibold tracking-[0.3em] md:text-[0.72rem] ${dark ? "text-gold" : "text-gold-deep"}`}
        >
          KITCHEN REMODELING
        </span>
        <span
          className={`mt-1.5 hidden text-[0.5rem] tracking-[0.22em] sm:block ${dark ? "text-cream/70" : "text-stone"}`}
        >
          BEAUTIFUL KITCHENS. BUILT FOR CALGARY HOMES.
        </span>
      </span>
    </Link>
  );
}
