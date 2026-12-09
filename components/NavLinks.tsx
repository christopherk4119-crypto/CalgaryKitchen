"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { nav } from "@/lib/routes";

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const linkCls = (active: boolean) =>
  `relative block px-2.5 py-3.5 text-[0.84rem] font-medium tracking-wide transition-colors xl:px-3.5 ${active ? "text-charcoal" : "text-ink/80 hover:text-charcoal"}`;

/** Desktop nav. The kitchen dropdown opens on hover and on keyboard focus (CSS only, no JS needed). */
export default function NavLinks() {
  const pathname = usePathname() || "/";
  const kitchenActive = nav.kitchen.children.some((c) => isActive(pathname, c.path));
  return (
    <ul className="flex items-center justify-between gap-1">
      <li className="group relative">
        <Link href={nav.kitchen.path} aria-current={pathname === nav.kitchen.path ? "page" : undefined} className={`${linkCls(kitchenActive)} flex items-center gap-1`}>
          {nav.kitchen.label}
          <ChevronDown aria-hidden className="h-3.5 w-3.5 opacity-60 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" />
          <Underline on={kitchenActive} />
        </Link>
        <ul className="invisible absolute left-0 top-full z-50 w-72 translate-y-1 rounded-[3px] border border-line bg-white py-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
          {nav.kitchen.children.map((c) => (
            <li key={c.path}>
              <Link
                href={c.path}
                aria-current={pathname === c.path ? "page" : undefined}
                className={`block px-5 py-2.5 text-[0.9rem] hover:bg-cream ${pathname === c.path ? "font-semibold text-gold-deep" : "text-ink"}`}
              >
                {c.path === nav.kitchen.path ? "All kitchen remodeling" : c.label}
              </Link>
            </li>
          ))}
        </ul>
      </li>
      {nav.items.map((item) => {
        const active = isActive(pathname, item.path);
        return (
          <li key={item.path}>
            <Link href={item.path} aria-current={active ? "page" : undefined} className={linkCls(active)}>
              {item.label}
              <Underline on={active} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Underline({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute inset-x-2.5 bottom-2 h-[2px] origin-left bg-gold transition-transform duration-300 xl:inset-x-3.5 ${on ? "scale-x-100" : "scale-x-0"}`}
    />
  );
}
