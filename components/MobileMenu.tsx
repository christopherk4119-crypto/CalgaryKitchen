"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { mainNav } from "@/lib/nav";
import { site, telHref } from "@/lib/site";
import { isActive } from "./NavLinks";
import { buttonClass } from "./Button";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";
  const btnRef = useRef<HTMLButtonElement>(null);

  // Close on route change
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-line text-charcoal"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
      </button>

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 top-[var(--header-h,76px)] bottom-0 z-40 overflow-y-auto border-t border-line bg-cream"
      >
        <nav aria-label="Mobile" className="container-site py-6">
          <ul className="divide-y divide-line">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-4 font-heading text-lg ${active ? "text-gold-deep" : "text-charcoal"}`}
                  >
                    {item.label}
                    {active ? <span aria-hidden className="h-[2px] w-6 bg-gold" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 grid gap-3">
            <a href={telHref} className={buttonClass("outline")}>
              <Phone aria-hidden className="h-4 w-4" strokeWidth={1.75} /> Call {site.phoneDisplay}
            </a>
            <Link href="/contact/" onClick={() => setOpen(false)} className={buttonClass("gold")}>
              Request an estimate
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
