"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/nav";

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export default function NavLinks() {
  const pathname = usePathname() || "/";
  return (
    <ul className="flex items-center justify-between gap-1">
      {mainNav.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative block px-2.5 py-3.5 text-[0.84rem] font-medium tracking-wide transition-colors xl:px-3.5 ${
                active ? "text-charcoal" : "text-ink/80 hover:text-charcoal"
              }`}
            >
              {item.label}
              <span
                aria-hidden
                className={`absolute inset-x-2.5 bottom-2 h-[2px] origin-left bg-gold transition-transform duration-300 xl:inset-x-3.5 ${
                  active ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
